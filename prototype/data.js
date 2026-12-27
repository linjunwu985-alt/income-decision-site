/* 原型数据。数字与来源均来自 02-证据库/来源清单.md，核验日期 2026-12-06。
   标注约定：fact 实测、user 你填写、assump 假设、self 当事人自述、editor 本站分析、hypo 待验证。
   这是原型数据，只有一人核对，未经用户测试。 */
const DATA = {
  meta: { updated: "2026-12-06", reviewed: "2026-12-06" },

  /* 路径比较：排除所有路径的原因 */
  whyNot: {
    hours: { test: c => c.hours === 1, text: "每周可投入时间：你选了“1 小时以内”。三条路径首版设定的最低条件都是每周 4 小时，这个门槛是【假设】，没有证据" },
    loss: { test: c => c.loss === 0, text: "可承受损失：你选了“不想亏钱”，而“小批量进货转卖”需要先垫货款" },
    wait: { test: c => c.wait === 0.5, text: "可等待时间：你选了“2 周内”。首版设定的门槛是技能服务 1 个月、另外两条 3 个月，同样是【假设】" }
  },

  paths: [
    {
      code: "专题 A", name: "技能服务接单", status: "可用", completeness: "部分", commercial: "未填写",
      oneLine: "用一项能独立交付的技能，按单为客户完成规格明确的产出并收费。",
      fit: "已有一项能拿出作品的技能，每周有 4 小时以上，想先验证有没有人付钱",
      notFit: "还没有能独立交付的技能；指望一个月内挣到生活费；需要先交钱才能开始的“机会”",
      rules: [
        { test: c => c.hours >= 2, ok: "每周有 4 小时以上，够做一轮小实验", fail: "每周可投入时间不足 4 小时。这是首版设定的最低条件【假设】" },
        { test: c => c.wait >= 1, ok: "能等至少一个月，容得下一轮 4 周的验证", fail: "等不了一个月。第一笔收款要多久没有数据，等不起就不适合" }
      ],
      gaps: [
        { test: c => c.channel === "都没有", text: "现在没有客户来源：第一单的获客时间未知，建议先做小实验" },
        { test: c => c.loss === 0, text: "不想亏钱：平台保证金、软件订阅这类前置支出要先确认，建议走客户直接付款" }
      ],
      who: "需要这个产出、但自己不做或做不过来的人：小商家、内容团队、临时有增量的公司员工",
      why: "省时间，或者缺这项技能。替代选择：客户自己做、找熟人、找别人、用工具代替、不做了",
      deliverable: "规格明确的产出，加约定轮次的修改",
      acq: [
        { t: "熟人介绍：在线劳动市场的三次现场实验显示，被推荐的工作者更可能被雇用。美国平台情境", n: "fact", src: "S-M07" },
        { t: "国内接单平台：猪八戒网技术服务费按类目为成交金额的 0.6% 至 20%", n: "fact", src: "S-P04" },
        { t: "海外平台：Upwork 2025 年 5 月起对新合同收 0% 至 15% 服务费；约 71% 的 GSV 来自美国客户", n: "fact", src: "S-P01" },
        { t: "社交平台发作品、等私信：没有来源", n: "hypo" }
      ],
      prereq: ["技能能独立交付", "有两三个样例作品", "说得出报价", "约定了收款方式。后三项是编辑建议"],
      costs: [
        { k: "样例制作时间", v: "未知", n: "user" },
        { k: "软件订阅", v: "未知", n: "user" },
        { k: "平台服务费：猪八戒网", v: "成交金额的 0.6% 至 20%", n: "fact", src: "S-P04" },
        { k: "平台服务费：Upwork", v: "新合同 0% 至 15%，旧合同 10%", n: "fact", src: "S-P01" },
        { k: "增值税", v: "按次 1000 元起征点，超过按 1%", n: "fact", src: "S-T03" },
        { k: "个人所得税预扣", v: "劳务报酬口径或平台累计预扣法", n: "fact", src: "S-T01" }
      ],
      overdue: { t: "猪八戒网帮助页《技术服务费收费规则》最后更新于 2021-07-23，早已超过复核期。它只作历史对照，不进入测算。", src: "S-P05" },
      time: [
        { k: "交付", v: "未知", n: "user" },
        { k: "沟通、确认需求、返工", v: "未知", n: "user" },
        { k: "获客", v: "未知", n: "user" },
        { k: "从开始到第一笔收款", v: "无数据", n: "hypo" }
      ],
      metrics: [
        { k: "收入", v: "成交金额，未扣任何费用" },
        { k: "利润", v: "收入 − 平台费 − 增值税 − 个税预扣 − 软件和推广成本" },
        { k: "现金流", v: "直连按约定；猪八戒网有延迟到账规则；Upwork 结算周期未核验", src: "S-P04" },
        { k: "工时回报", v: "利润 ÷（交付 + 沟通返工 + 获客）小时" }
      ],
      conflict: {
        items: [
          { from: "S-P01 年报：marketplace take rate，含广告和增值服务", v: "18.7%" },
          { from: "S-P01、S-P02：接单者每份合同被扣的服务费", v: "0%–15%" }
        ],
        note: "两个数字口径不同：一个是平台从交易中取得的总收入比例，一个是接单者被扣的比例。"
      },
      known: ["平台服务费的规则", "税费规则", "回款规则（猪八戒网）", "几类有来源的失败条件"],
      unknown: ["获客要花多少小时", "沟通返工要花多少小时", "从开始到第一笔收款要多久", "中国接单者的收入分布和成功率"],
      unknownImpact: "缺获客成本和时间，所以不算净收益和回本期。没有成功率样本，所以不显示成功率和“平均月入”。",
      failure: [
        { t: "为了“能接单”先付培训费，之后没有订单，退款难", n: "fact", src: "S-K10" },
        { t: "口头承诺没有留痕，事后无法举证", n: "fact", src: "S-K12" },
        { t: "平台费和回款延迟", n: "fact", src: "S-P04" },
        { t: "简单、低技能的服务被 AI 工具替代。企业自己的陈述，海外平台", n: "self", src: "S-P03" },
        { t: "需求端在收缩：Upwork 活跃客户 2025 年底同比下降 6%", n: "fact", src: "S-P01" },
        { t: "有技术，但没说清做什么、谁说了算，什么活都接", n: "self", src: "S-K01" },
        { t: "有客户，但成本失控", n: "self", src: "S-K02" },
        { t: "只算交付时间，实际时薪被低估。没有直接证据", n: "editor" }
      ],
      exit: [
        { t: "预算用完，钱或时间，还没有人付过钱", n: "editor" },
        { t: "对方要求先交钱、先买指定设备，才能“接单”", n: "editor" },
        { t: "需要自己垫资", n: "editor" },
        { t: "有效时薪连续低于你定的底线", n: "editor" }
      ],
      boundaries: "没有中国接单者的收入分布和成功率数据，本专题不回答“能挣多少”。海外平台的规则不能直接套到国内平台。名人案例只用于说明决策结构，不能外推到个人副业。",
      experiment: {
        hypothesis: "至少有一个具体的人，愿意为我的某项技能产出先付定金",
        target: "你能直接联系到的人或小商家。建议先列 10 个，这是编辑建议",
        action: "带一个样例和一个写明的报价，逐个去问，要求先付一部分",
        budget: "自己定。页面不给建议金额",
        window: "自己定，模板是 4 周",
        success: "至少 1 人支付定金",
        stop: "问过名单上所有人，没有人问价；或者出现要求先交钱的“机会”",
        next: {
          success: "继续。记下这一单实际花的交付、沟通、获客小时和回款时间，回填计算器",
          partial: "缩小尝试。改交付范围、改报价或换一类对象，再试一轮",
          stop: "停止。放弃这条路径或换路径，写下原因"
        }
      },
      tool: {
        answers: "这一单在现有输入下，扣掉平台服务费、增值税和个税预扣后剩多少；按全部投入时间算，有效时薪是多少",
        cannot: "全年实际税负、附加税费、跨境收入的税务处理、成交概率、任何形式的收入预测"
      }
    },
    {
      code: "专题 B", name: "小批量进货转卖", status: "制作中", completeness: "低", commercial: "未填写",
      oneLine: "看到货源，想先进一批卖卖看。",
      rules: [
        { test: c => c.hours >= 2, ok: "每周有 4 小时以上", fail: "每周可投入时间不足 4 小时【假设】" },
        { test: c => c.loss >= 500, ok: "可承受损失 500 元以上", fail: "不想亏钱。压货要先垫货款" },
        { test: c => c.wait >= 3, ok: "能等三个月以上", fail: "等不了三个月。卖完一批货要多久没有数据【假设】" }
      ],
      gaps: [],
      known: ["巴菲特 1989 年信可作对照：图便宜买进的困难生意"],
      unknown: ["进货价、售价、滞销比例的实测数据", "普通人压货失败的授权案例", "主案例的一手材料", "持续销售货物的税务规则"],
      failure: [
        { t: "货压在手里，现金收不回。没有实测数据", n: "hypo" },
        { t: "图便宜进了难卖的货：一个困难生意里，一个问题刚解决另一个又出现", n: "self", src: "S-K03" }
      ],
      experiment: { budget: "未定", window: "未定" }
    },
    {
      code: "专题 C", name: "先卖再做：预售与定制预付", status: "制作中", completeness: "低", commercial: "未填写",
      oneLine: "想做课程、模板或定制服务，先收钱再投入制作。",
      rules: [
        { test: c => c.hours >= 2, ok: "每周有 4 小时以上", fail: "每周可投入时间不足 4 小时【假设】" },
        { test: c => c.wait >= 3, ok: "能等三个月以上", fail: "等不了三个月。交付和回款周期未知，门槛设在三个月【假设】" }
      ],
      gaps: [],
      known: ["中消协记录的“承诺接单、承诺收入”类投诉", "法院案例：口头收入承诺难以举证", "意向与行为存在差距的研究"],
      unknown: ["主案例的一手材料", "最小可行产品的最早阐述", "预售收入的税务处理"],
      failure: [
        { t: "先做完再卖，卖不出去。没有实测数据", n: "hypo" },
        { t: "卖的时候承诺了接单或收入，事后被投诉", n: "fact", src: "S-K10" }
      ],
      experiment: { budget: "未定", window: "未定" }
    }
  ],

  topicSources: ["S-T01", "S-T02", "S-T03", "S-T04", "S-T06", "S-P01", "S-P02", "S-P03", "S-P04", "S-P05", "S-K01", "S-K02", "S-K03", "S-K04", "S-K05", "S-K06", "S-K10", "S-K11", "S-K12", "S-M01", "S-M02", "S-M03", "S-M07", "S-U06"],

  sources: {
    "S-T01": { type: "政府公告", short: "个人所得税扣缴申报管理办法（试行）", title: "国家税务总局关于发布《个人所得税扣缴申报管理办法（试行）》的公告（2018 年第 61 号）", org: "国家税务总局，广东省税务局官网转载", date: "2018-12-21 落款", locator: "第二条、第八条、第十一条", quote: "劳务报酬所得……每次收入不超过四千元的，减除费用按八百元计算；每次收入四千元以上的，减除费用按收入的百分之二十计算。", supports: "直连客户付钱时的个税预扣算法", notSupport: "全年实际税负", status: "已核验", checked: "2026-12-06", url: "https://guangdong.chinatax.gov.cn/gdsw/zjfg/2018-12/22/content_9cdc1d9ad76540d7b8d6f989a7fcf095.shtml" },
    "S-T02": { type: "官方答疑页", short: "个人所得税预扣率表二", title: "企业收到个人代开的劳务发票，需要为其扣缴个人所得税吗？（页面内嵌预扣率表二）", org: "国家税务总局浙江省税务局", date: "2025-04-22", locator: "文末附件表", quote: "不超过20000元 20 0；超过20000元至50000元的部分 30 2000；超过50000元的部分 40 7000", supports: "三档预扣率", status: "已核验", checked: "2026-12-06", url: "https://zhejiang.chinatax.gov.cn/art/2025/4/22/art_26314_636243.html" },
    "S-T03": { type: "政府公告", short: "增值税优惠政策衔接公告（2026 年第 10 号）", title: "财政部 税务总局关于增值税法施行后增值税优惠政策衔接事项的公告", org: "财政部、税务总局（税务总局政策法规库）", date: "成文 2026-01-30", locator: "第一条；第三条第（三）部分第 6 点", quote: "按次纳税的，起征点为每次（日）销售额1000元。……自2026年1月1日至2027年12月31日，小规模纳税人……依照3%征收率减按1%征收率征收增值税", supports: "现行增值税起征点和 1% 征收率", notSupport: "2028 年以后的规则", status: "已核验", checked: "2026-12-06", url: "https://fgk.chinatax.gov.cn/zcfgk/c102416/c5247434/content.html" },
    "S-T04": { type: "政府公告", short: "起征点标准等征管事项公告（2026 年第 4 号）", title: "国家税务总局关于起征点标准等增值税征管事项的公告", org: "国家税务总局，海南省税务局官网转载", date: "2026-01-30", locator: "第二条、第三条、第五条", quote: "三、自然人发生应税交易，除本公告第二条外，应当实行按次纳税……", supports: "自然人适用按次起征点；平台代办时按月", status: "已核验", checked: "2026-12-06", url: "https://hainan.chinatax.gov.cn/xxgk_6_1/30163243.html" },
    "S-T06": { type: "政府公告", short: "平台为从业人员办理扣缴申报公告（2025 年第 16 号）", title: "国家税务总局关于互联网平台企业为平台内从业人员办理扣缴申报、代办申报若干事项的公告", org: "国家税务总局，海南省税务局官网转载", date: "2025-06-26，2025-10-01 施行", locator: "第一条第（一）项、第二条第（一）项", quote: "累计费用，按累计收入乘以20%计算;累计减除费用，按照5000元/月乘以纳税人当年截至本月在本互联网平台企业连续取得劳务报酬的月份数计算。", supports: "平台代办时的个税与增值税口径", notSupport: "某个具体平台是否代办", status: "已核验", checked: "2026-12-06", url: "https://hainan.chinatax.gov.cn/xxgk_6_1/26158211.html" },
    "S-P01": { type: "企业披露", short: "Upwork 2025 财年年报", title: "Upwork, Inc. Form 10-K（财年截至 2025-12-31）", org: "Upwork, Inc.（SEC EDGAR）", date: "提交 2026-02-13", locator: "Item 1、Item 7；约第 44 页", quote: "Effective May 2025, we introduced a variable pricing structure for talent service fees for new contracts……ranging from 0% to 15% of their earnings……For contracts formed prior to May 2025, we maintain a flat talent service fee of 10%", translation: "2025 年 5 月起，我们对新合同引入浮动服务费……为收入的 0% 至 15%……2025 年 5 月之前签订的合同维持 10% 的固定服务费。", supports: "Upwork 服务费规则、GSV、take rate、活跃客户变化", notSupport: "国内平台；中国接单者的收入", status: "已核验", checked: "2026-12-06", url: "https://www.sec.gov/Archives/edgar/data/1627475/000162747526000012/upwk-20251231.htm" },
    "S-P02": { type: "官方规则页", short: "Upwork 帮助中心：服务费", title: "Freelancer Service Fees", org: "Upwork 帮助中心", date: "页面未显示更新日期", locator: "正文", quote: "The fee ranges from 0% to 15% per contract", translation: "每份合同的服务费为 0% 至 15%。", supports: "合同服务费区间", status: "部分核验", checked: "2026-12-06", pendNote: "原文由抓取工具的摘要模型转述，待人工逐字比对。", url: "https://support.upwork.com/hc/en-us/articles/211062538-Freelancer-Service-Fees" },
    "S-P03": { type: "企业披露", short: "Fiverr 2025 财年年报", title: "Fiverr International Ltd. Form 20-F（财年截至 2025-12-31）", org: "Fiverr International Ltd.（SEC EDGAR）", date: "提交 2026-03-12", locator: "Item 3、Item 5；约第 59 至 60 页", quote: "the adoption of AI tools in the broader market has also created headwinds for simple and low-skilled services on our marketplace", translation: "AI 工具在更大范围的采用，也给本平台上简单、低技能的服务带来了逆风。", supports: "海外平台对 AI 冲击低技能服务的陈述；买家数、GMV", notSupport: "独立验证过的因果；国内平台", status: "已核验", checked: "2026-12-06", url: "https://www.sec.gov/Archives/edgar/data/1762301/000117891326000858/zk2634486.htm" },
    "S-P04": { type: "官方规则页", short: "猪八戒平台交易规则（2025-01-02 版）", title: "猪八戒平台交易规则（ZBJ-GZ-20250102 版）", org: "猪八戒网规则中心", date: "2024-12-26 修订，2025-01-02 生效", locator: "第四章第四、五、八条", quote: "猪八戒网及旗下所有平台按照订单成交金额的0.6%-20%向服务商收取技术服务费，具体各类目技术服务费费率详见《技术服务费费率标准》", supports: "技术服务费区间、延迟到账规则", notSupport: "任一具体类目的费率", status: "已核验", checked: "2026-12-06", url: "https://rule.zbj.com/ruleshow-0?pid=716&categoryId=278" },
    "S-P05": { type: "官方帮助页", short: "猪八戒网帮助中心：技术服务费收费规则", title: "技术服务费收费规则", org: "猪八戒网服务商帮助中心", date: "最后更新 2021-07-23", locator: "正文", quote: "计件模式 所有服务商的技术服务费，统一按成交金额的20%收取。", supports: "与 2025 年规则对照", notSupport: "现行费率", status: "已核验", checked: "2026-12-06", url: "https://help.zbj.com/fw/detail?articleId=15591" },
    "S-K01": { type: "当事人本人演讲全文", short: "雷军 2023 年度演讲全文", title: "3小时演讲全文公布！昨晚，雷军再次谈起在武汉的成长经历……", org: "长江网，页面标注来源：雷军", date: "演讲 2023-08-14，发布 2023-08-15", event: "1990 年 8 月起", locator: "第 2.2 节“第一次创业”", quote: "我们创业，既没有说明白谁牵头，也没有搞明白做什么业务，碰到什么做什么，稀里糊涂就开始了。", supports: "三色公司的经过和当事人复盘", notSupport: "金额、持续时长；多年后自述可能有偏差", status: "已核验", checked: "2026-12-06", url: "https://news.cjn.cn/bsy/gnxw_19788/202308/t4655444.htm" },
    "S-K02": { type: "当事人本人演讲的媒体整理稿", short: "刘强东牛津赛德商学院演讲", title: "刘强东谈创业心路历程：京东从来不碰几乎完美的行业", org: "联商网整理", date: "演讲 2018-06-12，发布 2023-10-11", event: "1995 至 1996 年", locator: "第一节“24万买下餐厅”", quote: "大概6个月时间，那餐厅就倒闭了，不能叫倒闭了，把我的钱就亏光了。", supports: "餐厅一事的经过和当事人归因的变化", notSupport: "当时的账目数字；措辞可能与原话有出入", status: "已核验", checked: "2026-12-06", url: "http://www.linkshop.com/news/2023509985.shtml" },
    "S-K03": { type: "当事人署名文件", short: "巴菲特 1989 年致股东信", title: "Chairman's Letter – 1989", org: "伯克希尔·哈撒韦官网", date: "1990-03-02", event: "1989 年", locator: "“Mistakes of the First Twenty-five Years”“Marketable Securities”两节", quote: "We are willing to look foolish as long as we don't feel we have acted foolishly.", translation: "只要我们没觉得自己做得蠢，我们愿意看起来很蠢。", supports: "对错误的复盘；对无法预测的行业用不同结构", status: "已核验", checked: "2026-12-06", url: "https://www.berkshirehathaway.com/letters/1989.html" },
    "S-K04": { type: "当事人署名文件", short: "巴菲特 1996 年致股东信", title: "Chairman's Letter – 1996", org: "伯克希尔·哈撒韦官网", date: "1997 年初", event: "1990 至 1996 年", locator: "“USAir”一节", quote: "But my analysis of USAir's business was both superficial and wrong.……Thereafter, during much of 1995, I offered to sell our shares at 50% of face value. Fortunately, I was unsuccessful.", translation: "但我对 USAir 业务的既肤浅又错误。……此后 1995 年的大部分时间里，我愿意以面值的一半卖出。幸好没卖成。", supports: "分析错误与好结果可以同时出现", status: "已核验", checked: "2026-12-06", url: "https://www.berkshirehathaway.com/letters/1996.html" },
    "S-K05": { type: "当事人署名文件", short: "巴菲特 2007 年致股东信", title: "Chairman's Letter – 2007", org: "伯克希尔·哈撒韦官网", date: "2008 年初", event: "1993 年收购，2007 年回顾", locator: "PDF 第 8 页", quote: "That move made the cost to Berkshire shareholders not $400 million, but rather $3.5 billion.", translation: "这一步让伯克希尔股东付出的代价不是 4 亿美元，而是 35 亿美元。", supports: "名义价格与真实代价的区别", status: "已核验", checked: "2026-12-06", url: "https://www.berkshirehathaway.com/letters/2007ltr.pdf" },
    "S-K06": { type: "当事人署名文件", short: "巴菲特 2014 年致股东信", title: "Chairman's Letter – 2014", org: "伯克希尔·哈撒韦官网", date: "2015 年初", event: "2012 至 2014 年", locator: "PDF 第 16 至 17 页", quote: "I made a big mistake with this investment by dawdling.……Our after-tax loss from this investment was $444 million", translation: "我在这笔投资上犯了大错，因为拖延。……这笔投资的税后亏损是 4.44 亿美元。", supports: "看法变了却不行动的代价", status: "已核验", checked: "2026-12-06", url: "https://www.berkshirehathaway.com/letters/2014ltr.pdf" },
    "S-K07": { type: "当事人本人演讲全文", short: "乔布斯 2005 年斯坦福毕业演讲", title: "'You've got to find what you love,' Jobs says", org: "斯坦福大学官网", date: "2005-06-12", event: "1985 至 1997 年", locator: "演讲正文第 18、24、25 段，段号为工具计数", quote: "it turned out that getting fired from Apple was the best thing that could have ever happened to me", translation: "结果证明，被苹果解雇是可能发生在我身上最好的事。", supports: "结果随时间改变对一件事的评价", notSupport: "NeXT 当时的商业结果", status: "部分核验", checked: "2026-12-06", pendNote: "原文由抓取工具的摘要模型转述短句，段号待人工核对。", url: "https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says" },
    "S-K10": { type: "官方统计与案例", short: "中消协 2026 年一季度投诉分析", title: "2026年第一季度全国消协组织受理投诉情况分析", org: "中国消费者协会", date: "2026-05-11", locator: "第二部分“职业技能培训服务领域投诉情况”", quote: "技能培训领域消费纠纷呈现出类型多样化、营销套路化、风险金融化等特点，平均涉诉金额超过7000元", supports: "技能培训投诉的金额和话术", notSupport: "人群比例；投诉是否属实", status: "部分核验", checked: "2026-12-06", pendNote: "全文经黑龙江省消费者协会转载页核对，中消协原页正文未逐字比对。", url: "https://cca.org.cn/single/11186/63307.html" },
    "S-K11": { type: "法院公布的案例", short: "汤阴县法院：短视频课程案", title: "【汤和法声】上了短视频课程，就能赚大钱？", org: "河南省汤阴县人民法院", date: "2024-06-21", locator: "“案情简介”“审理过程”", quote: "被告某网络工作室向原告李某当场返还3000元培训费", supports: "话术、金额、以调解结案", notSupport: "判决认定的事实", status: "已核验", checked: "2026-12-06", url: "https://hntyfy.hncourt.gov.cn/public/detail.php?id=2716" },
    "S-K12": { type: "法院公布的案例", short: "海淀法院短剧推广培训案", title: "短剧推广收入可期？买课前千万留心", org: "忻府区法院官网转载，来源中国法院网；审理法院北京市海淀区人民法院", date: "2026-04-07", locator: "正文", quote: "北京市海淀区人民法院经审理，判决康乾公司退还老张培训费4392元。", supports: "金额、无书面合同、举证难", status: "已核验", checked: "2026-12-06", url: "https://xzxffy.shanxify.gov.cn/article/detail/2026/04/id/9263382.shtml" },
    "S-M01": { type: "期刊文章（付费墙）", short: "Klein：Performing a Project Premortem", title: "Performing a Project Premortem", org: "Gary Klein，《哈佛商业评论》", date: "2007 年 9 月号", locator: "摘要与开头", quote: "In a premortem, team members assume that the project they are planning has just failed—as so many do—and then generate plausible…", translation: "在事前验尸中，团队成员设想他们正规划的项目已经失败，然后列举合理的原因……", supports: "事前验尸的出处和步骤", notSupport: "“提高 30%”的说法", status: "部分核验", checked: "2026-12-06", pendNote: "全文在付费墙后，只读到摘要和开头。", url: "https://hbr.org/2007/09/performing-a-project-premortem" },
    "S-M02": { type: "同行评审论文", short: "Mitchell、Russo、Pennington 1989", title: "Back to the future: Temporal perspective in the explanation of events", org: "Journal of Behavioral Decision Making 2(1): 25–38，DOI 10.1002/bdm.3960020103", date: "1989", locator: "摘要", quote: "temporal perspective showed little influence while outcome uncertainty strongly affected the nature of explanations for events", translation: "时间视角的影响很小，而结果的不确定性强烈影响对事件的解释。", supports: "事前验尸所依据的实验方向", notSupport: "具体百分比", status: "已核验", checked: "2026-12-06", url: "https://doi.org/10.1002/bdm.3960020103" },
    "S-M03": { type: "同行评审论文", short: "Frederick 等 2009：Opportunity Cost Neglect", title: "Opportunity Cost Neglect", org: "Frederick、Novemsky、Wang、Dhar、Nowlis，Journal of Consumer Research 36(4): 553–561，DOI 10.1086/599764", date: "2009", locator: "摘要", quote: "various cues to consider opportunity costs reduce purchase rates and increase the choice share of more affordable options", translation: "各种提示考虑机会成本的线索降低了购买率，提高了选便宜选项的比例。", supports: "机会成本提示会改变选择", notSupport: "接单情境的效果；具体百分比", status: "已核验", checked: "2026-12-06", url: "https://doi.org/10.1086/599764" },
    "S-M07": { type: "工作论文", short: "Pallais、Glassberg Sands：推荐与雇佣", title: "Why the Referential Treatment: Evidence from Field Experiments on Referrals（NBER 21357）", org: "Amanda Pallais、Emily Glassberg Sands", date: "2015", locator: "摘要", quote: "Referred workers are more likely than non-referred workers to be hired, all else equal.", translation: "在其他条件相同时，被推荐的工作者比未被推荐的更可能被雇用。", supports: "熟人介绍渠道的作用", notSupport: "中国情境", status: "已核验", checked: "2026-12-06", url: "https://doi.org/10.3386/w21357" },
    "S-U06": { type: "未核验线索", short: "贝索斯“遗憾最小化框架”访谈（线索）", title: "贝索斯谈“遗憾最小化框架”的访谈", org: "未核验", date: "未知", locator: "无", quote: "没有读到原文。", supports: "无", notSupport: "不能用于任何陈述", status: "已失效", checked: "2026-12-06", deadNote: "尝试的访谈页地址返回 404（2026-12-06）。没有读到原文，这条主张不进入正文，只留在“待验证”区。", url: "未取得可用地址" }
  },

  cases: [
    {
      id: "K01", sampleType: "名人案例", period: "1990 年起", independent: 1, selfShare: "100%",
      title: "四位朋友合伙开公司，什么活都接", failureDef: "公司清算散伙，没有持续经营。没有负债数字，散伙时还分到一台电脑，这次失败很轻",
      packTitle: "信息包：决定做出之前",
      pack: [
        { date: "1990 年夏", t: "一名大三学生在武汉的电子一条街已经待了一年多，在圈子里小有名气。", n: "self", src: "S-K01" },
        { date: "前一年", t: "他和一位留校当老师的学长关起门干了 15 天，写出一款加密软件，定价两千多元，此后卖了六七年。他后来说，那次能成，是因为学长的经验、资源和成熟度远超过他。", n: "self", src: "S-K01" },
        { date: "这时", t: "另一位学长邀他一起开公司。他答应得非常爽快，而且特别兴奋。", n: "self", src: "S-K01" },
        { date: "起步", t: "4 个创始人都是朋友，觉得谈股份不好意思，于是平分，每人 25%。", n: "self", src: "S-K01" },
        { date: "起步", t: "在宾馆租了一个房间办公。业务是卖电脑、写软件、打字复印。", n: "self", src: "S-K01" },
        { date: "开头", t: "赚了一点小钱。", n: "self", src: "S-K01" }
      ],
      actions: [
        { t: "几个月里改选了好几回董事长，每个人都轮流当过", n: "self", src: "S-K01" },
        { t: "什么生意都做。后来业务越来越多，赚钱越来越难", n: "self", src: "S-K01" },
        { t: "公司发不出工资，靠一位董事打麻将赢饭菜票撑了一段", n: "self", src: "S-K01" }
      ],
      outcome: [
        { t: "清算散伙，连散伙饭都没吃。他分到一台 286 电脑", n: "self", src: "S-K01" },
        { t: "金额和持续时长：演讲里没有说", n: "hypo" }
      ],
      corrections: [
        { t: "他 33 年后复盘：既没有说明白谁牵头，也没有搞明白做什么业务，碰到什么做什么；光有技术不够，还要学商业基本功", n: "self", src: "S-K01" }
      ],
      attribution: [
        { cat: "决策问题", conf: "中", note: "开始前没有约定决策规则和业务范围" },
        { cat: "执行问题", conf: "低", note: "执行上的混乱来自没有规则" },
        { cat: "外部变化", conf: "未知", note: "没有当时的材料" }
      ],
      competing: [
        { t: "成功者多年后的复盘，可能按“我学到了什么”来组织，未必是当时的关键约束", n: "editor" },
        { t: "没有同期报道和其他三位创始人的说法", n: "editor" }
      ],
      missing: [
        { t: "当时持续了几个月、投入了多少钱", n: "editor" },
        { t: "其他三位创始人怎么看", n: "editor" }
      ],
      sampleHow: "选它，是因为有本人完整的演讲文字，而且结构是“有技能、资源有限、几个人合伙接活”。",
      sampleOmitted: "没有留下记录的无名失败者。",
      cannot: "这是四个朋友合伙开公司，不是一个人的副业。只能借用一层结构：有技术，不等于知道做什么、怎么定价、谁说了算。",
      models: [
        { t: "M-02 预设调整条件：开始前没有约定规则，这是本站的事后分析", basis: "本站分析" }
      ],
      sources: ["S-K01"]
    },
    {
      id: "K02", sampleType: "名人案例", period: "1995 至 1996", independent: 1, selfShare: "100%",
      title: "有客人的餐厅，半年亏光积蓄", failureDef: "约半年后亏光全部积蓄，另欠款数万元，本人离开餐厅",
      packTitle: "信息包：决定做出之前",
      pack: [
        { date: "1995 年", t: "一名大四学生靠做家教和装电脑攒了三年积蓄。他看到喜欢的餐厅贴出转让告示，价格 24 万元。", n: "self", src: "S-K02" },
        { date: "当时", t: "原店由前老板的亲属经营：妹妹收钱，村里人掌厨，妹夫采购。", n: "self", src: "S-K02" },
        { date: "当时", t: "他的判断是“民以食为先，吃一定会成为上升的行业”。计划是先做好这一家，再标准化、连锁化。", n: "self", src: "S-K02" },
        { date: "当时", t: "他还在写毕业论文，时间很少。", n: "self", src: "S-K02" }
      ],
      actions: [
        { t: "没还价，取出全部积蓄买下。他说喜欢的东西不需要讨价还价", n: "self", src: "S-K02" },
        { t: "不给亲戚进店。给员工双倍工资，每人送一块手表，把住宿从地下室搬到租来的三个院子", n: "self", src: "S-K02" },
        { t: "自己很少在店里", n: "self", src: "S-K02" }
      ],
      outcome: [
        { t: "约 3 个月后开始亏，约 6 个月时钱没了", n: "self", src: "S-K02" },
        { t: "他调查后发现收银和厨房的人把三联单扔掉，采购把牛肉从 8 元一斤报到 18 元", n: "self", src: "S-K02" },
        { t: "他结清供货商和工人的钱后离开，还欠着几万元借款", n: "self", src: "S-K02" }
      ],
      corrections: [
        { t: "他去了认为管理最好的日本企业工作两年，还清借款后剩 12000 元，1998 年去中关村摆柜台", n: "self", src: "S-K02" },
        { t: "归因变了：离开时说痛苦更多是对人性的失望；两年后说“我觉得是我的责任，不是他们的责任”", n: "self", src: "S-K02" }
      ],
      attribution: [
        { cat: "决策问题", conf: "中", note: "没还价；判断依据是行业判断，不是这家店的成本和回本测算。本站分析" },
        { cat: "执行问题", conf: "高", note: "不在场，没有监控。当事人自述" }
      ],
      competing: [
        { t: "没有营业额，分不清是定价太低、成本太高，还是贪污是主因", n: "editor" }
      ],
      missing: [
        { t: "餐厅的营业额和各项成本", n: "editor" },
        { t: "24 万元相当于几个月的利润", n: "editor" }
      ],
      sampleHow: "选它，是因为有演讲整理稿，结构是“需求存在，成本失控”。",
      sampleOmitted: "没有雇人的个体经营者。",
      cannot: "亏损主要来自雇员和固定成本。不雇人的接单者没有这些成本。",
      models: [
        { t: "M-01 机会成本提示：判断依据是行业前景，没有算这家店的账。本站事后分析", basis: "本站分析" }
      ],
      sources: ["S-K02"]
    },
    {
      id: "K03", sampleType: "名人案例 · 对照", period: "1989 至 1996", independent: 1, selfShare: "100%",
      title: "分析错了，结果却很好", failureDef: "当事人自评分析“肤浅且错误”，账面上曾减记 75%。最终没有亏钱",
      packTitle: "信息包：决定做出之前",
      pack: [
        { date: "1989 年", t: "一位投资人花 3.58 亿美元买下一家航空公司的优先股：股息 9.25%，10 年强制赎回，可以按每股 60 美元转成普通股。", n: "self", src: "S-K03" },
        { date: "同一年", t: "他在信里写明：自己无法预测航空业的经济特征，“我们是不可知论者，不是无神论者”，所以必须用不同的投资结构。", n: "self", src: "S-K03" },
        { date: "同一年", t: "他说自己喜欢并信任这家公司的时任首席执行官。", n: "self", src: "S-K04" }
      ],
      actions: [
        { t: "1990 至 1994 年，这家航空公司累计亏损 24 亿美元，普通股账面权益全部抹去", n: "self", src: "S-K04" },
        { t: "1994 年停付股息。他把这笔投资减记 75%，至 8950 万美元", n: "self", src: "S-K04" },
        { t: "1995 年，他愿以面值的 50% 卖出，没有卖成", n: "self", src: "S-K04" }
      ],
      outcome: [
        { t: "1996 年下半年公司转为盈利，支付 4790 万美元。他在信里估计优先股价值回到面值附近，历年累计收到股息 2.405 亿美元", n: "self", src: "S-K04" },
        { t: "他写道：“幸好没卖成。”", n: "self", src: "S-K04" }
      ],
      corrections: [
        { t: "他 1996 年承认：对这家公司业务的分析“既肤浅又错误”；做对的一件事是合同里的惩罚性股息条款；行业顺风帮了忙，而且可能是周期性的", n: "self", src: "S-K04" },
        { t: "对照：他 2014 年承认在另一笔投资（Tesco）上“拖延”，税后亏损 4.44 亿美元", n: "self", src: "S-K06" }
      ],
      attribution: [
        { cat: "决策问题", conf: "高", note: "选公司的分析是错的" },
        { cat: "合理决策下的不利结果", conf: "中", note: "合同结构是有意设计的下行保护。这是反面情况：错误的决策有好的结果" },
        { cat: "外部变化", conf: "中", note: "行业顺风，当事人说可能是周期性的" }
      ],
      competing: [
        { t: "如果 1995 年卖成了，这就是一笔亏本交易。好结果里有运气", n: "editor" },
        { t: "也可以说这不是一次决策而是两次：选公司错了，管风险对了", n: "editor" }
      ],
      missing: [
        { t: "没有。这是四个案例里唯一有当事人逐年书面记录的", n: "editor" }
      ],
      sampleHow: "选它作对照，是因为它同时具备“当事人承认的错误”和“不错的结果”。",
      sampleOmitted: "结果好、分析也对的投资，以及结果差、分析也对的投资。后者在同一封信里有自述：他说保守的财务政策看起来像错误，但他认为不是。",
      cannot: "优先股投资的规模和工具，与个人接单无关。",
      models: [
        { t: "M-02 预设调整条件：看法变了却拖延的对照是 Tesco。本站事后分析", basis: "本站分析" }
      ],
      sources: ["S-K03", "S-K04"]
    },
    {
      id: "K04", sampleType: "普通案例", period: "2024 至 2026", independent: 5, selfShare: "投诉为消费者单方陈述",
      title: "为了“能接单”先付钱的人", failureDef: "为获得接单能力付了钱，但没有拿到承诺的接单机会或收入",
      packTitle: "信息包：决定做出之前",
      pack: [
        { date: "报名前", t: "你在短视频平台刷到一门课。宣传说“10天就爆单”“光靠剪辑就能赚钱”。", n: "fact", src: "S-K11" },
        { date: "报名前", t: "对方还展示了大量学员的兼职收益图片。", n: "self", src: "S-K10" },
        { date: "报名前", t: "对方说可以“先学后付”，低首付入学，分 12 期。", n: "fact", src: "S-K10" },
        { date: "报名前", t: "对方口头保证：学完一个月至少能挣一千多元，接单很容易。", n: "fact", src: "S-K10" },
        { date: "报名前", t: "没有书面合同写明收入承诺和退款条件。", n: "fact", src: "S-K12" }
      ],
      actions: [
        { t: "一名消费者付了 4888 元；另一名被诱导办了 12 期分期，共 6000 元", n: "fact", src: "S-K11" }
      ],
      outcome: [
        { t: "4888 元一案以调解结案，当场返还 3000 元", n: "fact", src: "S-K11" },
        { t: "6000 元一案，对方仅同意解除 2000 元部分，分期没有取消", n: "self", src: "S-K10" },
        { t: "另一案累计支付 15968 元，之后没有接单资源，也没有接单渠道", n: "self", src: "S-K10" },
        { t: "海淀法院一案：4880 元，无书面合同，判决退还 4392 元", n: "fact", src: "S-K12" }
      ],
      corrections: [
        { t: "法院提示：口头收入承诺往往难以举证，“有机会盈利”不等于“一定挣钱”", n: "fact", src: "S-K12" }
      ],
      attribution: [
        { cat: "决策问题", conf: "中", note: "在没有任何书面承诺的情况下先付费。本站分析" },
        { cat: "执行问题", conf: "未知", note: "课程质量与个人投入都未知" },
        { cat: "外部变化", conf: "低", note: "未见相关材料" }
      ],
      competing: [
        { t: "有人可能确实靠课程接到了单，只是没有出现在投诉里", n: "editor" }
      ],
      missing: [
        { t: "买了课没投诉的人的结果", n: "editor" },
        { t: "分母", n: "editor" }
      ],
      sampleHow: "来自中消协 2026 年一季度分析和两家法院官网公布的案例。",
      sampleOmitted: "买了课没投诉的人，包括满意的和自认倒霉的。",
      cannot: "不能据此估计买课的人里有多少没赚到钱。",
      models: [
        { t: "M-01 机会成本提示：先付费之前，这笔钱和接下来的时间还能做什么。本站事后分析", basis: "本站分析" }
      ],
      sources: ["S-K10", "S-K11", "S-K12"]
    }
  ],

  models: [
    {
      id: "M01", name: "M-01 机会成本提示", across: false,
      problem: "决定做不做一件事时，只看这件事本身的收益，没想到花掉的时间和钱本来可以换什么",
      required: ["这件事的全部投入，含获客和沟通", "这些投入的其他用途"],
      steps: ["列出全部投入", "写下“同样的时间和钱还可以用来做什么”，至少一项", "比较两边的回报和把握", "再决定"],
      output: "一句比较陈述，例如“这单要 13 小时，同样的时间做别的事能挣多少”",
      applies: ["投入有明确的替代用途"],
      fails: ["替代用途只是说说，从来不去做", "两边的回报都说不清"],
      counter: ["巴菲特 1989 年说，更高杠杆本可以让收益更好，但他不采用，因为小幅度的破产风险不能被额外收益抵消。比较机会成本不能只看收益，忽略下行"],
      alternatives: ["全成本时薪（本站使用的测算框架，不来自某位阐述者）", "M-02 预设调整条件"],
      origin: { yes: true, note: "Frederick、Novemsky、Wang、Dhar、Nowlis 2009 年的论文阐述了机会成本忽视。作者名单里没有 Kahneman", src: "S-M03" },
      use: { yes: false, note: "没有当事人当时使用它的记录" },
      editorApplied: true,
      effect: [
        { t: "提示考虑机会成本降低了购买率，提高了选便宜选项的比例。样本量和百分比未核验", n: "fact", src: "S-M03" },
        { t: "效果随个人消费态度的差异而变化", n: "fact", src: "S-M03" }
      ],
      cases: [
        { t: "巴菲特 2007 年谈 Dexter：名义价格 4.33 亿美元，对股东的真实代价是 35 亿美元", basis: "本站分析" },
        { t: "专题 A 的测算工具把获客和沟通小时算进总投入", basis: "本站分析" }
      ],
      exercise: "对你眼前的一单，列出全部投入，再写出这些时间和钱的另一种用途。"
    },
    {
      id: "M02", name: "M-02 预设调整条件", across: false,
      problem: "开始之后倾向为已经投入的继续投入；结果出来后，又用结果改写当时的判断",
      required: ["目标", "能观察的指标", "观察期", "预算上限"],
      steps: ["设想几周后这件事失败了，写下最可能的三个原因", "把每个原因转成一个能观察的指标和阈值", "预先写下触发哪个阈值就缩小、暂停或放弃", "到期对照记录，不改条件"],
      output: "一张“条件与行动”对照表",
      applies: ["有明确的观察期", "指标能观察到"],
      fails: ["指标观察不到", "阈值定得过松或过紧", "外部环境突变，条件本身失效"],
      counter: ["三色公司没有预设任何条件，散伙时“连散伙饭都没吃”，但损失很轻，停得并不晚"],
      alternatives: ["只设预算上限", "定期复盘"],
      origin: { yes: true, note: "步骤一出自 Klein 2007 年的事前验尸。步骤二至四是本站加的", src: "S-M01" },
      use: { yes: false, note: "没有当事人实际使用的记录" },
      editorApplied: true,
      effect: [
        { t: "Mitchell 等 1989：时间视角影响不大，结果的确定性影响大；视为确定时，解释更长、情景性原因更多", n: "fact", src: "S-M02" },
        { t: "完整的事前验尸流程：没有直接实证", n: "hypo" },
        { t: "预先设定停止条件能否减少承诺升级：没有直接实证", n: "hypo" }
      ],
      cases: [
        { t: "三色公司、Tesco。均为本站事后分析，不代表当事人当时这样想", basis: "本站分析" }
      ],
      exercise: "给专题 A 的小实验写三个失败原因，再给每个原因写一个阈值。"
    }
  ],

  fees: [
    { id: "direct", label: "客户直接付款（熟人介绍、社媒私域）", rate: 0, ratePct: "无平台费", mode: "direct", feeNote: "没有平台服务费。", settle: "按双方约定。建议写明定金、尾款和交付时间", settleNature: "editor", taxNote: "增值税：按次纳税，不含税销售额不超过 1000 元免征，超过按 1%。个税：劳务报酬预扣", src: null },
    { id: "zbj", label: "国内接单平台（以猪八戒网规则为例）", rate: null, rateMin: 0.006, rateMax: 0.20, ratePct: "0.6% 至 20%", mode: "direct", feeNote: "技术服务费按类目为成交金额的 0.6% 至 20%，具体类目的费率未核验", rateHint: "规则只给了 0.6% 到 20% 的区间。填你这一单适用的比例；不知道就留空，结果里只显示区间。", settle: "发起验收申请 7 天后自动验收；未缴或未缴足诚信保证金的，款项冻结、延迟 90 天到账；灵活兼职模式验收后延迟 3 天", settleNature: "fact", taxNote: "这个平台是否代办扣缴申报未核验，个税按直连口径保守估计", src: "S-P04" },
    { id: "platform", label: "平台代办扣缴申报（2025 年第 16 号公告）", rate: null, rateMin: 0, rateMax: 0.20, ratePct: "平台自定", mode: "platform", feeNote: "适用于确认按 16 号公告代办扣缴申报的平台。本站还没有核实任何具体平台", rateHint: "平台服务费比例由各平台自定。填你这一单适用的比例；不知道就留空。", settle: "由平台结算，周期未核验", settleNature: "", taxNote: "个税按累计预扣法：收入减 20%，再每月减 5000 元。增值税及附加由平台代办，月销售额 10 万元以下免征", src: "S-T06" },
    { id: "upwork", label: "海外平台（以 Upwork 为例）", rate: null, rateMin: 0, rateMax: 0.15, ratePct: "0% 至 15%", mode: "overseas", feeNote: "2025 年 5 月后的新合同为 0% 至 15%，按供需确定，合同开始后固定；此前的合同 10%", rateHint: "填你这一单合同显示的比例（0 到 15）；不知道就留空。", settle: "结算周期未核验", settleNature: "", taxNote: "跨境收入的个税与结汇规则未核验，这里不计税费，结果偏高", src: "S-P01" }
  ],

  tax: {
    labor: { threshold: 4000, flat: 800, rate: 0.2, brackets: [{ upTo: 20000, rate: 0.2, deduct: 0 }, { upTo: 50000, rate: 0.3, deduct: 2000 }, { upTo: Infinity, rate: 0.4, deduct: 7000 }], src: "S-T01", note: "个税是预扣口径，以含税报价估算，略偏高。年度汇算时并入综合所得，多退少补。" },
    vat: { threshold: 1000, rate: 0.01, src: "S-T03", note: "" },
    platform: { rate: 0.2, deduction: 5000, taxRate: 0.03, src: "S-T06", note: "平台代办时按累计预扣法，这里只算单月，不考虑累计。" }
  },

  assumptions: {
    hd: 6, hc: [0.3, 0.6], hm: [1, 4], cm: [0, 300],
    notes: [
      { t: "沟通与返工时间取交付时间的 30% 到 60%", n: "assump" },
      { t: "获客时间每单 1 到 4 小时", n: "assump" },
      { t: "获客现金成本每单 0 到 300 元", n: "assump" },
      { t: "平台服务费率取规则区间的两端", n: "assump", src: "S-P04" }
    ]
  },

  demoFull: { P: 3000, hd: 6, hc: 3, hm: 4, cm: 120, cs: 0, opp: "", ch: "direct", feePct: "" },
  demoMissing: { P: 3000, hd: 6, cs: 0, ch: "zbj", feePct: "" },

  browse: {
    person: [
      { t: "雷军", d: "三色公司，1990。专题 A 的练习案例", go: "go('ex-pack',{caseId:'K01'})" },
      { t: "刘强东", d: "餐厅，1995 至 1996。专题 A", go: "go('ex-pack',{caseId:'K02'})" },
      { t: "沃伦·巴菲特", d: "USAir，1989 至 1996。专题 A 的对照案例", go: "go('ex-pack',{caseId:'K03'})" },
      { t: "乔布斯", d: "被苹果解雇与 NeXT。部分核验，未进专题", go: "showSource('S-K07')" }
    ],
    industry: [
      { t: "技能服务：剪辑、设计、写作、翻译、编程", d: "专题 A", go: "go('topic')" },
      { t: "实物零售", d: "专题 B，制作中", go: "go('compare')" },
      { t: "知识产品与培训", d: "专题 C，制作中", go: "go('compare')" }
    ],
    cond: [
      { t: "每周 4 到 10 小时", d: "看匹配的路径", go: "S.c.hours=2;S.skipped=false;go('compare')" },
      { t: "不想亏钱", d: "看匹配的路径", go: "S.c.loss=0;S.skipped=false;go('compare')" },
      { t: "现在没有客户来源", d: "看匹配的路径和前置缺口", go: "S.c.channel='都没有';S.skipped=false;go('compare')" },
      { t: "等不了一个月", d: "看哪些路径被排除", go: "S.c.wait=0.5;S.skipped=false;go('compare')" }
    ],
    model: [
      { t: "M-01 机会成本提示", d: "专题 A", go: "go('topic',{focus:'model'})" },
      { t: "M-02 预设调整条件", d: "专题 A", go: "go('topic',{focus:'model'})" },
      { t: "沉没成本", d: "专题 B 候选，原始研究未核验", go: "toast('制作中')" },
      { t: "最小可行产品", d: "专题 C 候选，出处未核验", go: "toast('制作中')" }
    ]
  },

  about: {
    disclosures: [
      { block: "专题 A · 路径卡", rel: "未填写", note: "站点所有者尚未申报。未填写不等于无" },
      { block: "专题 A · 计算器的渠道选项", rel: "未填写", note: "列出的平台与本站的关系没有申报。计算器不接收任何推荐参数" },
      { block: "专题 B、C", rel: "未填写", note: "制作中" }
    ],
    changelog: [
      { date: "2026-12-06", t: "初版。核对时纠正了七处凭记忆写错的数字与归属，见主张证据表第五节" }
    ],
    golden: [
      { in: "客户直接付款，报价 3000 元", out: "增值税 29.70，个税预扣 440.00，扣费后、成本前 2530.30 元" },
      { in: "客户直接付款，报价 800 元", out: "增值税 0，个税预扣 0，扣费后、成本前 800.00 元" },
      { in: "客户直接付款，报价 4800 元。税务局算例个税 768 元", out: "增值税 47.52，个税预扣 768.00，扣费后、成本前 3984.48 元" },
      { in: "客户直接付款，报价 1010 元，不含税销售额正好 1000 元", out: "增值税 0，个税预扣 42.00，扣费后、成本前 968.00 元" },
      { in: "平台代办扣缴，首月 7000 元。税务局算例个税 18 元", out: "增值税 0，个税预扣 18.00，扣费后、成本前 6982.00 元" },
      { in: "国内平台，报价 3000 元，服务费率按 10%（假设费率）", out: "平台费 300.00，增值税 29.70，个税预扣 440.00，扣费后、成本前 2230.30 元" }
    ],
    method: "每句话归入四类：实测、当事人自述、本站分析、待验证。关键事实要能追溯到来源，关键计算要能独立复算。这个原型里的全部来源只有一人核对，没有第二人复核，没有经过用户测试。没有任何证据表明本站能提高收入。"
  }
};
