// One entry per question. Answer indices are zero-based. See README.md for the schema.
const revisionQuestions = [
  {
    "id": "1-1",
    "n": 1,
    "i": 1,
    "s": "s1-1",
    "t": "稳定币的目的与市值",
    "q": "What is the primary purpose of stablecoins as discussed in the course?",
    "o": [
      "To eliminate all market risks",
      "To maximize investment returns",
      "To maintain price stability",
      "To enable anonymity in transactions"
    ],
    "a": 2,
    "zh": "按照本课的讨论，稳定币的首要目的是什么？",
    "zo": [
      "消除所有市场风险",
      "让投资回报最大化",
      "维持价格稳定",
      "让交易能够匿名进行"
    ],
    "why": "primary purpose 问设计的首要目的。商家今天收到的货款下周还要用于进货，最关心这笔款项折回计价货币时价值别大幅波动。价格稳定（price stability）是目标，脱锚和欺诈风险仍存在。",
    "caution": "",
    "notes": [
      "primary purpose",
      "想象你开店收款，货款要留到下周付房租，你最想让哪件事保持不变？",
      [
        "all 把范围扩大到所有风险。即使币价稳定，发行人也可能暂时不让你赎回。",
        "追求最高回报意味着想靠涨价或利息赚钱。若一枚币始终约值一美元，它照样可以实现设计目标。",
        "题目问首要目的。收 100 枚后，希望下周仍能买到约 100 美元的货，这就需要币价贴近目标。",
        "匿名关心别人能否认出付款人。即使付款双方实名，也可以使用稳定币。"
      ],
      "一枚币的目标是 1 美元，现在只卖 0.97 美元。还能称为稳定币吗？",
      "可以。它仍以稳价为目标，现在的市价比目标低 3%，出现了脱锚。题目若改问稳价有没有完全成功，就要答没有。"
    ],
    "path": [
      "m-aim",
      11
    ],
    "rank": [
      "P2",
      9,
      "用商家收款的例子解释稳定币首先要解决什么问题。"
    ]
  },
  {
    "id": "1-2",
    "n": 1,
    "i": 2,
    "s": "s1-2",
    "t": "四类稳定币",
    "q": "Which of the following is NOT a type of stablecoin mentioned in the course?",
    "o": [
      "Commodity-backed",
      "Debt-collateralized",
      "Crypto-collateralized",
      "Fiat-collateralized"
    ],
    "a": 1,
    "zh": "以下哪一项不属于本课提到的稳定币类型？",
    "zo": [
      "商品支持型",
      "债务抵押型",
      "加密资产抵押型",
      "法币抵押型"
    ],
    "why": "先圈出 NOT。课上四类是法币抵押（fiat）、商品支持（commodity）、加密资产抵押（crypto）和算法型（algorithmic）。Debt-collateralized 不在这四类里。",
    "caution": "",
    "notes": [
      "NOT a type",
      "看到 NOT，先给课堂列过的类别打勾，最后选没有勾的那项。",
      [
        "commodity 指商品。每枚对应一定重量黄金的例子就属于这一类，题目要找未列出的类别，应排除。",
        "debt 是债务。借出稳定币会形成债务，但课堂没有把“债务抵押”单列为四类之一，符合 NOT。",
        "crypto 指加密资产。锁住价值 150 美元的 ETH，借出 100 美元的币，就是课堂讲的加密抵押型。",
        "fiat 指法币。发行人用现金等储备支持兑换，属于课堂第一类，也要排除。"
      ],
      "四个选项里少了哪种课上讲过的类型？举一个辨认它的线索。",
      "算法型（algorithmic）。例如价格偏离目标后，程序按规则调整持币数量。题目问“未列入课堂分类”和“课上有但选项没列”时，答案不同。"
    ],
    "path": [
      "t-kind",
      11
    ],
    "rank": [
      "P2",
      9,
      "给课堂四类稳定币各举一例，再处理题干里的 NOT。"
    ]
  },
  {
    "id": "1-3",
    "n": 1,
    "i": 3,
    "s": "s1-1",
    "t": "稳定币的目的与市值",
    "q": "What critical technology underlies both cryptocurrencies and stablecoins?",
    "o": [
      "Artificial Intelligence",
      "Cloud Storage",
      "Quantum Computing",
      "Blockchain"
    ],
    "a": 3,
    "zh": "加密货币与稳定币背后共同的关键技术是什么？",
    "zo": [
      "人工智能",
      "云存储",
      "量子计算",
      "区块链"
    ],
    "why": "题目问共同的底层技术。按本课例子，比特币和 USDC 的转账都由区块链（blockchain）记账。稳定币还需要额外的稳价机制。",
    "caution": "",
    "notes": [
      "underlies both",
      "把 underlies both 读成“两者共用哪套记账基础”，暂时别考虑价格会不会变。",
      [
        "AI 可以协助分析交易，转账能否成立仍由账本规则判断，不要求 AI 做决定。",
        "云存储解决把文件放在哪里。节点用本机硬盘也能保存和核对账本。",
        "课上转账的签名与核对可以在普通计算机上完成，量子计算不是运行前提。",
        "课程里的两类币都能通过区块链记录转移，节点可以按共同规则验证余额和交易顺序。"
      ],
      "同一条链上有两种代币，为什么只有一种努力维持 1 美元？",
      "底层账本只负责记录和验证。还要看代币自身有没有一美元的目标、赎回安排或调节规则。共用账本不代表共用价格机制。"
    ],
    "path": [
      "m-dlt",
      11
    ],
    "rank": [
      "P3",
      9,
      "区分两类代币共同的记账基础与各自的价格机制。"
    ]
  },
  {
    "id": "1-4",
    "n": 1,
    "i": 4,
    "s": "s1-7",
    "t": "稳定币风险",
    "q": "What is a significant risk associated with stablecoins mentioned in the course?",
    "o": [
      "They guarantee high returns",
      "They have fixed supply regardless of market demand",
      "They can be involved in scams",
      "They are immune to fraud"
    ],
    "a": 2,
    "zh": "以下哪一项是课上提到的稳定币重要风险？",
    "zo": [
      "它们保证高回报",
      "无论市场需求如何，它们的供应量都固定不变",
      "它们可能被用于诈骗",
      "它们不会受到欺诈影响"
    ],
    "why": "scam 指骗局。即使币价一直在 1 美元附近，也可能有人骗你把币转给他。价格稳定无法保证交易对手可信。",
    "caution": "",
    "notes": [
      "significant risk",
      "把四项分别读成“拿币付款后，哪种损失可能发生”，留意 can 只要求存在这种可能。",
      [
        "所谓保证高回报可能是骗局的诱饵，稳定币本身没有给所有持有人提供这种保证。",
        "固定供应并非共同特点。比如在平价金库里，用户存入现金就能增发，赎回时又会销毁。",
        "有人冒充商家收走真实稳定币却不发货。这里的风险来自虚假交易，币价完全可以保持稳定。",
        "immune 表示完全不受影响。即使系统正确执行每一笔转账，人仍可能被虚假承诺误导。"
      ],
      "商家拿出一张链上转账记录，能证明收款地址属于他、货也已发出吗？",
      "记录只能说明哪些地址之间转了多少币。地址归属要另核实，货物交付要查物流或签收记录。回答风险题时，把缺的两项证据分开写。"
    ],
    "path": [
      "m-scam",
      11
    ],
    "rank": [
      "P1",
      4,
      "为稳定币的一项便利配上具体风险和可能受损的一方。",
      "这里对应稳定币利弊。诈骗案例的具体处理见第 11 页。"
    ]
  },
  {
    "id": "1-5",
    "n": 1,
    "i": 5,
    "s": "s2-2",
    "t": "代币化与权属",
    "q": "How does the course define tokenization?",
    "o": [
      "The transformation of assets into a digital format that can be traded on a blockchain",
      "The regulation of cryptocurrencies by government agencies",
      "The process of converting cryptocurrencies into fiat money",
      "The act of creating new cryptocurrencies"
    ],
    "a": 0,
    "zh": "本课怎样定义代币化？",
    "zo": [
      "把资产转化为能在区块链上交易的数字形式",
      "政府机构对加密货币实施监管",
      "把加密货币转换成法定货币的过程",
      "创建新的加密货币"
    ],
    "why": "记住 tokenization 的方向。比如把一项收租权拆成 100 份，用链上代币表示每份权利。只创建一种新币，未必涉及把已有资产或权利数字化。",
    "caution": "",
    "notes": [
      "define tokenization",
      "先问两件事，代币代表什么权益，谁的持有记录被写上链？",
      [
        "例如房东把租金收益权映射为可转让的链上份额。原有权利与代币建立对应关系，正好符合定义。",
        "监管是在规定谁可以做、要遵守什么条件。即使发布了监管规则，也可能一枚代币都没创建。",
        "把已有的币出售换成现金属于兑换。这里没有把某项资产或权利用代币表示。",
        "写程序发 100 枚新币，只能说明产生了数字单位。还要说明这些单位代表哪项原有权利，才能对应本题定义。"
      ],
      "一张面值 10,000 元的发票被做成 100 份等额收款权。买 3 份，到期足额回款时能分多少？",
      "忽略费用，10,000 ÷ 100 × 3 = 300 元。买到的是相应比例的收款权，买方到期是否付款仍影响实际收入。"
    ],
    "path": [
      "t-rent",
      12
    ],
    "rank": [
      "P2",
      12,
      "换一种现实资产，说明代币代表什么、能转让什么。"
    ]
  },
  {
    "id": "1-6",
    "n": 1,
    "i": 6,
    "s": "s1-2",
    "t": "四类稳定币",
    "q": "How do algorithmic stablecoins maintain their price stability?",
    "o": [
      "By regulating supply and demand through algorithms",
      "By using fixed interest rates",
      "By securing physical reserves",
      "By pegging to government currency"
    ],
    "a": 0,
    "zh": "算法型稳定币怎样维持价格稳定？",
    "zo": [
      "通过算法调节供需",
      "采用固定利率",
      "以实物储备作保障",
      "与政府发行的货币挂钩"
    ],
    "why": "algorithmic 表示用程序规则调节供给或兑换条件，试图影响市场价格。例如 AMPL 会按规则调整持币数量。盯住哪种货币是目标，如何调整供给才是题目要问的手段。",
    "caution": "",
    "notes": [
      "How do algorithmic stablecoins",
      "How 在问价格跑偏后系统会做什么，先找能改变市场供给或兑换激励的动作。",
      [
        "规则可以改变代币数量或兑换条件，影响人们买卖的意愿。市场是否响应还要看实际需求。",
        "固定利率告诉你利息怎么算，却没有说明币价偏离目标后怎样调节。不同方案也未必提供利息。",
        "把黄金等实物放进仓库，解释的是用什么商品作支持，缺少算法如何调价的过程。",
        "盯住美元只说出了要去的目标。储备型和算法型都能把 1 美元定为目标。"
      ],
      "假设市场价格偏高，规则将所有余额同比增加 20%。原有 50 枚会变几枚？会更富吗？",
      "50 × 1.2 = 60 枚。别人也同比增加，所以持有比例不变。还要把 60 乘调整后的市价，才能比较总价值。"
    ],
    "path": [
      "t-rebase",
      11
    ],
    "rank": [
      "P2",
      10,
      "给定价格偏离方向，推演规则怎样影响供应和兑换意愿。"
    ]
  },
  {
    "id": "1-7",
    "n": 1,
    "i": 7,
    "s": "s1-6",
    "t": "UST、LUNA 与 Anchor",
    "q": "What did Luna collapse demonstrate in the context of stablecoins?",
    "o": [
      "Risks associated with algorithmic stablecoins",
      "The effectiveness of regulation",
      "Guaranteed returns in stablecoin investments",
      "The importance of fiat backing"
    ],
    "a": 0,
    "zh": "从稳定币的角度看，LUNA 崩盘说明了什么？",
    "zo": [
      "算法稳定币涉及的风险",
      "监管的有效性",
      "投资稳定币可以获得有保证的回报",
      "法币支持的重要性"
    ],
    "why": "UST 是力求锚定 1 美元的稳定币，LUNA 是承接兑换压力的代币。UST 集中赎回时，新发 LUNA 越多，卖压可能越大。这个死亡螺旋（death spiral）暴露了算法稳价失效的风险。",
    "caution": "本题按维持价格的机制分类。讲义另有从关联资产角度讨论 LUNA 的段落，别把两种分类依据混在一起。",
    "notes": [
      "Luna collapse",
      "先认清谁想保持一美元，谁在对方遭遇赎回时大量增发。",
      [
        "UST 要维持一美元。集中退出会迫使系统发行更多 LUNA，价格下跌后又得发得更多，暴露了这个兑换机制的风险。",
        "要评价监管有没有效果，需要知道采取了什么措施、结果怎样。只看到价格崩溃不足以证明监管有效。",
        "应用给出的收益率再高，也无法保证将来卖掉代币时能收回本金。崩盘本身就是反例。",
        "若用法币储备，仍要看能否兑付。这个案例直接展示的是集中赎回 UST 和增发 LUNA 之间的反馈循环。仅凭崩盘不能断定换成法币储备会怎样。"
      ],
      "按课堂模型，赎回 60 UST 时，LUNA 从每枚 12 美元跌到 3 美元。系统要发的枚数怎样变？",
      "先把 60 UST 按目标折成 60 美元。原来发 60 ÷ 12 = 5 枚，现在发 60 ÷ 3 = 20 枚。数量变成四倍，卖出时还可能继续跌。"
    ],
    "path": [
      "t-spiral",
      11
    ],
    "rank": [
      "P2",
      10,
      "按先后顺序讲清 UST 退出潮如何影响 LUNA。"
    ]
  },
  {
    "id": "1-8",
    "n": 1,
    "i": 8,
    "s": "s2-2",
    "t": "代币化与权属",
    "q": "What constitutes Real World Assets (RWA) as discussed in this course?",
    "o": [
      "All NFTs",
      "Commodities except gold",
      "Digital currencies like Bitcoin",
      "Physical items like real estate and luxury goods"
    ],
    "a": 3,
    "zh": "按照本课的讨论，哪些属于现实世界资产（RWA）？",
    "zo": [
      "所有 NFT",
      "黄金以外的大宗商品",
      "Bitcoin 等数字货币",
      "房地产和奢侈品等实物资产"
    ],
    "why": "房产、名表等在发币以前就存在，符合 Real World Assets 的典型例子。NFT 描述代币形式，不能单凭这个标签判断背后有没有现实资产。",
    "caution": "选项列的是例子。RWA 也可包括应收账款、国债等链下权利。",
    "notes": [
      "Real World Assets",
      "把代币标签遮起来，问现实中是否有一件物品或一项可以追索的权利。",
      [
        "all 说得太满。NFT 是带独特编号的代币，纯数字收藏品也可以做成 NFT，背后未必对应链下资产。",
        "except gold 特意排除黄金。保管在库房里的金条恰好就是典型实物资产。",
        "比特币本身由网络规则产生。持有它不会自动取得一份现实仓单、债券或房产权益。",
        "房产和奢侈品都可以在链下查验、登记或保管，是符合题意的实例。这一项没有要求所有 RWA 都能摸得到。"
      ],
      "一笔尚未收回的租金看不见摸不着，能否作为这类代币背后的资产？",
      "可以。能依据合同主张的应收租金是一项链下权利。要核对谁有收款权、谁负责付款，以及能否把该权利分配给代币持有人。"
    ],
    "path": [
      "t-rent",
      12
    ],
    "rank": [
      "P3",
      12,
      "从实物、收款权和数字凭证中辨认代币背后的资产。"
    ]
  },
  {
    "id": "1-9",
    "n": 1,
    "i": 9,
    "s": "s0-3",
    "t": "课程范围与 AI",
    "q": "What does the course say about using AI tools for assignments?",
    "o": [
      "Students must only use their personal reflections",
      "It is strongly discouraged",
      "It is allowed and encouraged with proper citation",
      "AI should replace all student work"
    ],
    "a": 2,
    "zh": "本课对作业中使用 AI 工具有何规定？",
    "zo": [
      "学生只能依据自己独立思考的结果完成作业",
      "强烈不建议使用 AI 工具",
      "只要规范注明来源，就允许并鼓励使用 AI 工具",
      "AI 应代替学生完成所有工作"
    ],
    "why": "按材料中的课程说明，允许并鼓励合理使用 AI，条件包括说明使用情况、按要求注明来源，并由学生作实质修改。proper citation 强调注明使用，全部交由工具代做不符合这项要求。",
    "caution": "此题只涉及本课作业说明，不能据此推断考试规则。",
    "notes": [
      "AI tools for assignments",
      "圈住 assignments，本题只查课程作业允许怎样使用工具。",
      [
        "only 把可用资料和工具都排除了。老师要求有自己的判断与修改，并没有把个人感想设成唯一来源。",
        "discouraged 表示不鼓励，和课上允许并鼓励恰当使用工具的说明方向相反。",
        "proper citation 点出了使用条件。可以借助工具整理初稿，还要披露用途、核实资料，并做自己的实质性修改。",
        "replace all 表示把整份作业交给工具完成。这忽略了学生应展示的理解、核验和修改。"
      ],
      "AI 给了一组市值数字，你已经在末尾声明用过 AI。这样就能直接交吗？",
      "还需要查原始来源、日期和单位，自己重算并修改分析。声明说明用了什么工具，核验才回答数字是否可靠。"
    ],
    "path": [
      "m-course",
      0
    ],
    "rank": [
      "P4",
      23,
      "核对本课作业对工具使用、披露和修改的要求。"
    ]
  },
  {
    "id": "1-10",
    "n": 1,
    "i": 10,
    "s": "s1-1",
    "t": "稳定币的目的与市值",
    "q": "What is one benefit of stablecoins mentioned in the course?",
    "o": [
      "Increased transaction speeds across borders",
      "The price fluctuation can enable an investor to earn a lot in a short period of time",
      "There is a moment that it can be used to buy Tesla",
      "Complete elimination of transaction fees"
    ],
    "a": 0,
    "zh": "下列哪一项是本课提到的稳定币好处？",
    "zo": [
      "提高跨境交易速度",
      "价格波动能让投资者在短时间内赚很多钱",
      "曾经有一段时间可以用它购买 Tesla 汽车",
      "完全免除交易费用"
    ],
    "why": "cross-border 指跨境。利用链上网络有机会加快跨境转账。转得快与完全免手续费是两个判断，网络费用仍可能存在。",
    "caution": "",
    "notes": [
      "one benefit",
      "找一个可以改善普通人收付款体验的优点，不需要证明每笔交易都这样。",
      [
        "双方都能使用同一网络时，款项可能更早到达对方地址。若还要换成当地货币，到账时间需另算。",
        "靠短期剧烈波动赚差价的同时也可能大亏，反而让商家更难稳定标价。",
        "某品牌在某个时点接受某种币，只能说明一次商家选择，不能概括整类稳定币的普遍优势。",
        "complete elimination 指费用全部消失。链上执行、兑换或提现都可能收费，速度快不能推出零成本。"
      ],
      "币两分钟到对方钱包，换成本地现金却要一天。能否说跨境付款全程只要两分钟？",
      "两分钟只量到了链上转账。若收款人要的是银行存款，还要计入兑换、审核和银行入账的时间。先说明“到账”指到哪一步。"
    ],
    "path": [
      "m-cross",
      11
    ],
    "rank": [
      "P1",
      4,
      "从收款人的角度说出一种使用便利及其适用条件。"
    ]
  },
  {
    "id": "1-11",
    "n": 1,
    "i": 11,
    "s": "s1-1",
    "t": "稳定币的目的与市值",
    "q": "Stablecoins are a type of cryptocurrency designed to keep the owner's identify strictly anonymous.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "稳定币是一类旨在使持有人身份严格匿名的加密货币。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "这句话前半段的分类可以成立，但设计目的错了。stable 指稳定价格，strictly anonymous 指严格匿名，公开账本上的地址和资金流向仍可能被关联。",
    "caution": "原题把 identity 写作 identify，按“身份”理解。作答时抓住 strictly anonymous。",
    "notes": [
      "strictly anonymous",
      "先把句子拆成“属于哪一类”和“设计用来做什么”，两半都成立才能选 True。",
      [
        "误把地址没写姓名当成严格匿名。交易对手可能知道谁控制该地址，公开流水也可能把多笔付款关联起来。",
        "稳定币的核心目标是稳价。即使某次付款能暂时隐藏身份，也无法推出这种币专为严格匿名而设计。"
      ],
      "若收款页面只显示一串地址，能否断定付款金额也看不见？",
      "不能。真实姓名是否可见和交易内容是否公开可以分开。公开账本可能隐藏姓名，却列出地址、金额和时间。"
    ],
    "path": [
      "m-privacy",
      11
    ],
    "rank": [
      "P3",
      9,
      "把币价目标和持有人身份保护分成两个问题。"
    ]
  },
  {
    "id": "1-12",
    "n": 1,
    "i": 12,
    "s": "s2-2",
    "t": "代币化与权属",
    "q": "Tokenization is the process related to converting real-world assets (RWA) into digital tokens.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "代币化是将现实世界资产（RWA）转化为数字代币的相关过程。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "把链下权利用链上代币表示，属于 tokenization。比如一套房的租金收益可以拆成多份代币，房屋本身仍在原地。",
    "caution": "",
    "notes": [
      "converting real-world assets",
      "把 converting 想成给一项现实权利建立可核对的数字凭证。",
      [
        "如果 1,000 份代币对应一笔租金收入，持有人名册在链上更新，现实收款权就有了数字表示。",
        "选 False 常因为觉得房子不可能“变成代码”。这里被数字化的是权利的表示与记录，实体无需移动。"
      ],
      "公寓的净租金权拆成 100 份，你有 10 份，能直接搬进去住吗？",
      "仅凭这 10 份不能。约定给你的是净租金的 10%，入住权和房屋所有权要分别看合同与登记。"
    ],
    "path": [
      "t-rent",
      12
    ],
    "rank": [
      "P3",
      12,
      "用房租分配例子画出资产、权利和数字份额的关系。"
    ]
  },
  {
    "id": "1-13",
    "n": 1,
    "i": 13,
    "s": "s0-3",
    "t": "课程范围与 AI",
    "q": "The course COM7810 mainly teaches students programming smart contracts.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "COMP7810 课程主要教学生编写智能合约。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "mainly 是关键。本课还讲稳定币、资产代币化、商业模式及风险，写合约是用来验证这些机制的实践环节。",
    "caution": "原题写作 COM7810，指本课程 COMP7810。",
    "notes": [
      "mainly teaches",
      "mainly 是“主要教什么”，与“有没有写过代码”是两个不同问题。",
      [
        "看到实验中部署了智能合约就选 True，会把一种学习方法当作整门课的主题。稳定币风险、产权与支付等问题还需要经济和制度分析。",
        "课程要求用代码解释金融机制。例如看懂赎回时先烧券再付款，还要解释为什么储备不足会影响兑现。"
      ],
      "课程不以编程为主，可以跳过实验代码吗？",
      "不能。按课堂复习提示，应能用自己的话解释关键语句、谁在调用、哪些余额改变，以及如何用测试验证结果。"
    ],
    "path": [
      "m-course",
      0
    ],
    "rank": [
      "P4",
      23,
      "区分课程整体目标与编程实验承担的任务。"
    ]
  },
  {
    "id": "1-14",
    "n": 1,
    "i": 14,
    "s": "s1-2",
    "t": "四类稳定币",
    "q": "Stablecoins can be fiat-collateralized, commodity-backed, crypto-collateralized, or backed by the predicted profit of a company in nature.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "稳定币可以由法币、商品、加密资产或者公司的预计利润提供支持。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "前三项与课件分类一致，最后一项 predicted profit 指公司预计利润。课件的第四类是按规则调节供给的算法型（algorithmic），题目把这一项换掉了。",
    "caution": "",
    "notes": [
      "predicted profit",
      "遇到四项并列的判断题，逐个核对，别看到熟悉的前三项就提前作答。",
      [
        "预计利润是对未来经营结果的预测，不能直接当成已经能拿来赎回的储备。它也不在课上列的四类里。",
        "只需找到一项替换错误就能判整句为假。漏掉的是算法型，例如按价格偏离程度调整供应量。"
      ],
      "把最后一项换成 algorithmic 后，若题目再问锁住价值 150 美元的 ETH、借出 100 美元，属于哪类，抵押率多少？",
      "加密资产抵押型。抵押率 = 抵押价值 ÷ 债务价值 × 100% = 150%。抵押品是 ETH，债务才是借出来的 100 美元。"
    ],
    "path": [
      "t-kind",
      14
    ],
    "rank": [
      "P2",
      9,
      "逐项核查四种支持机制，说明持有人靠什么兑现。"
    ]
  },
  {
    "id": "1-15",
    "n": 1,
    "i": 15,
    "s": "s1-6",
    "t": "UST、LUNA 与 Anchor",
    "q": "The collapse of Luna was attributed to its backing of TerraUSD (UST) with bitcoins.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "LUNA 的崩盘被归因于用比特币为 TerraUSD（UST）提供支持。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "题目问崩盘原因。课堂分析的是 UST 脱锚、持有人赎回、新发 LUNA 承压，继而更多持有人退出的循环。把主要原因归为比特币抵押，跳过了这个机制。",
    "caution": "区分维稳机制与应急储备。本题的判断不能推出项目历史上从未持有过比特币。",
    "notes": [
      "was attributed to",
      "was attributed to 要你判断因果，别把“项目持有过某种资产”直接读成“它因此崩盘”。",
      [
        "即使项目持有过比特币作储备，也没有说明日常如何兑出 UST，更没有解释为什么 LUNA 会越发越多。",
        "按课堂模型，换回的是按当时报价计算的 LUNA。LUNA 价格越低，每赎回同样多的 UST 就要新发越多枚，卖出压力随之增大。"
      ],
      "假设按报价销毁 10 UST 后收到 2 枚 LUNA，实际卖出时每枚只有 3 美元。最终拿到多少现金？",
      "忽略费用，只卖得 2 × 3 = 6 美元。兑换时按 10 美元计价，不代表手中已收到 10 美元现金。"
    ],
    "path": [
      "t-spiral",
      11
    ],
    "rank": [
      "P2",
      10,
      "分开讨论储备安排、日常兑换机制和失效原因。"
    ]
  },
  {
    "id": "1-16",
    "n": 1,
    "i": 16,
    "s": "s0-3",
    "t": "课程范围与 AI",
    "q": "Continuous assessment in the course includes only one assignment and no tests.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "这门课的平时考核只包含一次作业，而且没有测验。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "continuous assessment 指平时考核。Lecture 1 上第 2 页写的是约两次作业或实验练习，并提到可能有一次测验。题干却把次数和有无测验都说死了。",
    "caution": "这是开课时的安排。about 指大约，maybe 指可能。不能拿它推断学期末实际完成的作业或测验次数。",
    "notes": [
      "only one assignment and no tests",
      "先拆成两个判断，分别核对作业数量和测验安排。",
      [
        "“只有一次”和“没有测验”必须同时得到支持才能选 True。课件既没有把作业限定为一次，也没有排除测验。",
        "题干的 only 和 no 都比课件说得更绝对。比如“可能测一次”说明仍有测验的可能，不能改写成确定没有。"
      ],
      "如果英文改成 The final exam counts for 40% of the course grade，能推出这场考试的选择题占 40% 吗？",
      "不能。平时成绩占课程总评的 60%，期末占总评的 40%。这两个比例都没说明试卷内部各题型的分值。"
    ],
    "path": [
      "m-assess",
      0
    ],
    "rank": [
      "P4",
      23,
      "分开核对平时考核的项目、次数和总评占比。",
      "考核安排见 Lecture 1 上第 2 页。整理稿第 23 页提示这类题先回课程说明。"
    ],
    "added": true
  },
  {
    "id": "1-17",
    "n": 1,
    "i": 17,
    "s": "s0-3",
    "t": "课程范围与 AI",
    "q": "It is prohibited to use AI tools to write smart contracts.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "禁止使用 AI 工具编写智能合约。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "prohibited 表示禁止。第 9 题提到课程允许在特定条件下使用 AI，要求说明并自行修改，所以不能推出一概禁止。",
    "caution": "判断限于题目所指的课程安排。",
    "notes": [
      "prohibited",
      "把 prohibited 换成“一律不许”，再看课程是否给过允许使用的条件。",
      [
        "若一律禁止，连声明后用 AI 协助起草代码也不行。这与作业说明中允许合理辅助的条件不符。",
        "课程允许按要求披露并自行核验、修改。存在这种合规用法，就能推翻“一律不许”，但不代表可以原样提交。"
      ],
      "AI 草拟的合约通过了测试，能否省去使用说明？",
      "不能。测试验证了指定场景下的行为，使用说明交代作业怎样完成。还应自己检查、修改，并能解释关键语句。"
    ],
    "path": [
      "m-course",
      0
    ],
    "rank": [
      "P4",
      23,
      "辨认课程作业规则中有条件使用与全面禁止的区别。"
    ]
  },
  {
    "id": "1-18",
    "n": 1,
    "i": 18,
    "s": "s1-1",
    "t": "稳定币的目的与市值",
    "q": "The current market capitalization of stablecoins exceeds 300 billion USD.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "稳定币目前的总市值超过 3,000 亿美元。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "300 billion USD 等于 3,000 亿美元，整理材料给出的课件量级超过这条线。单个币种的市值（market capitalization）等于市价乘流通量，多个币种再相加。",
    "caution": "current 按课件取数时点理解，别把课件数字当成实时行情。",
    "notes": [
      "exceeds 300 billion USD",
      "先做单位换算，再看比较符号，exceeds 是严格大于，刚好相等也不算。",
      [
        "按本题对应的课件统计时点，所有稳定币合计市值越过了 3,000 亿美元。这是多个币种的合计数。",
        "若只查某一种币的市值，或把 billion 当成一亿，就可能误判。一个品种低于门槛，不能推出总和也低于门槛。"
      ],
      "某币有 1,000 万枚已发行，200 万枚未流通，其余每枚报价 0.98 美元。市值多少，能证明库里有这么多钱吗？",
      "流通量 = 1,000 万 − 200 万 = 800 万枚。市值 = 800 万 × 0.98 = 784 万美元。它衡量流通规模，储备够不够要另查实际资产和赎回承诺。"
    ],
    "path": [
      "m-size",
      9
    ],
    "rank": [
      "P3",
      9,
      "核对课件取数时点，再算市值并解释它能说明什么。",
      "P1 重点是市值的算法与意义。这题只核对课件时点的历史数值。"
    ]
  },
  {
    "id": "1-19",
    "n": 1,
    "i": 19,
    "s": "s4-3",
    "t": "匿名与不可关联",
    "q": "Anonymity in blockchain allows users to hide the transaction details from other users..",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "区块链上的匿名性能让用户向其他用户隐藏交易细节。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "匿名（anonymity）问能否识别真人，保密（confidentiality）问能否读到内容。即使不知道某地址属于谁，仍可能看到金额和去向。",
    "caution": "按题目讨论的公开账本场景判断。",
    "notes": [
      "hide the transaction details",
      "看到 hide 先找宾语，题干要藏的是交易详情，anonymity 关心的是身份。",
      [
        "不知道付款人的真实姓名，仍可能在公开账本上看到某地址付出了 20 枚币。这个例子已足以推翻“匿名就能隐藏详情”。",
        "身份匿名与内容保密可以分别实现。题目从前一项直接推出后一项，缺少隐藏金额等内容的机制。"
      ],
      "某地址付了三次款，没人知道它属于谁，但旁观者知道三笔都来自同一地址。哪项隐私仍然不足？",
      "不可关联性（unlinkability）。虽然旁观者未必知道真人身份，却能把这三笔付款联系起来。"
    ],
    "path": [
      "m-privacy",
      20
    ],
    "rank": [
      "P2",
      14,
      "用一笔公开转账区分身份、内容和交易关联。"
    ]
  },
  {
    "id": "1-20",
    "n": 1,
    "i": 20,
    "s": "s1-1",
    "t": "稳定币的目的与市值",
    "q": "Only the stablecoins backed by fiat currency can do cross-border transactions fast.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "只有法币支持的稳定币才能快速进行跨境交易。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "only 把转账速度限定在一种抵押类型上。速度取决于所用网络和结算环节，其他类型的稳定币也能使用同一网络。",
    "caution": "",
    "notes": [
      "Only the stablecoins backed by fiat currency",
      "遇到 Only，找一种没用法币储备、却也能在同一网络转账的例子。",
      [
        "法币储备主要影响按约定换回资产的能力，不能单靠它决定节点处理交易要多长时间。",
        "假设黄金支持的代币也能在同一条链上转账，收款人也接受，就可能很快转到境外地址。这个反例足以否定 only。"
      ],
      "两种币在同一条链上都很快转到收款人地址，为什么换成现金的时间可能不同？",
      "发行窗口、资格检查、储备变现时间和银行入账安排可能不同。比较速度前，先区分链上转移与链下兑付。"
    ],
    "path": [
      "m-cross",
      11
    ],
    "rank": [
      "P2",
      9,
      "分别分析储备类型、转账网络与跨境到账时间。"
    ]
  },
  {
    "id": "1-21",
    "n": 1,
    "i": 21,
    "s": "s1-1",
    "t": "稳定币的目的与市值",
    "q": "What distinguishes stablecoins from traditional cryptocurrencies?",
    "o": [
      "Stablecoins have a stable value pegged to an asset.",
      "Stablecoins cannot be used for transactions.",
      "Stablecoins are not based on blockchain technology.",
      "Stablecoins are only issued by central banks."
    ],
    "a": 0,
    "zh": "稳定币与传统加密货币的区别是什么？",
    "zo": [
      "稳定币与某种资产挂钩，价值稳定",
      "稳定币不能用于交易",
      "稳定币不以区块链技术为基础",
      "稳定币只能由央行发行"
    ],
    "why": "pegged to 表示锚定。稳定币有明确的参考物和稳价目标，比如希望 1 枚约等于 1 美元。它仍可用于交易，发行方也未必是央行。",
    "caution": "题目中的 stable value 指设计目标，市价仍可能偏离锚点。",
    "notes": [
      "distinguishes",
      "用排除法找出稳定币特有的设计要求，双方都能做的事情不能用来区分。",
      [
        "关键是明确参照物并尝试跟住它。例如每枚目标为一美元，比特币则没有这项固定兑换目标。",
        "稳定币本来就能用于支付和转账。商家是否愿意接收，与技术上能否转移是两件事。",
        "课程里的稳定币和比特币都能在区块链上流转，不能靠“有没有用区块链”把两者分开。",
        "把央行数字货币和稳定币混在了一起。私人机构也可以发行以法币价格为参照的稳定币。"
      ],
      "代币跟踪 1 克黄金。金价从 60 涨到 66 美元，代币仍卖 60 美元，是否偏离目标？",
      "是。低了 6 美元，偏离约 6 ÷ 66 ≈ 9.1%。若代币也涨到 66 美元，尽管美元价格变动，它仍贴近黄金目标。"
    ],
    "path": [
      "t-kind",
      11
    ],
    "rank": [
      "P1",
      4,
      "按定价方式和信用来源比较普通加密资产与稳定币。"
    ]
  },
  {
    "id": "1-22",
    "n": 1,
    "i": 22,
    "s": "s2-1",
    "t": "CBDC、法偿与普惠",
    "q": "Which technology is integral to the functioning of cryptocurrencies, stablecoins, and CBDC (in Hong Kong, i.e., e-HKD)?",
    "o": [
      "Blockchain",
      "Web servers",
      "SQL databases",
      "Cloud storage"
    ],
    "a": 0,
    "zh": "哪种技术对加密货币、稳定币以及香港的央行数字货币（即 e-HKD）的运作都很重要？",
    "zo": [
      "区块链",
      "Web 服务器",
      "SQL 数据库",
      "云存储"
    ],
    "why": "抓住括号内的香港例子。整理材料把课上讨论的 e-HKD 技术方案与加密货币、稳定币放在一起比较，共同项是 blockchain。",
    "caution": "这里只问课件里的具体方案。卷一第 52 题问所有 CBDC 是否都必须用区块链，两题的范围不同。",
    "notes": [
      "in Hong Kong, i.e., e-HKD",
      "先把括号读完。这道题比较的是课上选定的三个例子，范围没有扩大到全世界的方案。",
      [
        "按测验整理的课堂模型，三者都以区块链作共同记账技术。它在这里负责记录和核对价值转移。",
        "网页服务器可以提供钱包界面。仅能打开一个网页，不能解释多方如何共同核对转账。",
        "SQL 数据库可以用于保存业务数据，题目要找的是三个课堂例子共同采用的账本技术。",
        "云存储解决文件放在哪儿，用它保存一份账本仍没有说明参与者如何验证和更新记录。"
      ],
      "若题干改成 “Must every CBDC use a blockchain?” 还应答 Yes 吗？",
      "应答 No。CBDC 的关键特征是由央行发行并构成央行的直接负债。如何存储和更新记录属于技术选择，不能把本题例子推广到所有方案。"
    ],
    "path": [
      "t-tea",
      13
    ],
    "rank": [
      "P3",
      11,
      "区分课堂中的特定技术方案与所有 CBDC 的必要条件。"
    ]
  },
  {
    "id": "1-23",
    "n": 1,
    "i": 23,
    "s": "s2-1",
    "t": "CBDC、法偿与普惠",
    "q": "What is one of the main reasons for countries to develop Central Bank Digital Currencies (CBDCs)?",
    "o": [
      "To reduce transaction fees in blockchain networks.",
      "To eliminate all forms of cash.",
      "To facilitate illegal transactions.",
      "To improve financial inclusion."
    ],
    "a": 3,
    "zh": "各国发展央行数字货币（CBDC）的主要原因之一是什么？",
    "zo": [
      "降低区块链网络的交易费用",
      "消除一切形式的现金",
      "为非法交易提供便利",
      "促进普惠金融"
    ],
    "why": "financial inclusion 指让原先难获金融服务的人更容易使用支付等基础服务。题目只问一个可能的动机，全面取消现金的说法超出了这个目标。",
    "caution": "",
    "notes": [
      "one of the main reasons",
      "先想政府想让哪一群人更方便地付款，再区分政策目标和网络技术参数。",
      [
        "提高支付效率可能降低某些成本，但推出央行货币并不能直接改变现有公链向用户收取的网络费。",
        "all forms 把范围说满了。新添一种数字支付选择，也可以让纸币继续流通。",
        "便利合法支付与方便非法交易含义相反。隐私保护等设计也不能被解读成鼓励违法用途。",
        "例如偏远地区缺少银行网点，若能提供可负担的数字钱包，就可能让原来难以获得服务的人也能收付款。"
      ],
      "即使推出了低费率数字钱包，为什么仍可能有人没法使用？",
      "有些人缺少设备或网络，有些人无法完成身份核验。降低费用只解决部分障碍，还要问目标人群是否真的用得上。"
    ],
    "path": [
      "m-bank",
      13
    ],
    "rank": [
      "P1",
      11,
      "从使用者的困难出发解释央行发展数字货币的动机。"
    ]
  },
  {
    "id": "1-24",
    "n": 1,
    "i": 24,
    "s": "s2-1",
    "t": "CBDC、法偿与普惠",
    "q": "How are cryptocurrencies classified in terms of legal tender?",
    "o": [
      "They are only accepted with merchant consent.",
      "They require government approval to be used.",
      "They are automatically regulated by the government.",
      "All cryptocurrencies are legal tender."
    ],
    "a": 0,
    "zh": "从法偿地位（legal tender）来看，应如何界定加密货币？",
    "zo": [
      "只有商家同意才会接受它们",
      "使用它们需要获得政府批准",
      "它们自动受到政府监管",
      "所有加密货币都具有法偿地位"
    ],
    "why": "课上把商家自愿接受（merchant consent）与法定清偿地位分开。某商店同意收币，只能说明它愿意接受这笔付款。",
    "caution": "这里按课件比较模型判断，实际法偿地位和使用限制要看当地制度。",
    "notes": [
      "legal tender",
      "在课堂比较题里，先把商家愿意收、政府如何监管和法定清偿地位分开。",
      [
        "按本题模型，双方同意才用这种币结账。重点是自愿接受，不能由某家店收币推出所有人都得收。",
        "是否要申请某项许可是在问监管条件，题干问的是这种资产具有什么清偿地位。",
        "即便一种资产受到监管，也不能因此推出它可以依法清偿某笔债务。监管与法偿是两项判断。",
        "all 把所有加密货币都视为具有相同法偿地位，超出了题设。仅靠使用区块链并不能赋予法偿地位。"
      ],
      "两家奶茶店都同意收私人发行的稳定币，能否由此推断这种币由央行发行？",
      "不能。两家店愿意收只说明接受程度。发行人要查发行安排，法偿地位还需看题目给出的制度背景。"
    ],
    "path": [
      "m-legal",
      13
    ],
    "rank": [
      "P1",
      11,
      "比较三类货币的法偿地位与商家接受意愿。"
    ]
  },
  {
    "id": "1-25",
    "n": 1,
    "i": 25,
    "s": "s2-1",
    "t": "CBDC、法偿与普惠",
    "q": "What does financial inclusion refer to in the context of CBDCs?",
    "o": [
      "Eliminating the use of cash completely.",
      "Providing financial services to individuals without bank accounts.",
      "Offering loans to wealthy individuals only.",
      "Keeping poor citizens anonymous when doing money transfer."
    ],
    "a": 1,
    "zh": "在央行数字货币的语境中，金融普惠指什么？",
    "zo": [
      "完全停止使用现金",
      "向没有银行账户的人提供金融服务",
      "只向富裕人士提供贷款",
      "让贫困居民在转账时保持匿名"
    ],
    "why": "financial inclusion 要看原本用不上服务的人能否获得服务。让没有银行账户的人也能使用基本金融服务，是其中一个典型例子。",
    "caution": "",
    "notes": [
      "financial inclusion",
      "把 inclusion 读成“原来被挡在门外的人，现在能不能进来”。",
      [
        "彻底取消现金是在讨论支付工具的取舍。没有数字设备的人反而可能更难付款。",
        "让没有银行账户的人也能取得基础服务，正是扩大覆盖面的例子。已有账户却难获服务的人也可能需要帮助。",
        "只给富裕客户贷款会把不少原本就难获服务的人继续排除在外，方向相反。",
        "转账是否匿名属于隐私设计。可以实名使用服务，也可以因为没有设备而根本用不上，两个问题不能混为一谈。"
      ],
      "某钱包一年多了 10 万名用户。单凭这个数字能证明普惠程度提高吗？",
      "不能。新增用户可能本来就能方便地使用银行服务。还要看其中有多少人过去得不到服务，现在能以承受得起的成本使用。"
    ],
    "path": [
      "m-bank",
      13
    ],
    "rank": [
      "P1",
      11,
      "举例说明哪些人难获基础服务，数字货币能改变哪一步。"
    ]
  },
  {
    "id": "1-26",
    "n": 1,
    "i": 26,
    "s": "s2-2",
    "t": "代币化与权属",
    "q": "Which of the following involves the use of virtual assets?",
    "o": [
      "Only traditional cash",
      "RWA tokenization.",
      "None of the above",
      "Only stablecoins",
      "None of the above"
    ],
    "a": 1,
    "zh": "以下哪一项涉及使用虚拟资产？",
    "zo": [
      "仅限传统现金",
      "现实世界资产（RWA）代币化",
      "以上皆非",
      "仅限稳定币",
      "以上皆非"
    ],
    "why": "RWA 代币化会用数字代币表示现实资产或权利，符合本题的广义用法。“Only stablecoins”把虚拟资产的范围限得过窄。",
    "caution": "原题 c、e 都写着 None of the above。这里沿用课程的广义表述，具体法规中的虚拟资产定义可能更窄。",
    "notes": [
      "involves the use of virtual assets",
      "按课程广义用法，找出需要用数字代币表示现实权利的过程，并留意选项里的 Only。",
      [
        "只用纸币和硬币付款，没有用到链上数字代币，缺少本题要找的虚拟资产。",
        "把房租收益权拆成可以在链上转移的代币，过程中就用到了虚拟资产。现实房屋仍在链下。",
        "前面的 RWA 代币化已经提供了一个成立的例子，所以不能说前面没有一项符合。",
        "稳定币本身可以是例子，但按整理稿把 Only 理解为“只有稳定币才算”就过窄了，房租收益代币也是反例。",
        "这一项与 C 的文字重复。无论放在第几位，只要 B 成立，“以上都不是”就不成立。"
      ],
      "若把某项改成“用私人稳定币支付一杯奶茶”，不再写 Only，这个例子涉及虚拟资产吗？",
      "按本题广义口径涉及。修改后的说法只举了一个例子，没有把其他代币排除在外，因此单选题也可能变成有多个成立的例子。"
    ],
    "path": [
      "t-rent",
      12
    ],
    "rank": [
      "P3",
      12,
      "用现实权利的链上表示检验选项中 only 的范围。"
    ]
  },
  {
    "id": "1-27",
    "n": 1,
    "i": 27,
    "s": "s1-1",
    "t": "稳定币的目的与市值",
    "q": "What are the key benefits of using stablecoins?",
    "o": [
      "Stability and ease of digital transactions.",
      "Reduced regulatory oversight.",
      "Limited usage in payments.",
      "Highly volatile pricing."
    ],
    "a": 0,
    "zh": "使用稳定币有哪些主要好处？",
    "zo": [
      "价值稳定，数字交易方便",
      "受到的监管更少",
      "在支付中的用途有限",
      "价格波动很大"
    ],
    "why": "把两点连起来记。价格相对稳定能方便标价，数字转账方便支付。高波动会让商家更难预估收款价值。",
    "caution": "",
    "notes": [
      "key benefits",
      "想象商家要收一笔标价 50 美元的跨境货款，他会在意价格是否好估、转账是否方便。",
      [
        "若币价贴近一美元，约 50 枚就能表示这笔货款。数字转账又让双方能在约定网络上交收，两项都是使用便利。",
        "币价稳定不会自动减少监管要求。发行和兑换是否受规管，要另看相应制度。",
        "能用来付款本身就是用途。商家接受范围有限属于使用障碍，题目问的是好处。",
        "价格大起大落会让相同数量的币明天能买到的货物变化很大，削弱它作为支付单位的可预测性。"
      ],
      "用一句英文写出一个潜在优点，再加一个限制。",
      "Stablecoins can speed up cross-border payments, but holders may face redemption delays. 前半句说转账可能更快，后半句说明换回现金仍可能要等。"
    ],
    "path": [
      "m-cross",
      11
    ],
    "rank": [
      "P1",
      4,
      "用英文概括两项使用优势，再补一项现实限制。"
    ]
  },
  {
    "id": "1-28",
    "n": 1,
    "i": 28,
    "s": "s2-2",
    "t": "代币化与权属",
    "q": "What is a major challenge in the implementation of Real World Asset (RWA) tokenization?",
    "o": [
      "The need for cash transactions.",
      "Increasing use of physical assets.",
      "Lack of technological options available.",
      "Confirming ownership of the underlying asset."
    ],
    "a": 3,
    "zh": "在实施现实世界资产（RWA）代币化时，有什么主要难题？",
    "zo": [
      "需要进行现金交易",
      "实物资产的使用量不断增加",
      "缺少可用的技术方案",
      "确认底层资产的所有权"
    ],
    "why": "ownership 指权属。链上能查出代币属于哪个地址，却无法单靠这个余额确认房产归谁、持币人能收到哪些收益。还要核对合同、登记和托管记录。",
    "caution": "",
    "notes": [
      "major challenge",
      "想象自己已买到一枚“房产代币”，想证明自己真的有权收租，还要补哪份证据？",
      [
        "付款可以通过约定的数字渠道完成，使用纸币并非把资产变成代币的必经步骤。",
        "采用更多实物资产只描述数量变化，没有解释为什么链上记录会和现实权属对不上。",
        "可以用已有代币合约发放和转移份额。即使代码完全正常，也不会自行查清登记在谁名下。",
        "需要查发行人是否有权处分该资产、持有人能主张什么。钱包里的持币数量不能代替产权登记与合同。"
      ],
      "某公司用同一间仓库的货物向两批人各发行 100% 的提货权。只查其中一份代币合约能发现重复承诺吗？",
      "未必。单份合约可能刚好显示 100%。还要核对仓单、托管清册和全部已分配的提货权，确认同一批货有没有被重复用作支持。"
    ],
    "path": [
      "m-title",
      17
    ],
    "rank": [
      "P2",
      20,
      "列出核实底层资产、发行人权利与持有人权益所需的证据。"
    ]
  },
  {
    "id": "1-29",
    "n": 1,
    "i": 29,
    "s": "s2-1",
    "t": "CBDC、法偿与普惠",
    "q": "How do virtual banks in Hong Kong contribute to financial inclusion?",
    "o": [
      "By promoting tech-driven financial solutions.",
      "By offering higher fees for services.",
      "By eliminating all cash transactions.",
      "By exclusively serving wealthy clients."
    ],
    "a": 0,
    "zh": "香港的虚拟银行怎样促进金融普惠？",
    "zo": [
      "推广由技术驱动的金融解决方案",
      "收取更高的服务费",
      "取消所有现金交易",
      "只为富裕客户提供服务"
    ],
    "why": "技术驱动（tech-driven）让开户和付款可以远程完成，降低对实体网点的依赖。这可能让原先难获服务的个人与中小企业更容易使用银行服务。",
    "caution": "",
    "notes": [
      "How do virtual banks",
      "题目问怎样扩大服务覆盖，找一条从技术变化到用户真正受益的因果链。",
      [
        "远程开户和线上办理可以减少跑网点的成本，也可能使银行更愿意服务金额较小的客户。",
        "更高费用增加使用门槛。对转账金额很小的人，固定手续费占比尤其高。",
        "线上银行可以和现金支付并存。即使完全取消现金，也不能保证没有智能手机的人能使用数字服务。",
        "exclusively 意味着只做富裕客户的生意，会继续排除很多原本缺少金融服务的人。"
      ],
      "一家小店终于能远程开银行账户，这就说明它开始使用 CBDC 了吗？",
      "没有这个必然关系。虚拟银行改变的是服务渠道，账户中可以仍是商业银行存款。要判断是不是 CBDC，应看这笔钱是否构成央行的直接负债。"
    ],
    "path": [
      "m-bank",
      13
    ],
    "rank": [
      "P2",
      11,
      "解释虚拟银行怎样影响小额客户的服务成本和可及性。"
    ]
  },
  {
    "id": "1-30",
    "n": 1,
    "i": 30,
    "s": "s2-5",
    "t": "地区与监管",
    "q": "What regulates the issuance of fiat-referenced stablecoins in Hong Kong?",
    "o": [
      "The Hong Kong Monetary Authority (HKMA) only.",
      "Nothing, they are unregulated.",
      "International financial regulations only.",
      "The Stablecoins Ordinance as of 2025."
    ],
    "a": 3,
    "zh": "香港发行法币参照稳定币受什么规管？",
    "zo": [
      "仅由香港金融管理局（HKMA）监管",
      "没有监管规定，它们不受监管",
      "仅受国际金融法规监管",
      "2025 年的《稳定币条例》"
    ],
    "why": "按课件所列 2025 年制度，Stablecoins Ordinance 对应《稳定币条例》。题目问制度依据，HKMA 是负责监管的机构，带 only 的机构选项没有答到法规名称。",
    "caution": "先看业务是否为发行，再看是否属于题目所说的法币参照稳定币。",
    "notes": [
      "issuance of fiat-referenced stablecoins",
      "在题干里依次圈出香港、发行、参照法币，再找适用于这项业务的法规。",
      [
        "HKMA 是香港金融管理局的英文简称。它回答了“谁负责监管”，only 还遗漏了监管所依据的条例。",
        "题中已经有适用于这类发行活动的本地条例。把发行写成完全无人监管，与课堂材料冲突。",
        "即使发行人的业务跨境，也不能跳过题目指定的香港本地制度。international 后面的 only 把它排除了。",
        "题干问香港法币参照稳定币的发行。D 写出了课程指定的 2025 年条例名称，直接回答了法律依据是什么。"
      ],
      "题干改问 Which authority supervises issuers in Hong Kong? 该写条例名称还是机构名称？",
      "authority 在这里问主管机构，写 HKMA。若问 Which ordinance? 才写 Stablecoins Ordinance。"
    ],
    "path": [
      "m-law",
      0
    ],
    "rank": [
      "P2",
      11,
      "按地区和业务区分适用条例、监管机构和发牌对象。"
    ]
  },
  {
    "id": "1-31",
    "n": 1,
    "i": 31,
    "s": "s2-1",
    "t": "CBDC、法偿与普惠",
    "q": "Cryptocurrencies, stablecoins, and CBDCs are all considered legal tender.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "加密货币、稳定币和央行数字货币全部都被视为具有法偿地位。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "all 要求三类都满足条件。课件以 CBDC 说明央行数字法币，普通加密货币和私人稳定币能用于付款，并不自动取得法偿地位。",
    "caution": "法偿地位取决于适用的法律制度。此题按课堂分类比较。",
    "notes": [
      "all considered legal tender",
      "想象奶茶店愿意收一种代币，能不能仅凭这一家店的选择就推断它具有法偿地位？",
      [
        "选 True 就要证明三类资产全都具有法律赋予的清偿地位。一次自愿收款只能证明双方同意这种付款方式。",
        "课上的私人稳定币就是反例。即便它力求每枚等值 1 美元，币价目标也无法赋予它美元的法偿地位。"
      ],
      "用英文回答，私人稳定币和央行数字货币最先比较哪两点？",
      "Who issues it? Whose liability is it? 先看谁发行，再看持有人对谁享有请求权。CBDC 是央行负债，私人稳定币的兑付要查发行安排。"
    ],
    "path": [
      "m-legal",
      13
    ],
    "rank": [
      "P1",
      11,
      "把三类货币放进同一张比较表，逐行检查 all 是否成立。"
    ]
  },
  {
    "id": "1-32",
    "n": 1,
    "i": 32,
    "s": "s2-2",
    "t": "代币化与权属",
    "q": "RWA tokenization is designed to provide the government a channel to evaluate the value of the RWA.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "现实世界资产代币化的设计目的是为政府提供评估该资产价值的渠道。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "代币化主要让链下权利能以数字单位表示、拆分和转让。估值（valuation）需要另外取得价格和资产证据，不能把估值说成代币化的设计目的。",
    "caution": "",
    "notes": [
      "evaluate the value",
      "把一项租金收益权分成 100 份，得到的是份数还是每份的市场价格？",
      [
        "如果分成 100 份就能完成估价，出租率和实际租金便无关紧要了。现实中即使份数不动，空置也会改变预期收入。",
        "代币能记录你持有哪种权利、占几份。政府或其他人即使能看到份额，仍要取得独立信息才能估值。"
      ],
      "假设一份合约只分配充电桩的净收入。发出 1,000 枚等额代币，你有 50 枚。能确定什么？",
      "能确定你占约定净收入的 50 ÷ 1,000 = 5%。还要查经营记录和费用，才能算出你能分到多少钱。"
    ],
    "path": [
      "t-rent",
      12
    ],
    "rank": [
      "P3",
      12,
      "拆开数字化、转让和估值三件事，说明各自需要什么信息。"
    ]
  },
  {
    "id": "1-33",
    "n": 1,
    "i": 33,
    "s": "s2-1",
    "t": "CBDC、法偿与普惠",
    "q": "Central Bank Digital Currencies (CBDCs) can be created by private entities in any country.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "在任何国家，私人机构都可以创建央行数字货币（CBDC）。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "看谁发行、谁承担负债。CBDC 对应央行发行和央行负债，私人机构即便参与技术开发或分发，也不会因此成为 CBDC 的发行主体。",
    "caution": "",
    "notes": [
      "created by private entities",
      "把 created 拆成开发钱包、分发货币和作为发行人承担债务三件事，题目考最后一件。",
      [
        "技术公司可以写钱包程序，商业银行也可以提供服务。仅凭它们参与项目，不能推出它们能以自己名义发行央行货币。",
        "把 Central Bank 两个词读出来就有线索。按课堂定义，持有人拿到的是央行负债，私人主体独立发行的代币不满足这个条件。"
      ],
      "一家商业银行的同一个 App 里放了银行存款和 CBDC。用户对谁有请求权？",
      "存款对应商业银行的负债，CBDC 对应央行的负债。界面相同，负责履行义务的机构不同。"
    ],
    "path": [
      "t-tea",
      13
    ],
    "rank": [
      "P1",
      11,
      "分清货币发行人、钱包开发商和分发机构各自承担什么。"
    ]
  },
  {
    "id": "1-34",
    "n": 1,
    "i": 34,
    "s": "s2-2",
    "t": "代币化与权属",
    "q": "One of the purposes of asset tokenization is to convert virtual assets to physical assets to ease the process of token creation.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "资产代币化的目的之一是把虚拟资产转成实物资产，从而简化代币创建流程。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "方向写反了。房屋租金权等链下权益可以被表示成数字代币。交回代币领取实物或款项，则要看具体的兑换和赎回规则。",
    "caution": "",
    "notes": [
      "convert virtual assets to physical assets",
      "在草稿上画出箭头，先写已有的权利，再写用什么数字单位表示它。",
      [
        "把虚拟资产变成实物，描述的是一个从数字端走向实物端的过程。就算某种数字券允许提货，提货也发生在券已经存在之后。",
        "例如先有仓库里那批黄金和对应的提货权，再把约定权利表示为链上的若干份。题干把发币时的方向颠倒了。"
      ],
      "一枚仓单代币代表 1 克黄金的提货权。持有人交回代币提走黄金，英文应写 tokenization 还是 redemption？",
      "写 redemption，即按约定赎回。最初将提货权记成数字代币的环节才是 tokenization。"
    ],
    "path": [
      "t-rent",
      12
    ],
    "rank": [
      "P3",
      12,
      "按发生顺序区分代币创建与持有人行使权利。"
    ]
  },
  {
    "id": "1-35",
    "n": 1,
    "i": 35,
    "s": "s2-1",
    "t": "CBDC、法偿与普惠",
    "q": "Virtual banks can help resolve the issue of financial inclusion more effectively than traditional banks.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "与传统银行相比，虚拟银行可以更有效地帮助解决金融普惠问题。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "can 表示可能。线上办理能减少往返网点的成本，可能让更多偏远地区或小额客户获得服务。缺设备或通不过身份核验的人仍可能受限。",
    "caution": "",
    "notes": [
      "can help",
      "先把 financial inclusion 理解为让原来难以获得银行服务的人也有机会使用这些服务。",
      [
        "偏远地区的小店每次办业务都要停业半天。若手机能办同一件事，时间和交通成本就可能降下来。这足以支持 can。",
        "有人缺少网络或证件，说明数字服务仍有局限。题目没有声称所有人都能受益，举出一个未受益的人推不翻 can。"
      ],
      "若题目换成 Virtual banks always reach every unbanked person，判断会变吗？",
      "会变为 False。unbanked 指没有银行账户的人，缺少联网设备或无法通过身份核验的人就可能仍被排除。"
    ],
    "path": [
      "m-bank",
      13
    ],
    "rank": [
      "P2",
      11,
      "以一家小店为例，对比线上和线下服务的成本与门槛。"
    ]
  },
  {
    "id": "1-36",
    "n": 1,
    "i": 36,
    "s": "s0-2",
    "t": "DLT、哈希与分叉",
    "q": "A blockchain platform must come with a native cryptocurrency.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "一个区块链平台必须配有自己的原生加密货币。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "native cryptocurrency 指链自身的币。公链常用它奖励维护者，但联盟链也可由参与机构承担运作成本，因此 must 过强。",
    "caution": "",
    "notes": [
      "must come with",
      "想象三家银行一起维护一本共享账本，它们能否直接分摊运行电脑和核对记录的费用？",
      [
        "比特币网络确实有自己的币，但一个常见例子只说明可以这样设计。must 要求每一种区块链都离不开原生币。",
        "已知的参与机构可以按协议分摊成本，仍然逐块记录并核对数据。这就举出了不用原生币也能维护区块链的例子。"
      ],
      "联盟链上有代表货物的数字仓单，是否足以证明这条链发行了自己的原生加密货币？",
      "不足。仓单代表一项业务权利，原生币是网络在协议层定义的币。要分别查应用记录了什么和网络如何运作。"
    ],
    "path": [
      "m-dlt",
      0
    ],
    "rank": [
      "P3",
      23,
      "举例说明维护账本的成本由谁承担，是否需要原生币。"
    ]
  },
  {
    "id": "1-37",
    "n": 1,
    "i": 37,
    "s": "s2-2",
    "t": "代币化与权属",
    "q": "One of the advantages of RWA tokenization is the increase in the number of potential buyers.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "现实世界资产代币化的优势之一是增加潜在买家人数。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "potential buyers 指潜在买家。若把整套房的收租权拆成小份，买不起整套房的人也可能买一份。门槛降低不代表一定有成交或随时能卖出。",
    "caution": "",
    "notes": [
      "potential buyers",
      "把 potential 读成“有机会参与”，再判断拆成小份能改变哪一层门槛。",
      [
        "一份总价 10 万元的收益权若拆成 1,000 个等额单位，每份参考价 100 元。原来预算只有 500 元的人也可能参与。",
        "有资格购买的人增加之后，仍可能没人愿意出价。卖不出去能说明流动性有限，却不能否定潜在买家范围扩大这一好处。"
      ],
      "用一句英文说明拆分资产的好处，再补一句限制。",
      "Fractional ownership can lower the entry cost. It does not guarantee a buyer when I want to sell. 前句讲买入门槛，后句讲卖出时的流动性。"
    ],
    "path": [
      "t-rent",
      12
    ],
    "rank": [
      "P1",
      12,
      "用整套房与小份权益的价格比较说明参与门槛和流动性。"
    ]
  },
  {
    "id": "1-38",
    "n": 1,
    "i": 38,
    "s": "s2-3",
    "t": "碳市场与信用",
    "q": "The compliance market for carbon credits allows companies to trade excess credits if they emit less than their allocated limit.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "在碳信用合规市场中，企业若排放低于分配给它的限额，就能交易多余的碳信用。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "按课堂限额交易模型，企业有 100 单位配额却只排了 80 单位，剩余 20 单位就可能转让。抓住合规市场（compliance market）里的限额和剩余配额。",
    "caution": "题目把 credits 用得较宽。严格区分时，这里转让的通常叫排放配额（allowances），与减排项目产生的信用有别。",
    "notes": [
      "less than their allocated limit",
      "把 allocated limit 当成一张本期可用额度表，用分到的配额减去实际排放量。",
      [
        "在题设允许交易的制度里，分到 100、用了 80，企业先留出履约需要的 80，余下的 20 就可转给有缺口的企业。",
        "合规意味着企业要完成履约要求。只要规则允许，它仍可交易剩余部分。把“必须履约”理解成“一律不能转让”就选反了。"
      ],
      "甲、乙各有 120 单位配额，分别排放 95 和 135。甲转给乙恰好够用的数量后，甲还剩多少可用配额？",
      "甲原有余量 120 − 95 = 25，乙缺 135 − 120 = 15。转让 15 后，甲剩 10，乙恰好满足履约需要。"
    ],
    "path": [
      "t-carbon",
      0
    ],
    "rank": [
      "P3",
      12,
      "换一组排放和配额数字，算两家企业各自的余量或缺口。"
    ]
  },
  {
    "id": "1-39",
    "n": 1,
    "i": 39,
    "s": "s2-3",
    "t": "碳市场与信用",
    "q": "Voluntary carbon markets must be managed by the governments to control the token generation.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "自愿碳市场必须由政府管理，以控制代币的生成。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "voluntary 指自愿参与。项目可以依据核证标准和登记规则运作，不能推出政府必须直接管理每次代币生成。",
    "caution": "",
    "notes": [
      "must be managed by the governments",
      "先分清谁自愿购买碳信用，再问谁核证项目、登记信用以及谁监管市场。",
      [
        "合规市场里政府设定排放上限的例子，无法证明自愿市场每次生成代币都必须由政府直接控制。两种市场的参与动机不同。",
        "按课上案例，独立标准和登记机构也能参与核证、登记与注销。自愿市场仍需要规则，但题干的政府直接管理并非必需条件。"
      ],
      "一份减排信用映射到链上后，为什么要在原登记系统里锁定或标记它？",
      "避免链下再卖一次、链上又申领一次。映射时要限制原记录的再使用，用于抵销后还要核对注销状态。"
    ],
    "path": [
      "t-carbon",
      0
    ],
    "rank": [
      "P3",
      12,
      "区分自愿市场中的核证、登记、发币和监管职责。"
    ]
  },
  {
    "id": "1-40",
    "n": 1,
    "i": 40,
    "s": "s2-5",
    "t": "地区与监管",
    "q": "In mainland China, cryptocurrency trading is banned, but the issuance of stablecoins pegged to the RMB is allowed without restrictions.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "在中国内地，加密货币交易被禁止，但可以不受任何限制地发行锚定人民币的稳定币。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "先拆开 but 前后两句。按课件的地区对比，锚定人民币并不会自动免除发行限制，后半句 without restrictions 已足以否定整句话。",
    "caution": "按题目中的内地场景作答，勿把香港制度直接套用过来。",
    "notes": [
      "allowed without restrictions",
      "先遮住 but 前半句，单独读“只要锚定人民币就能不受限制地发行”，看这个推论有没有依据。",
      [
        "锚定人民币只告诉你代币想跟哪个单位保持同价。它没有回答谁能发、在哪里发、能否获准发行，无法支撑 without restrictions。",
        "题目把交易和发行两个判断绑在一起。按课件，后半句声称在内地可以无限制发行已经不成立，因此整句应判错。"
      ],
      "如把规则题从 mainland China 改成 Hong Kong，能只改地名、沿用原结论吗？",
      "不能。先锁定地区和日期，再分别核对发行、交易或代币化是哪项活动。香港发行题要回到课堂讲过的适用条例和发牌安排。"
    ],
    "path": [
      "m-law",
      0
    ],
    "rank": [
      "P2",
      11,
      "分开审查同一地区的币种交易与稳定币发行业务。"
    ]
  },
  {
    "id": "1-41",
    "n": 1,
    "i": 41,
    "s": "s2-5",
    "t": "地区与监管",
    "q": "ICO is allowed in mainland China.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "中国内地允许进行 ICO。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "ICO 指首次代币发行，课上讨论的是通过发行代币募集资金。对照本课内地监管材料，这类募资被列在禁止项中。",
    "caution": "按课件所列地区和业务判断，不能从本题推出所有地区或所有代币业务的处理方式。",
    "notes": [
      "ICO is allowed",
      "把 ICO 展开成 Initial Coin Offering，先识别这道题问的是哪一种募资活动。",
      [
        "有人用区块链记账或做技术实验，只能说明技术有这些用途。由此推到可以公开发售代币筹资，中间缺少对业务的判断。",
        "题目指定的是中国内地。按本课所列比较材料，ICO 属于被禁止的代币发行融资活动，所以不能选 allowed。"
      ],
      "甲在练习链上发无价值的测试币，乙向公众发售项目代币筹集资金。哪一个更符合课上 ICO 的情境？",
      "乙。判断的关键是面向公众发售代币以募集资金。甲只在实验环境验证程序，不能仅凭出现发币动作就归到同一题型。"
    ],
    "path": [
      "m-law",
      0
    ],
    "rank": [
      "P2",
      11,
      "用募资目的区分 ICO、技术实验与其他代币活动。"
    ]
  },
  {
    "id": "1-42",
    "n": 1,
    "i": 42,
    "s": "s0-2",
    "t": "DLT、哈希与分叉",
    "q": "Blockchain is the only technology for DLT (distributed ledger technology).",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "区块链是实现分布式账本技术（DLT）的唯一技术。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "DLT 是分布式账本技术的总称。区块链采用一块接一块、用哈希连接的结构，分布式账本还可以采用其他结构，因此 only 不成立。",
    "caution": "",
    "notes": [
      "only technology",
      "先区分“账本由多方维护”和“账本内部用什么结构组织记录”。",
      [
        "选 True 就要把所有分布式账本都限定成首尾相连的区块。多方共享和同步数据这一要求本身没有规定记录必须排成区块链。",
        "区块链是分布式账本的一种实现。把 DLT 画成一个大圈，区块链画在里面，外圈还允许其他记账结构。"
      ],
      "一家机构说很多参与方共同维护账本。仅凭这句话能断定每页都引用前一页的哈希吗？",
      "不能。还要查记录怎样打包、前后如何引用。题目目前只交代了谁在维护记录。"
    ],
    "path": [
      "m-dlt",
      0
    ],
    "rank": [
      "P3",
      23,
      "画出分布式账本与不同记录结构的集合关系。"
    ]
  },
  {
    "id": "1-43",
    "n": 1,
    "i": 43,
    "s": "s5-1",
    "t": "签名与保密",
    "q": "Knowing one's public key, it is absolutely impossible to deduce the corresponding private key.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "知道一个人的公钥，就绝对不可能推出对应的私钥。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "absolutely impossible 表示绝对不可能。课上强调的是 computationally infeasible，即在可用时间和算力下难以做到。这两个说法的强度不同。",
    "caution": "",
    "notes": [
      "absolutely impossible",
      "遇到 impossible 先判断它是说数学上没有可能，还是现实中的计算代价太高。",
      [
        "选 True 就声称哪怕有无限多时间和资源也绝无可能。这比课堂给出的安全假设更强，不能从“现实里算不动”推出。",
        "课件的意思是计算代价使这件事在现实条件下不可行。私钥才需要保密，其他人可以拿公开的公钥核对签名。"
      ],
      "把 absolutely impossible 换成 computationally infeasible，在课上假设的安全密钥体系中怎么判？",
      "改判 True。computationally infeasible 说的是用实际可得的时间和计算资源很难完成，保留了题目需要的条件。"
    ],
    "path": [
      "m-keys",
      5
    ],
    "rank": [
      "P3",
      23,
      "比较数学上不可能与现实计算代价过高的含义。"
    ]
  },
  {
    "id": "1-44",
    "n": 1,
    "i": 44,
    "s": "s0-2",
    "t": "DLT、哈希与分叉",
    "q": "It is not possible to have two documents having the same hash value.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "两份文档不可能有相同的哈希值。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "哈希输出长度固定，可选文档却多得多。不同文档产生相同输出叫碰撞（collision），数学上会存在。抗碰撞强调很难找到这样的两份文档。",
    "caution": "",
    "notes": [
      "same hash value",
      "假设一种玩具哈希只输出 0 到 9 的一个数字，相当于只有 10 个抽屉。",
      [
        "只要有 11 份不同文档，就至少有两份要落进同一抽屉。输出格子再多，只要数量固定，也不能保证容纳任意多的输入而永不重复。",
        "两份不同文档得到相同指纹在数学上可以发生。安全哈希的实用价值在于刻意找出这样的一对非常困难。"
      ],
      "某个玩具哈希只输出 3 个二进制位。至少放入多少份不同文档，才能保证出现碰撞？",
      "3 位一共有 2 × 2 × 2 = 8 种结果。8 份仍可能各占一个，放入第 9 份就必定有两个结果相同。"
    ],
    "path": [
      "m-hashprob",
      0
    ],
    "rank": [
      "P3",
      23,
      "用有限个抽屉放文件的例子解释哈希碰撞。"
    ]
  },
  {
    "id": "1-45",
    "n": 1,
    "i": 45,
    "s": "s0-2",
    "t": "DLT、哈希与分叉",
    "q": "To identify a document D such that the hash value starts with 1 zero is computationally infeasible.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "寻找一份文档 D，使其哈希值以一个 0 开头，在计算上不可行。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "只要求一个前导零，符合条件的结果并不稀少。随着要求连续出现的零增多，尝试难度才会迅速上升。",
    "caution": "题目没说进制。假设哈希均匀，首个二进制位为零的概率是 1/2，首个十六进制数字为零则是 1/16，两种都可行。",
    "notes": [
      "starts with 1 zero",
      "找出“首位是零”的结果和事先指定整个哈希值，是难度相差很大的两道题。",
      [
        "若第一位只可能是 0 或 1，且概率均匀，首位是 0 的结果就占一半。只限定这一位，用“计算上不可行”形容太强。",
        "若按十六进制看，第一位也只有 16 种可能，平均约试 16 次就有一次符合。这里的 1 个零远没有要求许多连续零那样苛刻。"
      ],
      "假设哈希各二进制位独立且均匀。要求连续 3 个前导零，平均要尝试几次？",
      "每次命中概率为 1/2 × 1/2 × 1/2 = 1/8，平均约 8 次。平均次数不是承诺第 8 次必定成功。"
    ],
    "path": [
      "m-hashprob",
      18
    ],
    "rank": [
      "P3",
      23,
      "说明进制假设，再算前导零个数与平均尝试次数的关系。"
    ]
  },
  {
    "id": "1-46",
    "n": 1,
    "i": 46,
    "s": "s0-2",
    "t": "DLT、哈希与分叉",
    "q": "It is possible that at the same time, there exists multiple versions of blockchains in the bitcoin network that are all correct.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "比特币网络中，同一时刻可能存在多个都正确的区块链版本。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "两名矿工可能几乎同时产出有效区块，不同节点先看到不同版本，形成暂时分叉（fork）。后来节点会在有效候选链中选择累计工作量最大的链。",
    "caution": "这里的 correct 按当时各自符合规则理解，不能推出多条链会永久并列。",
    "notes": [
      "at the same time",
      "先在纸上画一个共同区块 X，再从 X 向右分出 A 和 B 两个分支。",
      [
        "只要 A 和 B 都引用 X 且各自通过校验，不同节点先看到不同的新块就能短暂接受不同版本。此时每条分支单独看都符合规则。",
        "最后大家可能认可同一段历史，并不要求所有节点每时每刻都看到同一份账。把最终收敛提前到刚出块的瞬间就会选错。"
      ],
      "在共同的 X 后，A 分支新增的累计工作量为 25，B 分支为 31，两边都有效。看到了两边的节点选哪条？",
      "选 B。比较的是有效候选链的累计工作量。共同部分完全一样，直接比较分叉后的新增量即可，31 大于 25。"
    ],
    "path": [
      "m-fork",
      18
    ],
    "rank": [
      "P2",
      15,
      "画出两个节点先看到不同区块时各自认可的账本。"
    ]
  },
  {
    "id": "1-47",
    "n": 1,
    "i": 47,
    "s": "s1-6",
    "t": "UST、LUNA 与 Anchor",
    "q": "The Anchor protocol in Terra is to attract users to hold more USTs.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "Terra 中的 Anchor 协议旨在吸引用户持有更多 UST。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "课上用接近 20% 的存款年化收益解释为什么用户愿意持有 UST。记住三个名称的分工，Anchor 吸引存款，UST 是稳定币，LUNA 承接兑换压力。",
    "caution": "",
    "notes": [
      "attract users to hold",
      "这道题只问 Anchor 提供了什么持有动机，可以暂时把“后来有没有成功保住价格”放在一边。",
      [
        "想获得 Anchor 上的 UST 存款收益，用户需要先持有并存入 UST。收益预期因此会增加用户取得和持有 UST 的意愿。",
        "后来收益难以维持或用户集中提款，说明这套激励有风险。它不能推翻平台当初用存款收益吸引持有者的作用。"
      ],
      "若一次兑换按 100 美元发放 LUNA，报价从每枚 10 美元降至 2 美元，同额兑换要新发多少枚？",
      "原先 100 ÷ 10 = 10 枚，后来 100 ÷ 2 = 50 枚。需发数量变成 5 倍。这里承接兑换压力的是 LUNA，目标价 1 美元的才是 UST。"
    ],
    "path": [
      "t-spiral",
      11
    ],
    "rank": [
      "P2",
      10,
      "区分存款激励、持币需求和赎回压力之间的关系。"
    ]
  },
  {
    "id": "1-48",
    "n": 1,
    "i": 48,
    "s": "s2-5",
    "t": "地区与监管",
    "q": "As at April 10, 2026, Hong Kong government has granted three stablecoin issuer licences.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "截至 2026 年 4 月 10 日，香港政府已发出三张稳定币发行人牌照。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "按整理材料所引当日公告，两家分别是 Anchorpoint Financial 和汇丰。题干写 three，与该时点的两张牌照不符。",
    "caution": "as at 锁定 2026 年 4 月 10 日。别把其他日期或其他类型的牌照数量放进来。",
    "notes": [
      "As at April 10, 2026",
      "把 as at 翻成“截至这个时点”，再把 stablecoin issuer licences 翻成要数的对象。",
      [
        "three 要有第三个同类持牌人才能成立。参与试验、提交申请或持有其他业务牌照的机构，都不能因此算作题中的第三家。",
        "按复习材料引用的 4 月 10 日记录，这个类别只列出两家获牌机构。题中数量与给定日期的记录对不上。"
      ],
      "假设将题目日期改到一年以后，能根据这道题直接判断届时仍是两张吗？",
      "不能。原材料只能支持指定日期的结论，换时点要重新核对该日同一牌照类别的记录。"
    ],
    "path": [
      "m-law",
      0
    ],
    "rank": [
      "P3",
      11,
      "先核对统计日期和牌照类别，再查课件中的获牌记录。"
    ]
  },
  {
    "id": "1-49",
    "n": 1,
    "i": 49,
    "s": "s3-5",
    "t": "比特币与以太坊",
    "q": "In the bitcoin network, we do not have the concept of an \"account\".",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "比特币网络没有“账户”这个概念。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "比特币账本追踪一笔笔未花费交易输出（UTXO）。钱包把自己可花的输出加起来显示余额，以太坊才按账户模型记账。",
    "caution": "本题讨论底层记账方式。钱包或交易平台界面仍可能显示“账户”。",
    "notes": [
      "concept of an \"account\"",
      "这里的 account 指底层账本有没有为每个账户直接存一个余额数字。",
      [
        "按比特币的记账方式，花钱要指向以前收到而尚未花掉的输出。钱包看似只有一行余额，背后可能对应许多张不同面额的票。",
        "看到钱包能显示 10，不能证明底层存了一条余额为 10 的账户记录。钱包也可能只是把能花的 3 和 7 加起来了。"
      ],
      "钱包有两张未花输出 3 和 7。只用 7 那张支付 5，忽略费用。你手里还剩哪两张？",
      "原来的 3 没动，原来的 7 已经花完，新生成一张 7 − 5 = 2 的找零输出。剩余可花金额是 3 + 2 = 5。"
    ],
    "path": [
      "t-utxo",
      0
    ],
    "rank": [
      "P2",
      13,
      "把钱包显示的金额还原成底层账本实际保存的记录。"
    ]
  },
  {
    "id": "1-50",
    "n": 1,
    "i": 50,
    "s": "s3-5",
    "t": "比特币与以太坊",
    "q": "The use of gas in Ethereum also applied to the bitcoin network.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "以太坊使用的 Gas 机制也适用于比特币网络。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "以太坊用 Gas 衡量执行工作量。比特币也有交易费，但费用等于输入总额减输出总额，不采用这套 Gas 计量机制。",
    "caution": "",
    "notes": [
      "use of gas",
      "看到手续费先看题干给的是输入与输出，还是实际用量与每单位执行价格。",
      [
        "两条链都可能收取费用，不代表它们共用同一个计量单位。比特币交易也有成本，这一点不足以证明它采用以太坊的 Gas。",
        "比特币题里把所有输入相加，再减去商家和找零等全部输出，差额就是交易费。以太坊这类题才需要用 Gas 用量乘实际单价。"
      ],
      "比特币交易输入为 6 和 4，支付 8，找零 1.97。若忘记把找零算入输出，会把实际费用高估多少？",
      "实际费用为 10 − 8 − 1.97 = 0.03。漏掉找零会算成 2，恰好多算了 1.97。金额单位与题设一致。"
    ],
    "path": [
      "m-fee",
      4
    ],
    "rank": [
      "P3",
      12,
      "对照两条链的计费方式，分别写出所需数据和单位。",
      "这题只比较费用。另做「Gas 手续费分拆」才练到计算提示。"
    ]
  },
  {
    "id": "1-51",
    "n": 1,
    "i": 51,
    "s": "s0-2",
    "t": "DLT、哈希与分叉",
    "q": "Which of the following statement(s) is(are) true about how the original design of the bitcoin network makes use of the cryptographic primitives.\n\n- I. The chained hash values among the transactions are to achieve the immutability of a blockchain.\n- II. The public-private key concept has been used in the system to guarantee all transactions are unlinkable.\n- III. The hash function is used to construct a puzzle to slow down the speed of adding new blocks to the blockchain system to a reasonable value.",
    "o": [
      "I and II only.",
      "All of the above",
      "I and III only",
      "None of the above",
      "II and III only"
    ],
    "a": 2,
    "zh": "关于比特币网络的原始设计如何使用密码学基本工具，下列哪些说法为真？\nI. 交易之间串联的哈希值旨在实现区块链的不可篡改性。\nII. 系统使用公私钥机制来保证所有交易彼此不可关联。\nIII. 哈希函数用于构造一道难题，使添加新区块的速度降到合理水平。",
    "zo": [
      "仅 I 和 II",
      "I、II、III 全部",
      "仅 I 和 III",
      "I、II、III 均不符合",
      "仅 II 和 III"
    ],
    "why": "I 按课件意图判对，旧记录一改会影响后续的哈希校验。II 错，密钥对用于签名和验证，无法保证交易不可关联。III 对，工作量证明用哈希难题控制出块节奏。",
    "caution": "I 的措辞不够严谨。区块内的交易通过 Merkle 树汇总，真正逐块链接的是区块头。若严格按“交易之间串联”理解，就只剩 III 正确，而选项没有这一组合。",
    "notes": [
      "cryptographic primitives",
      "先给三个用途分别配对。校验历史看哈希，确认授权看签名，控制出块难度看工作量证明。",
      [
        "把 II 算进去了。即使一笔交易的签名完全有效，也仍能从重复地址看出关联。此组合还漏掉了描述哈希难题的 III。",
        "三句全对就必须接受 II 的 guarantee。公开账本上的资金流仍能提供关联线索，公私钥并不保证所有交易无法关联。",
        "按课程意图把 I 理解成历史记录的哈希校验，再加上 III 的工作量证明难题。两者分工不同，II 的隐私保证不成立。",
        "即使对 I 的措辞有疑问，III 也成立。不断尝试满足难度要求的哈希结果需要时间，可以调节平均出块节奏。",
        "保留 III 是合理的，但 II 把签名的作用扩大成了隐藏交易关系。按材料所采用的读法，这里还漏选了 I。"
      ],
      "改动旧区块中的一笔交易，为什么可能连下一块的检查也过不了？",
      "旧交易改变会影响交易汇总值，即 Merkle 根，进而影响区块头哈希。下一块仍引用旧哈希，前后就对不上。直接逐块相连的是区块头。"
    ],
    "path": [
      "t-hash",
      18
    ],
    "rank": [
      "P3",
      23,
      "逐句核查哈希、签名和工作量证明各自能保证什么。"
    ]
  },
  {
    "id": "1-52",
    "n": 1,
    "i": 52,
    "s": "s3-1",
    "t": "合约与账户",
    "q": "Which of the following statement(s) is(are) correct?\n\n- I. The WhatsApp system is a decentralized system.\n- II. We require a Turing-complete programming language in order to code a smart contract in Ethereum.\n- III. To implement a central bank digital currency (CBDC), we need to use the blockchain technology.",
    "o": [
      "All of the above",
      "II and III only",
      "I and III only",
      "I and II only",
      "None of the above"
    ],
    "a": 4,
    "zh": "以下哪些陈述正确？\nI. WhatsApp 是一个去中心化系统。\nII. 要在以太坊上编写智能合约，我们必须使用图灵完备的编程语言。\nIII. 要实现央行数字货币（CBDC），必须使用区块链技术。",
    "zo": [
      "I、II、III 全部",
      "仅 II 和 III",
      "仅 I 和 III",
      "仅 I 和 II",
      "I、II、III 均不符合"
    ],
    "why": "I 错，服务器多台仍可能由同一主体控制。II 按整理材料的读法判错，执行环境能表达复杂计算，不等于写每份合约都必须用图灵完备语言。III 错，央行数字货币的定义没有限定必须采用区块链。",
    "caution": "II 存在口径分歧。按“必须使用”理解，材料建议三句都不成立。若按课堂对以太坊语言能力的概括把 II 判对，选项中缺少“仅 II”。此题适合复习概念，建议核对授课解释。",
    "notes": [
      "require a Turing-complete programming language",
      "把三句分别改写成“谁控制服务”“是否非用这种语言不可”“数字货币是否必须用这种账本”。",
      [
        "选全部需要 I 也为真。用户分散在世界各地、服务器有很多台，均不能证明服务的关键决策权分散在多个独立主体手里。",
        "III 把 CBDC 的定义绑定到区块链，漏掉了央行集中记账的可能。II 还把平台能支持的一种能力写成强制要求。",
        "I 混淆了设备分散和控制权分散。III 混淆了货币由谁发行和采用哪种数据库，两个推论都缺少依据。",
        "即使课堂上强调以太坊可以运行复杂程序，也推不出每份合约必须使用能表达通用计算的语言，而且 I 仍不成立。",
        "按测验笔记对 require 的严格读法，I、II、III 分别在控制权、语言必要性、账本必要性上出了问题。若对 II 的理解不同，要保留这一歧义。"
      ],
      "把 II 改成 Ethereum supports smart contracts written in Solidity. 这句话可以成立吗？",
      "可以。supports 表示支持这种写法，只需举出可运行的例子。原来的 require 要求排除所有其他写法，证明负担重得多。"
    ],
    "path": [
      "m-eoa",
      2
    ],
    "rank": [
      "P3",
      26,
      "逐句辨认控制权、编程语言能力和账本选择中的必要条件。"
    ]
  },
  {
    "id": "1-53",
    "n": 1,
    "i": 53,
    "s": "s4-3",
    "t": "匿名与不可关联",
    "q": "Which of the following statement(s) is(are) incorrect?\n\n- I. The design of bitcoin can achieve both sender and receiver anonymity.\n- II. Ethereum can guarantee the unlinkability of any two transactions.\n- III. It is not possible to identify a transaction in bitcoin that was from a mixer or not.",
    "o": [
      "II and III only",
      "All of the above",
      "I and III only",
      "I and II only"
    ],
    "a": 1,
    "zh": "以下哪些陈述不正确？\nI. 比特币的设计可以同时实现发送方和接收方的匿名性。\nII. 以太坊可以保证任意两笔交易都不可关联。\nIII. 无法识别一笔比特币交易是否来自混币器。",
    "zo": [
      "仅 II 和 III",
      "I、II、III 全部",
      "仅 I 和 III",
      "仅 I 和 II"
    ],
    "why": "先判 II、III。II 的 guarantee 太强，复用同一地址的两笔交易可以关联。III 把识别混币痕迹说成绝无可能，也不成立。I 用的是 can achieve，是否也算错误取决于 anonymity 的定义。",
    "caution": "按强匿名定义，I、II、III 都错，整理稿据此计 B。若匿名只指假名可以暂时隐去身份，I 可以成立，应选 A（仅 II、III 错）。两种解释均有依据，未取得官方答案。",
    "notes": [
      "incorrect",
      "这是反向组合题，先把每个错误陈述的编号圈起来，最后再找包含所有圈号的选项。",
      [
        "若把 can achieve 理解为使用假名有可能暂时隐去双方身份，I 可以成立。此时只圈 II 和 III，A 有依据。",
        "若按强匿名来读，地址可能被关联回真人，I 也不成立。模拟按这个读法将三句都圈出，沿用整理稿 B。",
        "漏圈 II。即使旁人不知道某地址属于谁，也可以看见同一以太坊地址发起了两笔转账，这就能反驳 guarantee。",
        "漏圈 III。观察者可能看出某笔交易具有协作混币的结构特征，却仍不清楚具体哪笔输入对应哪笔输出。"
      ],
      "旁人看出两笔款来自同一个地址，却不知道地址主人的姓名。这里已经证明哪一种隐私保护没有实现？",
      "两笔交易已经可以关联，所以不可关联性（unlinkability）没有实现。观察者能否识别背后的真人，仍是另一个关于匿名性的问题。"
    ],
    "path": [
      "m-privacy",
      20
    ],
    "rank": [
      "P2",
      14,
      "先说明匿名的定义，再分别判断可关联性与混币痕迹。",
      "匿名的定义有分歧，另见整理稿第 26 页。"
    ]
  },
  {
    "id": "1-54",
    "n": 1,
    "i": 54,
    "s": "s3-5",
    "t": "比特币与以太坊",
    "q": "Which of the following statement(s) is(are) correct?\n\n- I. The reward for bitcoin has been reduced to half recently because of the increase in the bitcoin price.\n- II. The original design of the bitcoin network allows access control so that different users can only access transactions that they are allowed.\n- III. Solidity can be used to write smart contracts in a bitcoin network.",
    "o": [
      "None of the above",
      "I and III only",
      "All of the above",
      "I and II only",
      "II and III only"
    ],
    "a": 0,
    "zh": "以下哪些陈述正确？\nI. 比特币奖励最近减半是由币价上涨引起的。\nII. 比特币网络的原始设计允许访问控制，使不同用户只能查看获准访问的交易。\nIII. 可以用 Solidity 在比特币网络中编写智能合约。",
    "zo": [
      "I、II、III 均不符合",
      "仅 I 和 III",
      "I、II、III 全部",
      "仅 I 和 II",
      "仅 II 和 III"
    ],
    "why": "I 错，区块补贴按协议规定的区块高度减半，币价不触发减半。II 错，比特币原生账本公开可查。III 错，比特币主链原生使用 Script，不能直接执行以太坊的 Solidity 合约。",
    "caution": "",
    "notes": [
      "because of the increase",
      "尤其留意 I 的 because of，两个现象同时出现，不能直接推断其中一个触发另一个。",
      [
        "三句各有一个错误。I 把价格当成减半开关，II 把花钱的权限误当成读账的权限，III 把以太坊常用语言直接搬到了比特币主链。",
        "I 的因果关系不对，协议按区块高度安排补贴减半。III 还假设比特币主链能原生运行 Solidity 合约。",
        "三句全对意味着普通用户连查看他人的交易都必须先取得许可。公开比特币账本不符合 II 的描述。",
        "即使排除了 III，I 和 II 仍然有错。币价上涨不会提前触发减半，不能花别人的币也不妨碍查看交易记录。",
        "II、III 分别用错了访问模型和运行环境。公开可读的比特币主链使用自己的 Script 脚本规则。"
      ],
      "按课上每 210,000 块减半、平均每块 10 分钟估算，一次减半间隔约多久？矿工的交易费也一起减半吗？",
      "210,000 × 10 ÷ 60 ÷ 24 ÷ 365 ≈ 4 年。规则减半的是每块新发行的补贴，矿工收取的交易费不按同一规则减半。"
    ],
    "path": [
      "m-halving",
      0
    ],
    "rank": [
      "P2",
      14,
      "按减半触发条件、查看权限和脚本环境分三步判断。"
    ]
  },
  {
    "id": "1-55",
    "n": 1,
    "i": 55,
    "s": "s0-2",
    "t": "DLT、哈希与分叉",
    "q": "In a bitcoin network, which of the following statement(s) is(are) correct?\n\n- I. The block height of a block X is defined as the number of blocks in the bitcoin network that appear after X.\n- II. The set of transactions that can be used to construct a block is the same for all miners.\n- III. In the most updated version of the bitcoin network, using OP_RETURN is the only way for a user to store text data not related to the transactions of bitcoins.",
    "o": [
      "II and III only",
      "None of the above",
      "All of the above",
      "I and III only",
      "I and II only"
    ],
    "a": 1,
    "zh": "在比特币网络中，以下哪些陈述正确？\nI. 区块 X 的高度定义为比特币网络中出现在 X 之后的区块数。\nII. 所有矿工可以用来构建区块的交易集合都相同。\nIII. 在最新版比特币网络中，使用 OP_RETURN 是用户存储与比特币交易无关的文本数据的唯一方式。",
    "zo": [
      "仅 II 和 III",
      "I、II、III 均不符合",
      "I、II、III 全部",
      "仅 I 和 III",
      "仅 I 和 II"
    ],
    "why": "I 错，高度从创世块的 0 开始往后数，看的是 X 的位置。II 错，交易传播有先后，矿工各自的待处理交易池可能不同。III 错，OP_RETURN 并非材料中提到的唯一数据载体，见证数据也是一个例子。",
    "caution": "",
    "notes": [
      "block height",
      "先画一条短链并标出 0、1、2，想想再加一个新区块，会不会改变原来各块的高度。",
      [
        "II 假设待打包交易能瞬间同步，III 假设只有一种数据载体。交易到达矿工有先后，测验笔记还列出了见证数据这一种载体。",
        "I 将块的位置和后续块数颠倒。II 把各矿工的候选交易池当成同一份。III 又多用了 only，因此没有一句满足题意。",
        "只要检验 I 就能排除“全对”。创世块高度为 0，后面哪怕加了很多块，它的高度也始终为 0。",
        "I 说的是后来又接了多少块，那个数字会变。III 则忽略了见证数据也能承载额外信息，不能选“仅这两句正确”。",
        "即便两名矿工认可同一条旧链，也可能刚好只有一人收到了某笔新交易，II 已被反例推翻。I 的计数方向也错了。"
      ],
      "创世块 G 后依次接 A、B、C，再接 D。B 的高度是多少？B 后面有几块？",
      "G 从 0 算起，A 为 1，B 为 2。B 后面有 C、D 两块。如果再加 E，后续块数改为 3，B 的高度仍为 2。"
    ],
    "path": [
      "m-fork",
      18
    ],
    "rank": [
      "P3",
      23,
      "分开核对区块位置、候选交易来源和数据载体。"
    ]
  },
  {
    "id": "1-56",
    "n": 1,
    "i": 56,
    "s": "s5-1",
    "t": "签名与保密",
    "q": "User A wants to send a document D to user B over the Internet, using a public-private key system, to ensure the confidentiality of D. A should first create a cryptographic hash value H(D) of D, then sign H(D) using A's private key. Send D, H(D), and the signature of H(D) to B.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "用户 A 想用公私钥系统经互联网向用户 B 发送文档 D，以保证 D 的机密性。A 应先计算 D 的密码学哈希值 H(D)，再用 A 的私钥对 H(D) 签名。随后把 D、H(D) 及 H(D) 的签名发给 B。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "confidentiality 问旁人能否读到文档。A 的签名可以帮助 B 验证来源和完整性，但原文 D 仍随消息明文发送。要保密还需对内容加密。",
    "caution": "",
    "notes": [
      "confidentiality",
      "检查寄出的包裹里有没有可直接打开阅读的原文 D，先别被哈希和签名两个词带走。",
      [
        "在原文旁边附上签名，就像给一张明信片签名盖章。收件人方便核对，沿途能看到明信片的人也照样读得到内容。",
        "题目要求保密，原文却直接发送。即便签名完全正确，任何能读到明文的人依然知道 D 的内容。"
      ],
      "把目标改成让 B 核对文件是否被改过，B 拿到原文、摘要和签名后，应自己做哪两件事？",
      "用可信的 A 的公钥验证签名，再对收到的原文重新计算哈希，核对是否与签名所对应的摘要一致。只比较随信附带的数字不够。"
    ],
    "path": [
      "m-sign",
      20
    ],
    "rank": [
      "P3",
      23,
      "列出收件包里的内容，逐项检查保密性和完整性。"
    ]
  },
  {
    "id": "1-57",
    "n": 1,
    "i": 57,
    "s": "s0-1",
    "t": "区块链与双花",
    "q": "Double spending is a possible risk of using e-cash.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "使用电子现金可能存在双重支付的风险。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "double spending 指同一份钱被花两次。电子数据可以复制，系统因此需要核对它是否已经花过。比如同一条有效链上，同一笔 UTXO 只能被花一次。",
    "caution": "",
    "notes": [
      "possible risk",
      "先辨认风险和防范措施。系统设计了拦截办法，恰好说明设计时要考虑这种风险。",
      [
        "电子票的同一份数据可以同时交给两家店。如果两边都只核对票面真假，却不知道它是否已经用过，就可能重复接受。",
        "数字签名能帮助核对付款授权。一位持有者仍可能对两张互相冲突的付款单都签名，单凭两份签名不能消除重复花费风险。"
      ],
      "同一张未花输出被两笔不同交易引用，两笔都带有效签名。第一笔已在同一条有效链上花掉它，第二笔还能通过吗？",
      "不能。验证第二笔时还要查输入当前是否未花。签名回答“是否授权”，未花记录回答“现在还有没有这笔钱”。"
    ],
    "path": [
      "t-pay",
      0
    ],
    "rank": [
      "P3",
      23,
      "追踪同一份输入被两笔指令引用时需要哪些核对。"
    ]
  },
  {
    "id": "1-58",
    "n": 1,
    "i": 58,
    "s": "s3-5",
    "t": "比特币与以太坊",
    "q": "Which of the following statement(s) is(are) correct?\n\n- I. Bitcoin does not allow the same address to be used multiple times by users.\n- II. Ethereum is based on UTXO (unspent transaction output model).\n- III. Smart contract was introduced to the bitcoin network in version 3.0.",
    "o": [
      "I and III only",
      "II and III only",
      "None of the above",
      "I and II only",
      "All of the above"
    ],
    "a": 2,
    "zh": "以下哪些陈述正确？\nI. 比特币不允许用户多次使用同一地址。\nII. 以太坊基于 UTXO（未花费交易输出）模型。\nIII. 智能合约是在 3.0 版本中引入比特币网络的。",
    "zo": [
      "仅 I 和 III",
      "仅 II 和 III",
      "I、II、III 均不符合",
      "仅 I 和 II",
      "I、II、III 全部"
    ],
    "why": "I 错，钱包为隐私而减少复用，不等于协议禁止重复用地址。II 错，比特币用 UTXO，以太坊用账户模型。III 错，比特币早期就有能力受限的 Script，题目所说的“3.0 引入”不符合课件。",
    "caution": "",
    "notes": [
      "same address",
      "分别问三个小问题。协议允不允许重复用地址，以太坊怎么记账，比特币什么时候已有脚本能力？",
      [
        "I 把保护隐私的建议当成协议禁令。III 又把早期已有的条件脚本归给题目所说的 3.0，两句都不能成立。",
        "II 把两条链的账本模型互换了。III 也缺乏课件依据，比特币早期的 Script 已能表达有限的花费条件。",
        "地址可复用、以太坊按账户记账、比特币早期已有受限脚本。依次对照，三句都需要改写。",
        "I 和 II 各有一个反例。比特币地址能多次收款，以太坊可直接查询指定账户的原生币余额。两句都不应计入。",
        "只要把 II 的 UTXO 对应回比特币，就可以排除“全部正确”。也别把以太坊的通用合约和比特币的受限脚本混为一谈。"
      ],
      "比特币同一地址收到两笔分别为 2 和 5 的付款，均未花。底层会自动把它们合并成一个 7 的账户余额吗？",
      "不会。两笔各自有独立的未花输出，钱包可相加显示 7。外人还能从重复的地址看见两笔付款间的联系。"
    ],
    "path": [
      "t-utxo",
      0
    ],
    "rank": [
      "P3",
      13,
      "逐项比较地址复用、两条链的记账模型与脚本能力。"
    ]
  },
  {
    "id": "1-59",
    "n": 1,
    "i": 59,
    "s": "s2-3",
    "t": "碳市场与信用",
    "q": "Which of the following is one of the reasons to motivate carbon credit trading?",
    "o": [
      "To enhance the usage of Stablecoins",
      "To create a new opportunity for investment.",
      "To encourage companies to solve the global warming problem"
    ],
    "a": 2,
    "zh": "下列哪一项是推动碳信用交易的原因之一？",
    "zo": [
      "增加稳定币的使用",
      "创造一个新的投资机会",
      "鼓励企业参与解决全球变暖问题"
    ],
    "why": "当经过核证的减排成果能换来收入时，企业就多了一个出资减排的理由。例如工厂更换节能设备，如果符合核证条件，卖出相应碳信用取得的收入可以抵消一部分改造成本。",
    "caution": "新题稿注明原截图仅显示 a 至 c，按可见的三项和题稿答案作答。买卖发生不等于额外减排已经得到证明。",
    "notes": [
      "motivate carbon credit trading",
      "区分推动碳交易的环境目标、交易方式与参与者可能得到的收益。",
      [
        "即使买方用银行存款付款，碳信用交易仍能进行。选择哪种付款工具与为什么鼓励减排是两件事。",
        "参与者可能把交易看成投资机会，但仅说能赚钱，没有解释为什么要把交易对象定为经过核证的减排成果。",
        "让减排成果有交易价值，能改变企业对减排成本和回报的判断，从而鼓励它们参与应对全球变暖。"
      ],
      "一个项目实际多减少 10 吨排放，符合条件并核发 10 单位碳信用，每单位卖 50 元，改造花了 800 元。忽略其他费用，收入抵掉多少成本？",
      "收入为 10 × 50 = 500 元，净支出从 800 元降到 300 元。项目仍有成本，但减排变得更有吸引力。"
    ],
    "path": [
      "m-carboncost",
      0
    ],
    "rank": [
      "P3",
      12,
      "用一个企业的成本变化说明碳交易的激励作用。",
      "整理稿第 12 页把碳市场列作配套练习，还可联练登记和注销。"
    ],
    "added": true
  },
  {
    "id": "2-1",
    "n": 2,
    "i": 1,
    "s": "s3-1",
    "t": "合约与账户",
    "q": "What is the primary purpose of a smart contract?",
    "o": [
      "To regulate traditional financial systems",
      "To create new cryptocurrencies",
      "To serve as a digital wallet for cryptocurrencies",
      "To execute code automatically when specified conditions are met"
    ],
    "a": 3,
    "zh": "智能合约的首要用途是什么？",
    "zo": [
      "监管传统金融系统",
      "创建新的加密货币",
      "充当加密货币的数字钱包",
      "在满足指定条件时自动执行代码"
    ],
    "why": "智能合约（smart contract）把约定写成程序。比如收到付款后，程序检查金额，满足条件就按约定分账。发币只是其中一种应用。",
    "caution": "“自动”指被调用后按规则执行。即使到了约定日期，通常也要有交易触发。",
    "notes": [
      "primary purpose",
      "先找所有智能合约共有的本领，再把发币、管钱这些具体用途放回例子里。",
      [
        "金融监管涉及机构制定和执行规则。一个按时发放游戏积分的合约也能工作，根本不涉及传统金融监管。",
        "发币合约可以创建代币，但拍卖合约只需按规则选出中标人。只写发币就把范围缩小了。",
        "合约可以做成钱包，也可以只负责登记投票。保管资产不是每份合约都要做的事。",
        "规则写成程序，调用时按条件运行。比如投票合约先检查是否投过，没投过就记一票，投过就拒绝。"
      ],
      "拍卖时间到了，合约就一定会自己醒来给赢家转账吗？",
      "不会。到点让时间条件成立，还要有人或自动化服务发交易调用结算函数，程序才会执行。"
    ],
    "path": [
      "m-auto",
      2
    ],
    "rank": [
      "P3",
      12,
      "用售货机的例子区分触发动作和程序规则。"
    ]
  },
  {
    "id": "2-2",
    "n": 2,
    "i": 2,
    "s": "s3-1",
    "t": "合约与账户",
    "q": "What distinguishes externally-owned accounts (EOA) from contract accounts in Ethereum?",
    "o": [
      "We can take out contract accounts from the chain if you are the owner, but not EOA accounts",
      "Contract accounts have no transaction fees",
      "EOAs can initiate transactions; contract accounts cannot",
      "Contract accounts are managed by a non-user"
    ],
    "a": 2,
    "zh": "在以太坊中，外部账户（EOA）和合约账户的区别是什么？",
    "zo": [
      "如果你是所有者，就能从链上移除合约账户，但不能移除 EOA",
      "合约账户没有交易手续费",
      "EOA 可以主动发起交易，合约账户不能",
      "合约账户由用户以外的主体管理"
    ],
    "why": "先看谁能发起交易（initiate transactions）。按课上的账户模型，Alice 用私钥签名发交易，金库合约收到调用后执行代码，还能继续调用其他合约。",
    "caution": "",
    "notes": [
      "externally-owned accounts (EOA)",
      "区分寄出第一封信的人，和收到信后按规定转发的人。",
      [
        "部署者可以在代码中拥有管理权限，但拥有管理权限并不等于可以随意删除链上的账户和历史。",
        "执行合约会占用计算资源。费用通常由发起交易的一方承担，不能说合约调用免费。",
        "按课堂模型，外部账户能签名发起最外层交易。合约收到调用后可以再调用别的合约，内层调用仍属于同一笔交易。",
        "代码决定合约收到指令后怎么做，还能规定只有某个用户可管理它。管理员是不是人，无法划分这两类账户。"
      ],
      "Alice 调用 Vault，Vault 又请求代币合约扣款。谁发起最外层交易？代币合约眼中的直接调用者又是谁？",
      "最外层由 Alice 发起。代币合约收到的是 Vault 发来的调用，所以这一层的 msg.sender 是 Vault。"
    ],
    "path": [
      "m-eoa",
      2
    ],
    "rank": [
      "P3",
      12,
      "画出一次存款的最外层交易和内层调用。"
    ]
  },
  {
    "id": "2-3",
    "n": 2,
    "i": 3,
    "s": "s5-4",
    "t": "Solidity 语言",
    "q": "Which programming language is primarily used for writing smart contracts in Ethereum?",
    "o": [
      "Solidity",
      "Python",
      "C++",
      "JavaScript"
    ],
    "a": 0,
    "zh": "在以太坊中，编写智能合约主要使用哪种编程语言？",
    "zo": [
      "Solidity",
      "Python",
      "C++",
      "JavaScript"
    ],
    "why": "实验里的 Vault.sol、MockUSDC.sol 都用 Solidity 写。primarily used 表示“主要使用”，其他语言也能编译成以太坊虚拟机可执行的代码。",
    "caution": "",
    "notes": [
      "primarily used",
      "想一下实验里哪份文件写着存款规则，哪份文件只是在合约外帮你运行工具。",
      [
        "在本课的 .sol 文件里能读到 contract、address 和 function。它们是这份 Solidity 合约代码里的声明。",
        "Python 常用于脚本和链外数据处理。用它读取金库余额，不代表金库的执行规则也用 Python 写成。",
        "C++ 可以用来实现区块链节点。节点负责运行程序，本题问的是开发者用什么语言写以太坊合约。",
        "网页可用 JavaScript 连接钱包、发送请求。真正决定这笔请求能否成功的链上合约，在本实验中用 Solidity 编写。"
      ],
      "网页用 JavaScript 写了一个存款按钮。只凭这个按钮，能否断定链上存款规则也用 JavaScript 编写？",
      "不能。界面负责发请求，合约负责检查请求。要看规则，可以去读实验里的 Vault.sol。"
    ],
    "path": [
      "t-storage",
      2
    ],
    "rank": [
      "P3",
      17,
      "区分写合约、写网页和运行实验脚本的语言。"
    ]
  },
  {
    "id": "2-4",
    "n": 2,
    "i": 4,
    "s": "s3-2",
    "t": "Gas 与基础费",
    "q": "What mechanism does Ethereum use to prevent excessive resource use by smart contracts?",
    "o": [
      "Transaction limits based on account balance",
      "Blockchain fragmentation",
      "Centralized monitoring by validators",
      "Gas mechanism"
    ],
    "a": 3,
    "zh": "以太坊用什么机制防止智能合约过度消耗资源？",
    "zo": [
      "依据账户余额设定的交易限制",
      "区块链碎片化",
      "验证者进行集中式监控",
      "Gas 机制"
    ],
    "why": "Gas 给每一步计算计量，Gas limit 给一次交易设用量上限。再复杂的程序也要在预算内执行，耗尽预算就会停止。",
    "caution": "",
    "notes": [
      "prevent excessive resource use",
      "把程序执行看成坐计程车，一边走一边计量，还要有一个本次行程的上限。",
      [
        "余额关系到是否付得起费用，但账户再有钱，每笔交易也要遵守执行用量上限。",
        "把数据或工作分散处理，回答的是任务怎么分配。题目想知道单次执行凭什么会停下来。",
        "节点按共同规则计量，不需要由某个中心管理员盯着程序，觉得它运行太久就叫停。",
        "执行计算、写入数据等操作会消耗 Gas。剩余额度不够下一步时就无法继续，这是直接的限制。"
      ],
      "某次合约调用需要 50,000 Gas，最外层交易只给 40,000，账户里却有足够多 ETH。能否靠余额让它自动继续？",
      "不能。单笔的用量上限已经设定。最外层耗尽 Gas 会执行失败，状态变更回滚，耗掉的 Gas 仍计费。"
    ],
    "path": [
      "m-limit",
      4
    ],
    "rank": [
      "P2",
      13,
      "解释一笔调用为何不能一直占用节点资源。"
    ]
  },
  {
    "id": "2-5",
    "n": 2,
    "i": 5,
    "s": "s3-1",
    "t": "合约与账户",
    "q": "Which of the following is NOT a type of transaction you can perform on the Ethereum blockchain?",
    "o": [
      "Upgrading a consensus algorithm",
      "Transfer of Ether",
      "Contract deployment",
      "Execution of a contract"
    ],
    "a": 0,
    "zh": "以下哪一项不属于用户能在以太坊区块链上执行的交易类型？",
    "zo": [
      "升级共识算法",
      "转移以太币（Ether）",
      "部署合约",
      "执行合约"
    ],
    "why": "先圈 NOT。普通用户可以转 ETH（transfer）、部署合约（deploy）和调用合约（execute）。升级共识算法要修改网络协议，钱包里发一笔交易无法完成。",
    "caution": "",
    "notes": [
      "NOT a type of transaction",
      "把 NOT 读成“找出普通用户签一笔交易做不了的事”。",
      [
        "网络共识决定节点共同接受什么区块。升级这套规则涉及协议实现和参与者采纳，超出普通交易能改变的范围，所以本题选它。",
        "从个人地址向同学转 ETH 就是一种转账交易，属于题目要排除的正常操作。",
        "创建合约的交易把合约部署到链上，成功后可以得到新合约地址。这是可执行的交易类型。",
        "向已有金库合约发送带有 deposit 调用数据的交易，会触发其代码执行，也属于普通交易。"
      ],
      "先创建一份金库合约，第二天再向它存款。这两步分别是什么交易？",
      "第一步是部署合约（deployment），第二步是调用已有合约（execution）。第二步使用第一步得到的合约地址。"
    ],
    "path": [
      "m-eoa",
      2
    ],
    "rank": [
      "P3",
      12,
      "按普通用户签一笔交易能做什么来分类。"
    ]
  },
  {
    "id": "2-6",
    "n": 2,
    "i": 6,
    "s": "s3-4",
    "t": "EIP 与 ERC",
    "q": "What is an EIP (Ethereum Improvement Proposal)?",
    "o": [
      "A proposal for new features and standards in the Ethereum ecosystem",
      "An application for transferring cryptocurrencies",
      "A type of transaction fee",
      "A security measure for protecting smart contracts"
    ],
    "a": 0,
    "zh": "什么是 EIP（Ethereum Improvement Proposal）？",
    "zo": [
      "向以太坊生态提出新功能和新标准的提案",
      "用于转移加密货币的应用程序",
      "一种交易费用",
      "保护智能合约的安全措施"
    ],
    "why": "Improvement Proposal 就是改进提案。EIP 用文档提出以太坊的新功能、技术规范或标准。比如 EIP-1559 讨论的是手续费机制。",
    "caution": "",
    "notes": [
      "Improvement Proposal",
      "先区分提出一套新规则的文件，和那套规则后来改变的对象。",
      [
        "EIP 是供人讨论、审阅与实现的改进文档。它可以描述新功能，也可以提出大家共用的技术标准。",
        "转币应用是用户实际操作的软件。软件可能遵循某份 EIP，但提案本身没有发送资产的功能。",
        "EIP-1559 会让人联想到费用。1559 是文档编号，文档讨论费用如何确定，用户不会支付一项叫 EIP 的费用。",
        "有些提案讨论安全问题，另一些讨论接口和流程。单凭出现 EIP，无法推断它是一种保护合约的措施。"
      ],
      "Anyone can propose an EIP. Can an editor alone activate it? 请说明编辑查什么、谁来落实。",
      "No. Editors check format and process. 按课程口径，任何人可依规范提案。编辑核对格式和流程，参与者讨论修改。协议变更还需客户端实现和网络采纳。"
    ],
    "path": [
      "m-eip",
      10
    ],
    "rank": [
      "P3",
      13,
      "分清谁可提案、编辑查什么、谁落实变更。",
      "这题练提案定义。课堂另有具体提示，谁能当编辑、编辑能决定什么？"
    ]
  },
  {
    "id": "2-7",
    "n": 2,
    "i": 7,
    "s": "s3-2",
    "t": "Gas 与基础费",
    "q": "How does the Ethereum network determine the base fee for gas?",
    "o": [
      "Predefined in a time zone",
      "Set by independent validators",
      "Based on user demand for transactions",
      "Adjustments based on previous block gas usage"
    ],
    "a": 3,
    "zh": "以太坊网络如何确定每单位 Gas 的基础费（base fee）？",
    "zo": [
      "按时区预先设定",
      "由各验证者独立设定",
      "根据用户的交易需求确定",
      "根据前一个区块的 Gas 使用量调整"
    ],
    "why": "协议把上一个区块实际用掉的 Gas 和目标用量比较。超出目标，下一区块的基础费上调，低于目标则下调。用户需求会影响区块拥挤程度，但题目要选协议直接参考的数值。",
    "caution": "",
    "notes": [
      "determine the base fee",
      "不要停在“大家都在用，所以更贵”。继续问协议能直接读到哪一个已经记录好的数字。",
      [
        "网络参与者横跨时区。当地几点不决定基础费，换一个时区看同一区块，基础费仍相同。",
        "验证者按协议检查区块，不能各自为同一个区块随意标一个基础费。",
        "需求大可能让区块更满，所以这项很像答案。但未被收录的交易请求数量并非基础费公式的直接输入。",
        "协议比较上一块的 Gas 实际用量与目标。恰好达到目标，下一块的基础费保持不变。注意目标用量与最大容量不同。"
      ],
      "转账用 21,000 Gas，基础费每单位 10 gwei，小费从 2 提到 3，上限足够。多付多少 ETH？是谁收到？",
      "每单位多 1 gwei，共多 21,000 gwei，即 0.000021 ETH，归区块提议者。基础费销毁额仍为 0.000210 ETH，总手续费变成 0.000273 ETH。"
    ],
    "path": [
      "m-basefee",
      4
    ],
    "rank": [
      "P2",
      12,
      "区分本题的基础费调整和完整的交易费计算。",
      "费用分拆属于 P1。这题只问基础费如何变化。"
    ]
  },
  {
    "id": "2-8",
    "n": 2,
    "i": 8,
    "s": "s3-3",
    "t": "资源定价",
    "q": "What attack is associated with the EXTCODESIZE operation?",
    "o": [
      "Under-priced DoS attack",
      "Phishing attack",
      "Infinite loop attack",
      "Replay attack"
    ],
    "a": 0,
    "zh": "EXTCODESIZE 操作与哪类攻击有关？",
    "zo": [
      "因定价过低而引发的拒绝服务（DoS）攻击",
      "网络钓鱼攻击",
      "无限循环攻击",
      "重放攻击"
    ],
    "why": "课件用 EXTCODESIZE 说明 under-priced DoS，即资源定价过低引起的拒绝服务风险。考点是收费与实际资源成本不匹配，和死循环、钓鱼或重放要分开。",
    "caution": "",
    "notes": [
      "EXTCODESIZE",
      "这条指令查询某个地址的代码长度。读历史案例时，抓住节点实际做的工作和账面收费之间的差距。",
      [
        "课件举例，这种查询曾被低估了工作量。节点实际负担可能超过 Gas 数字看起来代表的负担，正常服务因此受到影响。",
        "钓鱼靠冒充可信对象诱导用户泄露信息或误操作。本题讨论节点执行一项工作收多少 Gas，没有诱骗用户这一环。",
        "无限循环突出程序不断重复、没有正常退出。这里即使操作能够结束，其资源成本也可能被低估。",
        "重放关注已被授权的信息是否又被接受一次。代码长度查询如何计价，与旧授权是否重复生效无关。"
      ],
      "一句话解释为什么设了 Gas 上限，仍要为不同操作合理定价。",
      "上限管账面用量，单项价格决定它能否反映实际负担。若耗时的工作只记很少 Gas，账面预算就会低估节点的真实工作。"
    ],
    "path": [
      "m-price",
      0
    ],
    "rank": [
      "P2",
      13,
      "解释课上查询代码长度的案例中，收费和实际负担为何不匹配。"
    ]
  },
  {
    "id": "2-9",
    "n": 2,
    "i": 9,
    "s": "s3-4",
    "t": "EIP 与 ERC",
    "q": "Which Ethereum token standard is commonly used for fungible assets?",
    "o": [
      "ERC-721",
      "ERC-20",
      "EIP-1559",
      "ERC-1155"
    ],
    "a": 1,
    "zh": "对于同质化资产（fungible assets），以太坊通常使用哪种代币标准？",
    "zo": [
      "ERC-721",
      "ERC-20",
      "EIP-1559",
      "ERC-1155"
    ],
    "why": "同质化指同一类代币中等量可以互换。sUSD 只用记 Alice 有几枚，通常用 ERC-20。需要区分每枚独立编号的 NFT 则常用 ERC-721。",
    "caution": "ERC-1155 也能表示同质化资产。这里按 commonly used 选择课件的典型标准。",
    "notes": [
      "fungible assets",
      "两张同额、同发行方的普通兑换券可以互换。两张写着不同座号的票则需要分别识别。",
      [
        "ERC-721 按独立的 token ID 区分每一枚资产。要分清拿到的是哪张编号票时，它才是典型选择。",
        "同一种代币只需要按地址累计数量。比如两笔各 5 枚 sUSD 进账后，余额增加 10，无须记这 10 枚各自的编号。",
        "EIP-1559 讨论交易费用及基础费如何处理，无法用它来规定代币的余额和转账接口。",
        "ERC-1155 可以在一个合约内管理多种编号，也能表示同质化资产。题目问课堂上单一同质化资产最常用的标准，因此优先选 ERC-20。"
      ],
      "ERC-20 里，Alice 有 50 枚，先授权金库 20 枚，再被代扣 8 枚。此时 balanceOf 和 allowance 分别是多少？",
      "余额 50 − 8 = 42，有限额度 20 − 8 = 12。approve 先登记额度，成功执行 transferFrom 才扣余额并消耗额度。"
    ],
    "path": [
      "m-token",
      2
    ],
    "rank": [
      "P2",
      13,
      "比较只记数量和逐件记编号的代币接口。"
    ]
  },
  {
    "id": "2-10",
    "n": 2,
    "i": 10,
    "s": "s4-3",
    "t": "匿名与不可关联",
    "q": "What technique can enhance privacy for cryptocurrency transactions?",
    "o": [
      "Mixing",
      "Tokenization",
      "Smart contracts",
      "Minimization"
    ],
    "a": 0,
    "zh": "哪种技术能够增强加密货币交易的隐私？",
    "zo": [
      "混币",
      "代币化",
      "智能合约",
      "最小化"
    ],
    "why": "Mixing 指混币。把多人的付款合在一起，旁观者就更难把每个输入与对应输出配对。enhance 只表示提高隐私，不能推出完全匿名。",
    "caution": "",
    "notes": [
      "enhance privacy",
      "先认准题目要改善什么。旁人能看见账本，却不容易判断谁给谁付了款，这也是一种隐私改善。",
      [
        "混币着重降低输入和输出之间的可关联性。即使交易仍能被看见，配对关系也可能更难判断。",
        "代币化把某种权利表示成链上的单位。把租金权拆成许多份，交易记录仍可能公开。",
        "智能合约能自动执行规则，也能用于隐私方案，但普通合约的操作和状态可能公开，合约本身不保证隐私。",
        "数据最小化是一般隐私原则。这里没有说明要减少什么，课程直接讨论交易关系保护的具体技术是 Mixing。"
      ],
      "不知道地址主人的实名，但能认出两笔交易都用了同一地址。还缺哪种隐私？",
      "缺少不可关联性（unlinkability）。身份能否确认、两笔操作能否连起来、内容是否可见，是三个不同的问题。"
    ],
    "path": [
      "m-privacy",
      20
    ],
    "rank": [
      "P2",
      14,
      "用两笔等额付款说明关联交易需要哪些线索。"
    ]
  },
  {
    "id": "2-11",
    "n": 2,
    "i": 11,
    "s": "s6-1",
    "t": "测试网和水龙头",
    "q": "What is the primary purpose of a testnet in blockchain development?",
    "o": [
      "To allow developers to test dApps without using real assets",
      "To create a new cryptocurrency",
      "To use real assets in testing dApps",
      "To eliminate the need for smart contracts"
    ],
    "a": 0,
    "zh": "区块链开发中，测试网（testnet）的主要用途是什么？",
    "zo": [
      "让开发者无须动用真实资产就可以测试去中心化应用（dApps）",
      "创建新的加密货币",
      "使用真实资产测试去中心化应用（dApps）",
      "消除对智能合约的需求"
    ],
    "why": "测试网让开发者用测试币试跑去中心化应用（dApp）和合约，出错也不动用主网真实资金。课程用 Sepolia 做公共测试。",
    "caution": "",
    "notes": [
      "primary purpose of a testnet",
      "如果准备试一份有可能写错的金库，想先知道存款能不能成功，应该让失败发生在哪里？",
      [
        "在测试网上运行合约、用测试币支付费用，可以检查流程和错误，同时让主网上的资产保持原样。",
        "可以在测试网上试发代币，但开发投票、登记等不发币的应用也需要测试。发币只是众多测试内容之一。",
        "本来就是为了避开直接动用主网资产的风险，要求先投入真实资产会抵消这项好处。",
        "去中心化应用经常依靠智能合约执行规则，测试网恰好是检验这些合约的一种环境。"
      ],
      "在 Sepolia 查到 100 枚测试代币，切到主网后能直接花掉这 100 枚吗？",
      "不能。两个网络各有自己的账本。用同一套钱包地址查询，也不会把这个网络里的余额搬到另一个网络。"
    ],
    "path": [
      "m-env",
      3
    ],
    "rank": [
      "P3",
      17,
      "说清实验在哪条链上运行、用哪种资产付费。"
    ]
  },
  {
    "id": "2-12",
    "n": 2,
    "i": 12,
    "s": "s4-1",
    "t": "共识机制辨析",
    "q": "Which consensus algorithm is characterized by allowing only a set of pre-approved validators to create new blocks?",
    "o": [
      "Proof of Work",
      "Delegated Proof of Stake",
      "Proof of Stake",
      "Proof of Authority"
    ],
    "a": 3,
    "zh": "哪种共识算法的特征是只允许一组预先获得批准的验证者创建新区块？",
    "zo": [
      "工作量证明（PoW）",
      "委托权益证明（DPoS）",
      "权益证明（PoS）",
      "权威证明（PoA）"
    ],
    "why": "看到 pre-approved validators，先想谁批准了出块资格。权威证明 PoA 依赖事先认可的身份和声誉，委托权益证明 DPoS 则强调持币人投票选代表。",
    "caution": "",
    "notes": [
      "pre-approved validators",
      "四个选项都可能产生新区块。关键区别在于，参与者凭什么取得出块资格。",
      [
        "PoW 用计算完成难题，别人可以核验结果。矿工能否找到合格结果取决于计算竞争，题干没有提到这条线索。",
        "DPoS 也可能只有少数人出块，很容易混淆。它强调持币人投票委托代表，题干给的却是事先审核身份。",
        "PoS 主要依据质押权益选择参与者。仅凭持有或锁定资产，并不等于身份已得到特定机构认可。",
        "PoA 先确认哪些身份获准验证，再由获准者参加出块。可以想成先有一张合格签字人的名单。"
      ],
      "两个网络都只有十位代表。一个由持币人选举，一个由联盟提前审核身份。应该如何区分？",
      "按本课分类，前者是 DPoS，线索为选举和委托。后者是 PoA，线索为获准身份。代表人数本身不能给出答案。"
    ],
    "path": [
      "m-pow",
      18
    ],
    "rank": [
      "P2",
      16,
      "比较验证者的准入资格与实际出块方式。"
    ]
  },
  {
    "id": "2-13",
    "n": 2,
    "i": 13,
    "s": "s4-1",
    "t": "共识机制辨析",
    "q": "What does Proof of Stake primarily rely on to determine who can create the next block?",
    "o": [
      "The amount of computational power",
      "The number of dApps a user has developed",
      "A random lottery between all users",
      "The total number of coins held and their age"
    ],
    "a": 3,
    "zh": "权益证明（PoS）主要依据什么决定谁可以创建下一个区块？",
    "zo": [
      "拥有的算力大小",
      "用户开发的去中心化应用（dApps）数量",
      "在所有用户之间随机抽签",
      "持有的代币总量及其币龄"
    ],
    "why": "这份测验把持币数量和持有时间（coin age，币龄）一起看。带着这个模型读题，就能排除算力竞赛和所有用户等概率抽签。",
    "caution": "这里采用早期币龄模型。以太坊 PoS 看有效质押与协议随机选择，不能把币龄规则套到所有 PoS 上。",
    "notes": [
      "Proof of Stake",
      "这道题沿用课上的早期币龄模型。先想想“持有多少”和“放了多久”分别对应哪个数。",
      [
        "算力衡量单位时间能做多少计算，是 PoW 竞争区块的关键资源。题目在问权益。",
        "开发应用是编程活动。写过十个应用的人，可能一枚币都没质押，因此应用数量无法表示他拥有多少权益。",
        "有随机选择环节不代表所有用户同等机会。早期模型还要看持币量和币龄，不能把这些条件都省掉。",
        "按题库模型，把每批代币数量乘持有天数，得到币龄权重的基础。数量相同也可能因持有时间不同而有差别。"
      ],
      "10 枚放 10 天，另有 20 枚放 5 天。问原始币天和“满 30 天才计”的有效币天。",
      "原始值是 10 × 10 + 20 × 5 = 200 币天。加上门槛后，两批分别看都未满 30 天，有效值为 0。"
    ],
    "path": [
      "t-age",
      18
    ],
    "rank": [
      "P2",
      16,
      "比较两类共识选择出块者时看重的条件。"
    ]
  },
  {
    "id": "2-14",
    "n": 2,
    "i": 14,
    "s": "s4-1",
    "t": "共识机制辨析",
    "q": "What is a potential drawback of Proof of Stake compared to Proof of Work?",
    "o": [
      "Higher risk of 51% attacks",
      "Higher electricity consumption",
      "Less incentive to trade the cryptocurrency",
      "More centralization of nodes"
    ],
    "a": 2,
    "zh": "与工作量证明（PoW）相比，权益证明（PoS）可能有什么缺点？",
    "zo": [
      "遭受 51% 攻击的风险更高",
      "耗电量更高",
      "交易这种加密货币的动力较弱",
      "节点更加集中"
    ],
    "why": "沿用上一题的币龄模型，持币越久越有利，转出后可能失去积累的优势。因此有人更愿意持币，交易意愿（incentive to trade）降低。",
    "caution": "题目只问“可能”，其他设计也可能存在集中化风险。整理稿选 c，理由依赖第 13 题的币龄假设。",
    "notes": [
      "potential drawback",
      "沿用上题模型。假如今天把币转出去会失去累积的持有时间，你还愿不愿意频繁转手？",
      [
        "判断多数控制风险要了解权益分布和协议规则。题目没有给出 PoS 比 PoW 风险更高的比较依据。",
        "PoS 通常减少反复计算寻找合格哈希的需要，所以把耗电方向写成更高，和课堂比较相反。",
        "在币龄带来优势的模型中，转手可能让累积的优势消失。持有人因此更倾向把币留在原处，市场交易意愿可能下降。",
        "权益集中确实值得讨论，但权益如何分布、节点是否集中还要看实际设计。按这组测验的币龄前提，最直接的影响是持币意愿。"
      ],
      "如果某个协议只按有效质押数量计权，完全不看持有天数，还能原样套用“为了攒币龄而少交易”的理由吗？",
      "不能。删掉持有时间这个条件，攒币龄的激励就消失了。锁定期等其他条件可能影响交易，需要单独说明。"
    ],
    "path": [
      "t-age",
      18
    ],
    "rank": [
      "P2",
      15,
      "用币龄或分叉举例，说出权益证明可能带来的问题。"
    ]
  },
  {
    "id": "2-15",
    "n": 2,
    "i": 15,
    "s": "s4-1",
    "t": "共识机制辨析",
    "q": "Which consensus algorithm is designed to verify file storage space rather than computational power?",
    "o": [
      "Proof of Space",
      "Proof of Authority",
      "Proof of Stake",
      "Practical Byzantine Fault Tolerance"
    ],
    "a": 0,
    "zh": "哪种共识算法以核验文件存储空间为目标，而不以验证算力为目标？",
    "zo": [
      "空间证明（PoSpace）",
      "权威证明（PoA）",
      "权益证明（PoS）",
      "实用拜占庭容错（PBFT）"
    ],
    "why": "Space 在这里指存储空间。Proof of Space（PoSpace，空间证明）关注参与者提供了多少存储空间。Work 对应计算工作量，Stake 对应质押，Authority 对应获准身份。",
    "caution": "",
    "notes": [
      "file storage space",
      "挨个问这些机制让参与者证明什么。硬盘容量、身份、权益、投票是四条不同的线索。",
      [
        "Proof of Space 关注能否证明投入了存储空间。看到题目拿硬盘空间和算力对比，先找 Space。",
        "Authority 指获准验证的身份或声誉。获准名单不告诉你这个人用了多大硬盘。",
        "Stake 指参与者投入的权益。钱包里有更多代币，不能证明提供了更多磁盘容量。",
        "PBFT 讨论在部分节点出错或说谎时，其他副本如何达成一致。它强调消息和投票规则，未用硬盘容量分配资格。"
      ],
      "题干改成“证明某人投入了多少代币”或“证明投入了多少磁盘容量”，分别对应哪个英文词？",
      "代币权益对应 Stake，磁盘空间对应 Space。两者首字母相同，写全称最稳妥。"
    ],
    "path": [
      "m-pow",
      18
    ],
    "rank": [
      "P3",
      16,
      "区分各类证明要求参与者投入的资源。"
    ]
  },
  {
    "id": "2-16",
    "n": 2,
    "i": 16,
    "s": "s4-2",
    "t": "盲签名",
    "q": "In the context of blind signatures, what is a key benefit?",
    "o": [
      "Complete anonymity for transactions",
      "Protection of the content during signatures",
      "Guarantee of transaction validity",
      "Reduction of transaction costs"
    ],
    "a": 1,
    "zh": "盲签名（blind signatures）的一项主要好处是什么？",
    "zo": [
      "让交易完全匿名",
      "保护签名过程中的内容",
      "保证交易有效",
      "降低交易成本"
    ],
    "why": "签名者能确认你有领券资格，签发时却看不见券号，之后别人仍能验签。它保护的是签发时的消息内容，无法单独保证整笔交易匿名或有效。",
    "caution": "",
    "notes": [
      "blind signatures",
      "把领券人、签发人和验券人分开。盲签名要解决的是签发人盖章时能否看清券面内容。",
      [
        "完全匿名还受账户、网络和其他记录影响。单独遮住签名内容，不能保证交易每个环节都无法识别人。",
        "领券人将消息遮住后交给签发人。签发人对遮住的版本签名，领券人去掉遮挡后，原消息上的签名仍可验证。",
        "验签通过只说明签名与消息相符。比如同一张券已被用过，哪怕签名是真的，也可能不能再次兑换。",
        "协议还要进行遮挡、去盲和验签等计算。题目没给费率或资源用量，无法推出费用更低。"
      ],
      "如果签发窗口已经确认你有资格领券，它能否同时不知道你最后使用的券号？为什么？",
      "可以。核对资格时确认人，签发时处理被遮住的券号。去盲后验券人能核对签名，签发过程无需读取原始券号。"
    ],
    "path": [
      "w-rsa",
      20
    ],
    "rank": [
      "P2",
      15,
      "说清签发人、领券人和验券人各能看见什么。",
      "四步盲签要能解释。数论定理的深入证明可后看。"
    ]
  },
  {
    "id": "2-17",
    "n": 2,
    "i": 17,
    "s": "s6-1",
    "t": "测试网和水龙头",
    "q": "What does the term \"faucet\" refer to in blockchain?",
    "o": [
      "A method for exchanging cryptocurrencies",
      "A wallet management tool",
      "An application that dispenses free cryptocurrencies for testing",
      "A physical tool for mining cryptocurrency"
    ],
    "a": 2,
    "zh": "在区块链语境中，faucet 指什么？",
    "zo": [
      "一种兑换加密货币的方法",
      "钱包管理工具",
      "免费发放测试用加密货币的应用程序",
      "用于挖掘加密货币的实体工具"
    ],
    "why": "课程把 faucet 译作“水龙头”，用于发放免费测试币。比如在 Sepolia 领测试 ETH 支付 Gas，稳定币 sUSD 则由金库按规则铸造。",
    "caution": "",
    "notes": [
      "faucet",
      "想象刚创建了一个测试网地址，余额为零，第一次试交易所需的测试币从哪里来？",
      [
        "兑换是交出一种资产、换得另一种。课堂里的水龙头是按规则发放测试币，无须先等价交出另一种币。",
        "钱包用来管理账户和签名。即使你已经有钱包，余额仍可能为零，所以还需要领测试币的渠道。",
        "水龙头向指定测试网地址发放少量测试币。例如可以在 Sepolia 领测试 ETH 支付 Gas。本地 Anvil 还可以直接使用预置余额。",
        "faucet 是形象说法，指发币应用。它没有承担矿机那样的工作量证明计算。"
      ],
      "在课堂实验里，测试 ETH 和模拟美元 mUSDC 分别用在什么地方？",
      "测试 ETH 支付开发链或测试网上的交易费用，mUSDC 用作存入金库的模拟现金。只拿到后者并不代表已有 Gas 费。"
    ],
    "path": [
      "m-env",
      3
    ],
    "rank": [
      "P3",
      17,
      "区分测试 ETH、模拟美元和实验稳定币的用途。"
    ]
  },
  {
    "id": "2-18",
    "n": 2,
    "i": 18,
    "s": "s4-1",
    "t": "共识机制辨析",
    "q": "Which of the following is NOT a feature of the Consensus Algorithm Proof of Stake?",
    "o": [
      "Energy efficiency",
      "Selection based on coin ownership and age",
      "Reduction of computational power",
      "Equal opportunities for all network participants"
    ],
    "a": 3,
    "zh": "以下哪一项不属于权益证明（PoS）的特征？",
    "zo": [
      "能源效率高",
      "根据持币量和币龄进行选择",
      "减少所需算力",
      "所有网络参与者都有同等机会"
    ],
    "why": "先圈 NOT。课件模型认为 PoS 节省算力和电力，出块机会与币量、币龄有关，因此不能说所有人机会相等（equal opportunities）。",
    "caution": "本题和第 13、43 题用同一套早期币龄模型。",
    "notes": [
      "NOT a feature",
      "先在心里把每项补成一句“这是课件里 PoS 的特点”，再找哪一句说不通。",
      [
        "较少参与反复试算通常有助于节省能源，所以能源效率高是课堂列举的特点，应排除。",
        "这组题采用早期币龄规则，持有数量和时间确实参与计算，所以这句话符合题设，不能选作例外。",
        "相较于 PoW 的大量竞争性试算，PoS 可减少这部分计算。节点仍需验证交易，减少算力不等于完全不用算力。",
        "每人机会相同意味着权重不受持有情况影响，和本题的选择规则冲突。NOT 要找的就是这一项。"
      ],
      "甲乙都持有 40 天，甲有 5 枚，乙有 10 枚。按币龄模型，他们的原始权重相等吗？",
      "不相等。甲有 5 × 40 = 200 币天，乙有 10 × 40 = 400 币天。权重不同，不代表乙下一次一定被选中。"
    ],
    "path": [
      "t-age",
      18
    ],
    "rank": [
      "P2",
      16,
      "比较持币条件不同的参与者如何获得出块机会。"
    ]
  },
  {
    "id": "2-19",
    "n": 2,
    "i": 19,
    "s": "s4-1",
    "t": "共识机制辨析",
    "q": "What is required for a block in the Proof of Work algorithm?",
    "o": [
      "Finding a valid nonce that meets conditions set by the network",
      "Complete anonymity of the miner",
      "Automatic block approval without validation",
      "Consensus from all network nodes"
    ],
    "a": 0,
    "zh": "在工作量证明（PoW）算法中，一个区块需要满足什么条件？",
    "zo": [
      "找到符合网络所设条件的有效 nonce",
      "矿工完全匿名",
      "区块无须验证即可自动获批",
      "网络中的所有节点都达成共识"
    ],
    "why": "矿工寻找合适的 nonce，让区块哈希达到网络设定的难度要求。其他节点还要验证区块，无须全网所有节点逐一投票同意。",
    "caution": "",
    "notes": [
      "Proof of Work",
      "把工作量证明想成一道找答案很费力、给定答案却容易检查的题。",
      [
        "矿工改变区块头里的试算值 nonce，计算哈希，看结果能否达到网络要求。找到合格值，才满足这道题所问的工作量条件。",
        "矿工身份是否公开，和区块哈希是否符合难度要求是两件事。公开身份也能参与计算。",
        "别人仍要重算哈希、检查区块和交易是否合法。找到合格的 nonce 不能让错误交易自动通过。",
        "全网最终认可同一段历史，并不表示每个区块生成前都要逐一取得所有节点的一致赞成。"
      ],
      "题目都写 nonce。一个在矿工反复改动的区块头里，另一个在 Alice 发出的以太坊交易里。含义相同吗？",
      "不同。前者是为找到合格哈希而尝试的数，后者在课堂账户模型里用于标识同一账户的交易顺序。"
    ],
    "path": [
      "m-trial",
      18
    ],
    "rank": [
      "P3",
      15,
      "解释找出候选结果和核验结果各要做什么。"
    ]
  },
  {
    "id": "2-20",
    "n": 2,
    "i": 20,
    "s": "s4-1",
    "t": "共识机制辨析",
    "q": "What is a potential advantage of Hybrid PoW/PoS systems?",
    "o": [
      "Simplified transaction processes",
      "Elimination of miners altogether",
      "Protection against 51% attacks",
      "Higher energy consumption"
    ],
    "a": 2,
    "zh": "混合 PoW 和 PoS 的系统可能有什么优势？",
    "zo": [
      "简化交易流程",
      "完全取消矿工",
      "防范 51% 攻击",
      "更高的能耗"
    ],
    "why": "以课件案例为例，矿工提出候选区块，持币者参与投票。两类参与者分工后，单靠某一类资源的多数优势更难左右结果。",
    "caution": "protection 表示增加抵抗力。不同混合协议的安全条件不同，不能由此推出绝对安全。",
    "notes": [
      "potential advantage",
      "看清“混合”保留了哪些角色，再想多一道独立检查能带来什么潜在好处。",
      [
        "引入不同角色的提议和投票，反而增加了协调步骤。题中没有依据说明用户的交易流程一定更简单。",
        "混合机制仍保留 PoW 让矿工提出候选块，完全取消矿工就漏掉了这部分。",
        "即使某方在算力上占优，课堂案例还需要权益方投票认可区块。多一道约束有助于抵抗单靠多数算力控制结果的风险。",
        "耗电更高即使出现，通常也属于成本。它没有解释组合两类机制带来的安全收益。"
      ],
      "课件的混合模式抽出 5 张票。3 张同意和 2 张同意，结果分别怎样？",
      "门槛是至少 3 张同意。3 票刚好通过，2 票则不通过。记得先有矿工提出候选块，之后才轮到投票。"
    ],
    "path": [
      "m-mixed",
      18
    ],
    "rank": [
      "P2",
      16,
      "用五张票演示混合共识如何决定是否接受候选块。"
    ]
  },
  {
    "id": "2-21",
    "n": 2,
    "i": 21,
    "s": "s6-1",
    "t": "测试网和水龙头",
    "q": "What is an espolia experor used for?",
    "o": [
      "Managing databases",
      "To look at transactions in the Sepolia network",
      "Creating GUIs for applications",
      "Deploying stablecoins"
    ],
    "a": 1,
    "zh": "题干所说的 espolia experor 用来做什么？",
    "zo": [
      "管理数据库",
      "查看 Sepolia 网络上的交易",
      "为应用程序创建图形用户界面（GUI）",
      "部署稳定币"
    ],
    "why": "按 Sepolia explorer（区块浏览器）理解。部署后把交易哈希或地址输进去，可以查交易记录、区块及合约信息。把“部署”和“查部署结果”分开记。",
    "caution": "原题 espolia experor 疑为 Sepolia explorer 的拼写错误。",
    "notes": [
      "espolia experor",
      "这道题有拼写问题。联系选项里的 Sepolia，把题干理解为“测试网的区块浏览器用来做什么”。",
      [
        "区块浏览器可展示已经记录的数据，使用者并不能像数据库管理员那样任意改写历史记录。",
        "区块浏览器提供查询入口。输入交易哈希可以核对交易状态，输入地址可以查看与该地址相关的记录。",
        "浏览器自身有图形界面，但它提供的是查询功能。给别的应用制作界面是另一项开发工作。",
        "部署稳定币需要发出创建合约的交易。用浏览器查看部署交易是否成功，与发起部署是不同步骤。"
      ],
      "Alice 在本机 Anvil 部署了合约，为什么用 Sepolia 浏览器按相同地址却查不到这次部署？",
      "部署发生在本地链，浏览器查询的是另一条公共测试链。先核对网络，再核对地址或交易哈希。"
    ],
    "path": [
      "m-env",
      3
    ],
    "rank": [
      "P3",
      23,
      "从实验步骤区分部署、查询和核对交易结果。"
    ]
  },
  {
    "id": "2-22",
    "n": 2,
    "i": 22,
    "s": "s6-5",
    "t": "Shell 和 Makefile",
    "q": "Which command is used to change the access mode of a file in Linux to be executable by the user?",
    "o": [
      "make deploy",
      "chmod",
      "export PATH",
      "cast wallet new"
    ],
    "a": 1,
    "zh": "在 Linux 中，哪条命令能修改文件的访问权限，使用户可以执行该文件？",
    "zo": [
      "make deploy",
      "chmod",
      "export PATH",
      "cast wallet new"
    ],
    "why": "chmod 的意思是 change mode，修改文件权限。看到 executable 要先分清“有没有权运行这个文件”和“终端去哪里找命令”，后一个问题才看 PATH。",
    "caution": "",
    "notes": [
      "executable by the user",
      "文件明明在眼前，却没有直接运行它的权限。先区分“找得到”和“准不准运行”。",
      [
        "make deploy 会尝试执行项目里名为 deploy 的目标。它做什么由 Makefile 决定，不是 Linux 通用的权限设置命令。",
        "chmod 用来更改文件的访问权限。记号 u+x 中 u 指文件所有者，+x 指增加执行权限。",
        "PATH 让终端知道应该去哪里寻找程序。即使文件就在搜索目录中，也仍需相应执行权限。",
        "cast wallet new 是 Foundry 里创建钱包的操作。它改变的是钱包账户相关信息，没有给现有脚本添加执行权限。"
      ],
      "权限写作 755 时，所有者、同组用户和其他人各能做什么？如果改成 444 呢？",
      "读、写、执行分别记 4、2、1。755 对应所有者可读写执行，后两组可读和执行。444 表示三组都只有读取位。"
    ],
    "path": [
      "m-shell",
      2
    ],
    "rank": [
      "P2",
      17,
      "读懂 755 和 444，逐组列出文件权限。"
    ]
  },
  {
    "id": "2-23",
    "n": 2,
    "i": 23,
    "s": "s6-5",
    "t": "Shell 和 Makefile",
    "q": "In shell scripting, which loop structure executes a block of commands while a specific condition is true?",
    "o": [
      "while-loop",
      "commands found in the shell",
      "there is no loop structure in shell script",
      "keywords"
    ],
    "a": 0,
    "zh": "在 Shell 脚本中，哪种循环会在指定条件为真时重复执行一组命令？",
    "zo": [
      "while 循环",
      "Shell 中的命令",
      "Shell 脚本中没有循环结构",
      "关键字"
    ],
    "why": "while 每轮先检查条件，条件成立就继续，条件不成立就退出。若第一次检查时条件已经为假，循环体一次也不会运行。",
    "caution": "",
    "notes": [
      "while a specific condition is true",
      "想象每轮进教室前都要回答一次“还符合条件吗”，第一次就不符合也可以直接离开。",
      [
        "while 会在每轮开始前检查条件。成立才执行循环体，执行完还会返回判断处，所以能重复指定命令。",
        "命令是要做的动作，例如打印数字。仅仅列出几个命令，并没有规定何时重复、何时退出。",
        "Shell 脚本支持循环。讲义里用 while 检查变量，还可以用 for 依次处理一组值。",
        "关键字是大类。while 本身是关键字，但 if 等其他关键字并不表示反复执行，题目要求具体的循环结构。"
      ],
      "a 从 0 开始，只要 a 小于 10 就先打印 a 再加 1。最后输出几？退出时 a 为几？",
      "最后打印 9，共打印 10 次。打印 9 后把 a 加到 10，下一次检查发现 10 不小于 10，退出时 a 是 10。"
    ],
    "path": [
      "t-loop",
      2
    ],
    "rank": [
      "P2",
      17,
      "追踪每轮的条件、打印值和退出时的变量值。"
    ]
  },
  {
    "id": "2-24",
    "n": 2,
    "i": 24,
    "s": "s6-2",
    "t": "Foundry 工具",
    "q": "What does the \"forge\" command in Foundry do?",
    "o": [
      "Sets environment variables",
      "Compiles and debugs smart contracts",
      "Runs shell scripts",
      "Creates a user interface"
    ],
    "a": 1,
    "zh": "Foundry 中的 forge 命令有什么用途？",
    "zo": [
      "设置环境变量",
      "编译和调试智能合约",
      "运行 Shell 脚本",
      "创建用户界面"
    ],
    "why": "Forge 负责合约开发中的编译（compile）、测试（test）、调试（debug）和部署（deploy）。选项列出其中两项就可以成立，不要求把功能全部列完。",
    "caution": "",
    "notes": [
      "forge",
      "把实验分成写合约、检查代码、连上节点三件事，Forge 主要帮你做哪些？",
      [
        "设置环境变量通常在 Shell 里赋值或导出。Forge 可以使用这些配置，使用配置与负责设置环境是两件事。",
        "编译把 Solidity 源码变成可执行的形式，调试帮助定位执行在哪一步出了问题。forge build 和 forge test 是本课常见例子。",
        "容易被 forge script 的名字误导。它按 Foundry 的方式运行 Solidity 脚本，一般的 Shell 脚本由 Bash 或 zsh 等解释。",
        "Forge 可以替应用编译底层合约，但按钮、页面等用户界面需要另行开发。"
      ],
      "forge test 显示 PASS，能直接说明目标网络上已经部署合约了吗？",
      "不能。测试通过说明测试环境中的断言满足预期。实际部署还要向目标网络提交部署交易，核对交易结果和合约地址。"
    ],
    "path": [
      "t-foundry",
      7
    ],
    "rank": [
      "P2",
      17,
      "比较编译、测试、调试和部署的用途。"
    ]
  },
  {
    "id": "2-25",
    "n": 2,
    "i": 25,
    "s": "s6-2",
    "t": "Foundry 工具",
    "q": "Which of the following tools is NOT included in Foundry after installation?",
    "o": [
      "Remix",
      "Anvil",
      "Cast",
      "Forge"
    ],
    "a": 0,
    "zh": "安装 Foundry 后，以下哪种工具不包含在这套工具中？",
    "zo": [
      "Remix",
      "Anvil",
      "Cast",
      "Forge"
    ],
    "why": "先圈 NOT。Forge 编译和测试，Cast 查询链上数据或发交易，Anvil 运行本地节点。Remix 是独立的浏览器开发环境，能写合约也不代表随 Foundry 安装。",
    "caution": "",
    "notes": [
      "NOT included",
      "先把能完成同一件事和属于同一个工具包分开，再找名单以外的工具。",
      [
        "Remix 可以在浏览器里编写和运行合约，是单独的开发环境。这道题要求选不随 Foundry 安装的项目。",
        "Anvil 属于 Foundry。在电脑上启动本地区块链、使用预设测试账户时会遇到它，因而不符合 NOT。",
        "Cast 也是套件成员。从终端读取链上余额或把交易发往指定节点都可以用它，不能将它排除在套件外。",
        "Forge 是套件中的合约开发工具。编译、测试和部署合约时会用到它，所以不选。"
      ],
      "课上提到 Anvil 和 Forge 后，还需要说出另外两个工具。哪一个能查链？哪一个可以交互试一行 Solidity？",
      "Cast 用来查询链或发送交易。Chisel 提供交互环境，可直接试 Solidity 表达式。安装或更新套件时见到的 foundryup 是安装工具。"
    ],
    "path": [
      "m-tools",
      7
    ],
    "rank": [
      "P1",
      17,
      "按用途列出整套工具，特别补齐课堂追问的另两项。",
      "老师讲过两个工具后，追问另外两个分别是什么。"
    ]
  },
  {
    "id": "2-26",
    "n": 2,
    "i": 26,
    "s": "s6-5",
    "t": "Shell 和 Makefile",
    "q": "What command allows users to send commands to the OS and execute pre-defined functions in Linux?",
    "o": [
      "CDN",
      "Shell",
      "Compile",
      "Git"
    ],
    "a": 1,
    "zh": "在 Linux 中，用户通过什么向操作系统发送命令并执行预先定义的函数？",
    "zo": [
      "CDN",
      "Shell",
      "编译（Compile）",
      "Git"
    ],
    "why": "Shell 是接收并解释命令的程序。比如你在终端输入命令，Bash 或 zsh 负责理解并执行。Git 负责版本管理，compile 表示编译。",
    "caution": "原题用 command 泛指命令交互工具，严格说 Shell 是命令解释器。",
    "notes": [
      "send commands to the OS",
      "你在终端敲下一行字后，谁理解这行字是指令、变量还是函数调用？",
      [
        "CDN 指内容分发网络，常用来让不同地区的用户更快取得网页资源。它不解释本机输入的命令。",
        "Shell 读取你写下的命令，识别变量、内置函数或外部程序，再安排执行。Bash 和 zsh 都属于这一类。",
        "Compile 指编译这个动作。你可以在 Shell 里下达编译指令，但编译动作本身没有负责接收所有终端指令。",
        "Git 负责版本管理。输入 git status 时，是 Shell 先读懂这一行，再由 Git 汇报项目状态。"
      ],
      "在终端输入 forge test，终端窗口、Shell 和 Forge 各承担什么工作？",
      "终端显示输入和输出。Shell 解析命令并寻找 forge 程序。Forge 接到 test 这个子命令后编译和运行合约测试。"
    ],
    "path": [
      "m-shell",
      2
    ],
    "rank": [
      "P3",
      17,
      "把一行命令从输入到运行经过的环节说清楚。"
    ]
  },
  {
    "id": "2-27",
    "n": 2,
    "i": 27,
    "s": "s6-5",
    "t": "Shell 和 Makefile",
    "q": "What does the \"export PATH\" command do in terminal?",
    "o": [
      "Installs new software",
      "Updates the files in the current directory",
      "Sets directories for executable programs",
      "Freezes the current state of a file"
    ],
    "a": 2,
    "zh": "在终端里，export PATH 这类命令有什么作用？",
    "zo": [
      "安装新软件",
      "更新当前目录中的文件",
      "设置查找可执行程序的目录",
      "冻结文件的当前状态"
    ],
    "why": "PATH 列出查找可执行程序的目录。给 PATH 赋值能改变搜索位置，export 让随后启动的子进程也继承这个变量。加一个目录不会自动安装软件。",
    "caution": "严格说，单写 export PATH 只会导出变量。整理稿按第 56 题那种带赋值的完整命令理解。",
    "notes": [
      "export PATH",
      "想象终端保存了一张找程序的目录清单。加一个地址和把软件放进那个地址，是两件不同的事。",
      [
        "安装软件需要把程序实际放到机器上。只把一个空目录加进搜索清单，里面仍然没有可运行的程序。",
        "修改 PATH 改变的是一个环境变量。当前目录里的文件内容、版本和修改时间不会因此自动更新。",
        "按题库带赋值的写法，把可执行文件所在的目录加入 PATH，Shell 才能按名称查找它。export 还让子进程继承这个变量。",
        "冻结或保存文件状态涉及文件权限或版本记录。PATH 只列搜索位置，无法保留某份文件的内容。"
      ],
      "比较 export PATH 和 export PATH=$PATH:/demo/bin。哪个写法把新目录追加到原有清单里？",
      "第二个。右侧的 $PATH 保留原清单，冒号分隔目录，最后接新目录。第一句只导出 PATH，本身没有追加目录。"
    ],
    "path": [
      "m-path",
      2
    ],
    "rank": [
      "P2",
      17,
      "比较单独导出变量与带赋值的完整命令。"
    ]
  },
  {
    "id": "2-28",
    "n": 2,
    "i": 28,
    "s": "s5-4",
    "t": "Solidity 语言",
    "q": "What is a key feature of the Solidity programming language?",
    "o": [
      "It only supports integer types",
      "It is a sequential programming language",
      "It supports data types for blockchain such as \"address\"",
      "It cannot interact with other contracts"
    ],
    "a": 2,
    "zh": "Solidity 编程语言的一项重要特性是什么？",
    "zo": [
      "它只支持整数类型",
      "它是一种顺序式编程语言",
      "它支持 address 等面向区块链的数据类型",
      "它不能与其他合约交互"
    ],
    "why": "Solidity 有专门表示链上地址的 address 类型，所以既能记录用户地址，也能指定要调用的合约。它还支持整数、布尔值、数组等类型。",
    "caution": "",
    "notes": [
      "key feature",
      "找一个在链上经常要表达、普通计算题却通常不需要的概念。例如，这笔钱应该发给哪个账户？",
      [
        "合约既能记录整数金额，也能用 bool 记录开关、用 address 记录收款人。only 被这些例子直接推翻。",
        "函数内部可以按顺序执行语句，也能分支、循环或调用其他合约。顺序执行无法说明 Solidity 有什么面向区块链的特点。",
        "address 是专门保存链上地址的类型。持有人的地址、代币合约的地址、金库合约的地址都可以用它表示。",
        "实验里金库要向代币合约请求扣款、再向稳定币合约请求铸币。这就是合约之间相互调用的具体例子。"
      ],
      "读 function pay(address to, uint256 amount)。如果要给 Bob 转 25 个最小单位，两个参数分别填哪种值？",
      "to 填 Bob 的账户地址，amount 填非负整数 25。前者指明谁收款，后者指明转多少。只看函数名和参数还不能保证付款会成功。"
    ],
    "path": [
      "m-addr",
      2
    ],
    "rank": [
      "P3",
      17,
      "读一行合约参数，分辨收款人和金额各用什么类型。"
    ]
  },
  {
    "id": "2-29",
    "n": 2,
    "i": 29,
    "s": "s6-5",
    "t": "Shell 和 Makefile",
    "q": "In shell, which command can list all files in the current directory?",
    "o": [
      "mkdir",
      "ls",
      "cp",
      "echo"
    ],
    "a": 1,
    "zh": "在 Shell 中，哪个命令能列出当前目录下的所有文件？",
    "zo": [
      "mkdir",
      "ls",
      "cp",
      "echo"
    ],
    "why": "把当前目录想成终端此刻所在的文件夹。ls 用来查看目录里有哪些条目。不写路径时，它默认查看当前目录，文件和子目录的名称都可能出现。",
    "caution": "题稿按命令用途选 ls。若严格要求包括以点开头的隐藏文件，应写 ls -a，原题没有单列这个选项。",
    "notes": [
      "list all files",
      "先辨认动作，题目要求查看目录内容，别把创建、复制或输出文字混进来。",
      [
        "mkdir 里的 mk 表示 make，dir 表示目录。mkdir lab 会新建名为 lab 的目录，不能用来读取原有文件清单。",
        "ls 对应 list。运行 ls 会列出当前目录通常可见的条目，运行 ls lab 则查看指定目录 lab 的内容。",
        "cp 对应 copy。它把已有文件复制到指定位置，通常要给出来源和目标，不负责显示文件列表。",
        "echo 的工作是把给它的内容输出到终端。例如 echo lab 只打印 lab 这几个字，不能据此知道目录中有哪些文件。"
      ],
      "当前目录有 Vault.sol 和 .env 两个文件。依次运行 ls、ls -a，第二条命令能多看到哪个文件？",
      "能多看到 .env。文件名以点开头，普通 ls 默认略过。ls -a 还会列出 . 和 ..，分别表示当前目录和上级目录。"
    ],
    "path": [
      "m-lsfiles",
      2
    ],
    "rank": [
      "P3",
      17,
      "从命令的动作和参数判断会在终端看到什么。",
      "这是基础命令辨认。闭卷练习 02 还要逐行追踪语句效果。"
    ],
    "added": true
  },
  {
    "id": "2-30",
    "n": 2,
    "i": 30,
    "s": "s6-5",
    "t": "Shell 和 Makefile",
    "q": "What is the purpose of the Makefile in a Linux environment?",
    "o": [
      "To compile Java programs",
      "To run network protocols",
      "To automate software installation and development",
      "To create executable files"
    ],
    "a": 2,
    "zh": "在 Linux 环境中，Makefile 有什么用途？",
    "zo": [
      "编译 Java 程序",
      "运行网络协议",
      "自动化软件安装和开发流程",
      "创建可执行文件"
    ],
    "why": "Makefile 把任务及依赖关系写成规则，交给 make 自动执行。例如实验用 make test 跑核心测试，用 make exercise 跑练习测试。关键词是 automate（自动化）。",
    "caution": "",
    "notes": [
      "purpose of the Makefile",
      "题目问整份任务清单的作用。想象实验课里只输入 make test，电脑怎么知道接下来该运行什么？",
      [
        "Java 编译可以写成其中一条任务。换成 Solidity 项目同样能用 Makefile，所以这项只举了一种用途。",
        "网络协议规定设备如何通信。Makefile 描述的是完成目标要运行哪些命令，两者解决的问题不同。",
        "把重复步骤、所需文件和执行顺序写进规则后，make 可以按选定目标执行，符合题目要的通用用途。",
        "生成可执行文件是可能的产物。运行测试、清理临时文件也可以是目标，未必产生可执行文件。"
      ],
      "同一仓库里 make test 通过，可以直接断言 make exercise 也会通过吗？",
      "不能。两个目标可以运行不同的测试集合。先看 Makefile 各目标对应的命令，再看各自输出。"
    ],
    "path": [
      "m-make",
      2
    ],
    "rank": [
      "P2",
      17,
      "对照实验项目，说明一个构建目标会调用哪些步骤。"
    ]
  },
  {
    "id": "2-31",
    "n": 2,
    "i": 31,
    "s": "s3-1",
    "t": "合约与账户",
    "q": "Smart contracts can be stored in a blockchain platform and execute their code automatically when conditions are met.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "智能合约可以存储在区块链平台上，并在满足条件时自动执行代码。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "交易触发合约以后，程序会检查条件并按既定规则执行。例如金库收到合格的存款调用，就按约定铸币。",
    "caution": "自动执行仍有触发条件。日期到了，合约通常也需要有人调用结算函数。",
    "notes": [
      "automatically when conditions are met",
      "把外部发起的一次请求和程序收到请求后的处理分成两步。",
      [
        "例如自动售货机收到选货和付款指令后，按规则检查金额并出货。合约被调用后也能自行按代码处理。",
        "如果担心合约不会自己醒来，这个担心有道理。不过题干只说它能自动执行规则，没有说到点就能自行发起一笔交易。"
      ],
      "现金已经回到金库，但没人执行结算，赎回款会自动进钱包吗？",
      "不会。现金到库后，有权限的人还要调用 settle 为这张票备款，用户再通过 claim 领取。该实验没有约定必须等一天。"
    ],
    "path": [
      "m-auto",
      2
    ],
    "rank": [
      "P3",
      12,
      "用预约付款举例，区分条件满足与实际执行。"
    ]
  },
  {
    "id": "2-32",
    "n": 2,
    "i": 32,
    "s": "s3-1",
    "t": "合约与账户",
    "q": "Bitcoin supports the use of smart contracts natively.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "比特币原生支持使用智能合约。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "整理稿把 smart contracts 理解为能像以太坊那样部署和运行的通用合约。按此定义判错。比特币的 Script 能表达多重签名、时间锁等有限的花费条件。",
    "caution": "题干没有限定“通用”。若把脚本化的花费条件也算作智能合约，广义下会有不同判断。",
    "notes": [
      "smart contracts natively",
      "先讲清楚你把 smart contract 理解成多大范围。natively 指协议本身支持。",
      [
        "如果把按条件解锁比特币的脚本也叫智能合约，这个答案可以辩护。它采用了比整理稿更宽的定义。",
        "按课程两平台的对照，Bitcoin Script 主要规定旧输出怎么花，并不提供以太坊那种通用合约账户运行方式。"
      ],
      "把题干换成 Bitcoin can impose conditions on spending an output，怎么答？",
      "可以。比如约定要得到多个签名才能花费。不应从原题的 False 推出比特币毫无编程能力。"
    ],
    "path": [
      "m-eoa",
      2
    ],
    "rank": [
      "P3",
      12,
      "比较比特币的花费条件与以太坊的合约执行环境。"
    ]
  },
  {
    "id": "2-33",
    "n": 2,
    "i": 33,
    "s": "s3-1",
    "t": "合约与账户",
    "q": "Creating a contract account in Ethereum incurs a cost, whereas creating an externally owned account (EOA) is free.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "在以太坊上创建合约账户需要付费，而创建外部账户（EOA）是免费的。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "本地生成密钥和 EOA 地址，无须先发链上交易。部署合约要把代码写上链并消耗 Gas。生成地址免费，不等于用这个地址发交易也免费。",
    "caution": "",
    "notes": [
      "creating an externally owned account",
      "先判断动作发生在自己的设备上，还是要让网络记下一次新操作。",
      [
        "钱包本地就能生成一对密钥和地址，无须先请节点写账。部署合约需要执行创建代码等链上操作，因而计费。",
        "别人第一次给新地址汇钱会产生交易费，但那是发送交易的费用。把它算进生成钥匙的成本，就混淆了两个动作。"
      ],
      "新生成的地址余额为零，能收款吗？能独自支付普通转账的 Gas 吗？",
      "可以收款。若要自行发送普通转账且没有代付安排，得先有足够的本链原生币支付费用。"
    ],
    "path": [
      "m-eoa",
      4
    ],
    "rank": [
      "P3",
      12,
      "分开核算本地生成密钥、首次转账和部署的成本。"
    ]
  },
  {
    "id": "2-34",
    "n": 2,
    "i": 34,
    "s": "s5-4",
    "t": "Solidity 语言",
    "q": "Solidity is the only programming language used to write smart contracts on Ethereum.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "Solidity 是编写以太坊智能合约的唯一编程语言。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "看 only（唯一）这个词。第 3 题的 primarily（主要）允许其他选择，例如 Vyper 也能编译成 EVM 可执行的代码。",
    "caution": "",
    "notes": [
      "only programming language",
      "把 only 换成 commonly used 再读一遍，两句话需要的证据不同。",
      [
        "课程实验都用 Solidity，只能说明这套教材选了它。证明“唯一”还得排除所有其他可用语言。",
        "执行环境最终运行编译后的指令。只要存在另一种能生成合适字节码的语言，only 就不成立。"
      ],
      "实验文件结尾是 .sol，代表源语言还是部署后的运行指令？",
      "代表 Solidity 源文件。经过编译才能得到部署和执行所需的字节码。"
    ],
    "path": [
      "t-storage",
      2
    ],
    "rank": [
      "P3",
      17,
      "辨别题目问的是常用语言还是语言限制。"
    ]
  },
  {
    "id": "2-35",
    "n": 2,
    "i": 35,
    "s": "s3-2",
    "t": "Gas 与基础费",
    "q": "The gas mechanism in Ethereum charges a fee for executing transactions, which can help prevent denial of service attacks by limiting resource consumption.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "以太坊的 Gas 机制对交易执行收费，通过限制资源消耗来帮助防范拒绝服务攻击。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "Gas 给执行步骤计量并收费，用量上限还限制了一笔交易能占用多少资源。题干的 can help 指有助于降低风险，没说能消除所有风险。",
    "caution": "",
    "notes": [
      "can help prevent",
      "can help 表示能提供一层限制。题目没有要求它绝对有效。",
      [
        "把计算想成按量收费的打印服务。越多页耗费越高，还设每单页数上限，这会限制单次占用。",
        "即使个别操作收费偏低、保护仍有漏洞，也不能据此否认计量和上限能减少资源滥用。"
      ],
      "若改成 Gas eliminates all resource abuse，选什么？",
      "False。收费和限制能缓解风险，但收费标准也可能低估实际资源成本。"
    ],
    "path": [
      "m-limit",
      4
    ],
    "rank": [
      "P2",
      13,
      "解释计量和收费如何影响节点承受的工作量。"
    ]
  },
  {
    "id": "2-36",
    "n": 2,
    "i": 36,
    "s": "s3-2",
    "t": "Gas 与基础费",
    "q": "One of the security issues with smart contracts is that they can execute infinite loops, consuming excessive computational power.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "智能合约的安全问题之一是可能执行无限循环，消耗过多算力。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "代码逻辑可以写成无法自行结束的循环，导致大量计算和交易失败。题目问这种编程风险是否存在，整理稿据此判对。",
    "caution": "若按“一笔交易能无限运行”理解就不成立。以太坊上 Gas 耗尽后，执行会停止。",
    "notes": [
      "infinite loops",
      "区分“循环条件永远为真”和“机器真的会永远执行”。",
      [
        "程序员可能忘记更新循环变量，条件便始终成立。程序会重复消耗资源直到外部限制中止它，本题着眼于这种逻辑错误。",
        "若题干说能在一次交易里永远运行，就该判错。这里将它读成程序能写出不自行结束的循环，Gas 限制无法替程序员修正条件。"
      ],
      "循环一直检查 i < 3，i 从 0 开始，循环内没有修改 i。先发现什么问题？",
      "每次检查仍为 0 < 3，循环自身没有出口。以太坊执行会受到 Gas 限制，本次调用可能失败。"
    ],
    "path": [
      "m-limit",
      4
    ],
    "rank": [
      "P2",
      13,
      "分别判断循环能否自行退出和交易能否持续运行。"
    ]
  },
  {
    "id": "2-37",
    "n": 2,
    "i": 37,
    "s": "s3-4",
    "t": "EIP 与 ERC",
    "q": "EIPs (Ethereum Improvement Proposals) are submitted for changes to be made to the Bitcoin network standards and protocols.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "提交 EIP（以太坊改进提案）是为了修改比特币网络的标准和协议。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "读缩写的首字母。EIP 的 E 是 Ethereum（以太坊），比特币的改进提案叫 BIP，B 对应 Bitcoin。",
    "caution": "",
    "notes": [
      "Bitcoin network",
      "先把提案名字中的网络和句子最后说的网络配成一对。",
      [
        "两条链都能提出改进建议，所以容易误以为共用一套名称。Ethereum Improvement Proposal 明确指向以太坊。",
        "题干把以太坊的提案安到了比特币上。换成 Bitcoin Improvement Proposal 才匹配。"
      ],
      "EIP 编辑接受了文档格式，是否代表所有节点已经升级？",
      "没有。编辑把关流程与格式。提案还要经过讨论、实现和相关参与方采纳，文档收录本身不会更新节点。"
    ],
    "path": [
      "m-eip",
      10
    ],
    "rank": [
      "P3",
      13,
      "按提案全称辨认所属网络，再说编辑能决定什么。",
      "先认提案属于哪条链，再去 3.4 补做编辑职责。"
    ]
  },
  {
    "id": "2-38",
    "n": 2,
    "i": 38,
    "s": "s3-4",
    "t": "EIP 与 ERC",
    "q": "ERC-20 is a set of standards used for creating non-fungible tokens (NFTs) on the Ethereum blockchain.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "ERC-20 是在以太坊上创建非同质化代币（NFT）的一套标准。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "ERC-20 记录同质化代币余额，例如实验中的 sUSD。题干的 non-fungible 指各自有独立身份的代币，课上对应 ERC-721。",
    "caution": "",
    "notes": [
      "non-fungible",
      "先翻译 non。若你要保留座位编号，就不能只查钱包里有几张票。",
      [
        "ERC-20 确实和代币有关，但它记录可互换的数量。例如两人各有 1 枚同款 sUSD，无须区分哪一枚。",
        "题目要求区分每件资产的身份。课堂上的对照是 ERC-721，查询时可以指定 token ID。"
      ],
      "A 区 12 号与 A 区 13 号票价相同，能仅凭同价就当成相同的票吗？",
      "不能。座位决定持有人的具体权利，编号仍有意义。价格和可互换性是两个判断。"
    ],
    "path": [
      "m-token",
      0
    ],
    "rank": [
      "P2",
      13,
      "用同面额积分和指定座位票比较可互换性。"
    ]
  },
  {
    "id": "2-39",
    "n": 2,
    "i": 39,
    "s": "s4-3",
    "t": "匿名与不可关联",
    "q": "Mixing techniques can enhance privacy in cryptocurrency transactions by obscuring sender and receiver identities.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "混币技术可以通过模糊发送者与接收者的身份来增强加密货币交易的隐私。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "题干只说 can enhance（可以增强）。多人共同交易会让输入和输出更难一一配对，从而减少由付款关系推断身份的线索。",
    "caution": "更精确的说法是降低可关联性。身份匿名、交易金额保密和两笔交易难以关联是三件事。",
    "notes": [
      "can enhance privacy",
      "只要存在让旁观者更难配对的情况，就符合 can enhance。",
      [
        "假设两人各付相同金额，账本显示两个等额输出。只看金额，旁观者无法直接把每位付款人配给唯一收款人。",
        "金额仍然公开，并不表示付款关系一定清楚。内容可见和双方容易配对可以分开变化。"
      ],
      "若题目改成 hides every transaction amount 呢？",
      "False。等额输出仍可看见金额。这个例子改变的是输入和输出的对应关系有多容易辨认。"
    ],
    "path": [
      "m-privacy",
      20
    ],
    "rank": [
      "P2",
      14,
      "对照输入与输出，判断旁观者能否一一配对。"
    ]
  },
  {
    "id": "2-40",
    "n": 2,
    "i": 40,
    "s": "s3-3",
    "t": "资源定价",
    "q": "The SUICIDE attack led to the creation of an unlimited number of smart contracts by exploiting the cost structure of the operation.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "SUICIDE 攻击利用该操作的成本结构，导致创建了无限多个智能合约。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "整理稿判 True，着眼于历史上的资源定价过低问题。复习时记住课件讨论了大量账户给节点带来的状态处理成本。",
    "caution": "有争议。整理稿的解释写的是“大量账户”，题干却说“无限多个智能合约”。账户和合约不能直接等同，按字面判 False 也有依据。",
    "notes": [
      "an unlimited number of smart contracts",
      "争议题先拆开历史案例和字面表述。看清“大量”和“无限”、“账户”和“合约”的差别。",
      [
        "整理稿取历史案例的教学意图，操作定价过低使节点承担额外状态处理成本。该意图并不能证明题干中 unlimited 的字面说法。",
        "按字面可以这样选。课件描述的大量空账户不等于无限多个合约，单个区块的资源也有上限。此处按原整理稿计分，保留这一异议。"
      ],
      "如果用一句更准确的英文改写，哪两个词要改？",
      "把 unlimited 换成 many，把 smart contracts 换成 empty accounts。可写 The historical example involved many empty accounts and underestimated processing costs."
    ],
    "path": [
      "m-price",
      0
    ],
    "rank": [
      "P2",
      13,
      "逐字核对历史案例中新增对象的类型和数量描述。"
    ]
  },
  {
    "id": "2-41",
    "n": 2,
    "i": 41,
    "s": "s6-1",
    "t": "测试网和水龙头",
    "q": "The Sepolia testnet allows developers to test dApps and smart contracts without using real assets.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "Sepolia 测试网允许开发者在不使用真实资产的情况下测试去中心化应用和智能合约。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "Sepolia 是公共测试网。测试交易仍计 Gas，只是用该网络的测试 ETH 支付。测试网公开可查，和自己电脑上的本地链要分开。",
    "caution": "",
    "notes": [
      "without using real assets",
      "先问付费用的币属于哪条链。测试资产和主网资产各记各的账。",
      [
        "Sepolia 可以运行合约、产生交易记录，费用用测试网络里的测试 ETH 支付，满足练习目标。",
        "即使钱包仍显示 Gas 和 ETH，也要先看当前网络。显示了费用并不代表动用了主网的真实资金。"
      ],
      "如何向同学证明你查到的是测试网的一笔操作？",
      "核对钱包网络与浏览器所选网络，再对照这笔交易的哈希、目标合约和执行状态。只给出地址不能说明在哪条链。"
    ],
    "path": [
      "m-env",
      3
    ],
    "rank": [
      "P3",
      23,
      "区分测试链与主网上同一地址的余额和费用。"
    ]
  },
  {
    "id": "2-42",
    "n": 2,
    "i": 42,
    "s": "s4-1",
    "t": "共识机制辨析",
    "q": "Proof of Work (PoW) is more energy efficient than Proof of Stake (PoS).",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "工作量证明（PoW）比权益证明（PoS）更节能。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "more energy efficient 表示更节能。PoW 需要算力竞赛，PoS 主要依赖质押与协议选人。题干把课堂比较的方向写反了。",
    "caution": "",
    "notes": [
      "more energy efficient",
      "more … than … 的左边是被说成“更节能”的那一个。先用中文读出比较方向。",
      [
        "PoW 有时查验一个已知结果很省力，但生成候选块时许多矿工在反复试算。只看验证一次的成本会漏掉这部分。",
        "按课程的一般比较，PoS 用权益和协议规则选择验证者，减少了 PoW 那种算力竞赛带来的能耗。"
      ],
      "如果改问 Which one relies on repeated hash trials，答什么？",
      "PoW。矿工改变候选数据反复计算哈希，目的是找到满足目标条件的结果。"
    ],
    "path": [
      "m-pow",
      18
    ],
    "rank": [
      "P2",
      16,
      "把生成区块与验证区块分开，比较两种机制的能耗。"
    ]
  },
  {
    "id": "2-43",
    "n": 2,
    "i": 43,
    "s": "s4-1",
    "t": "共识机制辨析",
    "q": "In Proof of Stake (PoS), coin age influences the probability of being chosen to mine the next block.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "在权益证明（PoS）中，币龄会影响被选中开采下一个区块的概率。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "按卷二的币龄模型，持有数量和时间都会影响出块机会。第 13 题问决定因素，这里单独抽出其中的 coin age 来问。",
    "caution": "这条结论限于课件的早期模型。以太坊 PoS 不按币龄累计出块机会。",
    "notes": [
      "coin age influences",
      "看到 influences 就问它会不会影响机会，不要求它是唯一因素。",
      [
        "在课堂早期模型中，两批币数量相等但持有天数不同，得到的币天就不同，因此计入的权重可以变化。",
        "今天见到的某些 PoS 不用币龄，这提示你必须写清模型范围。按本题指定的课堂例子，币龄确实是因素。"
      ],
      "按满 30 天才计、最多 90 天的规则，4 枚持有 100 天和 8 枚持有 29 天，共计多少？",
      "先逐批套门槛。第一批只能计 90 天，第二批计 0。4 × 90 + 8 × 0 = 360 币天。"
    ],
    "path": [
      "t-age",
      18
    ],
    "rank": [
      "P2",
      15,
      "加入最低持有天数和封顶条件，重算有效币天。"
    ]
  },
  {
    "id": "2-44",
    "n": 2,
    "i": 44,
    "s": "s4-1",
    "t": "共识机制辨析",
    "q": "VeChain uses a Proof of Authority (PoA) consensus algorithm, which relies on a small set of approved validators based on their reputation.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "VeChain 使用权威证明（PoA）共识算法，依靠一小批根据声誉获得批准的验证者。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "课件用 VeChain 说明 PoA。把 approved（获批准）和 reputation（声誉）连起来，就能认出本题强调的验证者准入方式。",
    "caution": "按课件所举的 VeChain 案例作答，题目没有区分协议版本。",
    "notes": [
      "approved validators",
      "读到 approved，先想谁有资格加入验证者集合。",
      [
        "在课件的 VeChain 例子里，验证者事先获得认可，身份和声誉会影响准入，符合课堂对 PoA 的描述。",
        "验证者数量少并不自动等于 PoA，但本题还明确给出事先批准和声誉这两个判据，不能漏读后半句。"
      ],
      "某网络只说验证者很少，能单凭人数判断 PoA 吗？",
      "不能。要继续看筛选依据。若按持有或锁定的权益选人，就要考虑 PoS 类机制。"
    ],
    "path": [
      "m-pow",
      18
    ],
    "rank": [
      "P2",
      16,
      "按课件案例判断验证者人数和准入条件各说明什么。"
    ]
  },
  {
    "id": "2-45",
    "n": 2,
    "i": 45,
    "s": "s4-2",
    "t": "盲签名",
    "q": "Blind signatures are utilized in systems like Wasabi to enhance the privacy of the owner of the account.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "Wasabi 等系统使用盲签名来增强账户持有人的隐私。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "课件用 Wasabi 的 CoinJoin 说明如何把“检查参加资格”和“看见收款信息”分开。盲签名让签发者看不见原始消息，降低对应关系被认出的可能。",
    "caution": "",
    "notes": [
      "Blind signatures",
      "想象工作人员隔着遮盖物盖章。之后能认出章有效，但难以把内容配回当时的人。",
      [
        "按课件的例子，先核对资格，再给遮蔽后的凭据签名，最终验证凭据时较难把它和最初申请一一对应。",
        "协调者需要检查参与资格，不代表它必须同时掌握哪张未遮盖的收款凭据对应谁。两步可以分开。"
      ],
      "谁负责去盲？去盲后还要做什么？",
      "由知道遮蔽因子的申请方去盲。随后用签发者的公钥验证还原后的签名能否与原消息匹配。"
    ],
    "path": [
      "w-rsa",
      20
    ],
    "rank": [
      "P2",
      15,
      "解释参与资格核验与收款凭据验证如何分开完成。"
    ]
  },
  {
    "id": "2-46",
    "n": 2,
    "i": 46,
    "s": "s4-4",
    "t": "拜占庭将军",
    "q": "The Byzantine Generals Problem illustrates how communication issues can occur in distributed systems, affecting consensus.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "拜占庭将军问题说明了分布式系统中可能出现的通信问题，以及这些问题如何影响共识。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "同一个故障参与者可能告诉甲“进攻”，却告诉乙“撤退”。拜占庭将军问题问的是，即使消息矛盾，诚实参与者怎样仍然得到一致结论。",
    "caution": "",
    "notes": [
      "affecting consensus",
      "同一条来源的消息到了两位接收者手里，内容可能不同。问题在于能否保证诚实者最后一致。",
      [
        "例如 3 号分别报 1、2、4。只看直收值，三人会写出不同结果。再按共同规则比较转述，才有可能统一这一列。",
        "即便网络准确送达，故障发送者仍可能对不同人说不同的话。只解决送达问题，无法保证大家得到一致结果。"
      ],
      "四人例里第 3 列收到的三值是 1、2、4，全都不同，诚实者各写什么？",
      "都写 nil。排除 3 号第二轮对自己的转述，余下三值没有多数。统一的空值也能让大家一致。"
    ],
    "path": [
      "w-byz",
      1
    ],
    "rank": [
      "P2",
      18,
      "先辨认消息冲突，再到图解中亲手填完四人向量表。",
      "此题只练概念。老师明确会考的是用向量表推演，接着做闭卷练习 01。"
    ]
  },
  {
    "id": "2-47",
    "n": 2,
    "i": 47,
    "s": "s4-1",
    "t": "共识机制辨析",
    "q": "There is no risk of a 51% attack in Proof of Stake systems, making them completely secure.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "权益证明（PoS）系统没有 51% 攻击的风险，因此完全安全。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "no risk 和 completely secure 都是绝对断言。PoS 虽能节省算力，但质押权力集中仍可能影响共识，具体风险取决于协议和所讨论的问题。",
    "caution": "",
    "notes": [
      "completely secure",
      "先把“换一种参与资源”和“消除一切风险”分成两个命题。",
      [
        "取消算力竞赛能改变攻击成本和能耗，但大量权益集中仍会带来风险。仅凭节能推不出完全安全。",
        "题干声称风险为零，忽略了权力集中等情况。具体能影响什么，还要看每种协议的门槛与目标。"
      ],
      "如果只说 PoS can reduce energy use compared with PoW，能否接受？",
      "按课上对照可以。这个判断限定在能耗一个维度，并没有许诺所有安全指标都变好。"
    ],
    "path": [
      "m-pow",
      18
    ],
    "rank": [
      "P2",
      16,
      "比较算力集中与权益集中可能带来的风险。"
    ]
  },
  {
    "id": "2-48",
    "n": 2,
    "i": 48,
    "s": "s6-1",
    "t": "测试网和水龙头",
    "q": "To create a stablecoin, we need to get test tokens from a faucet.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "要创建稳定币，必须从水龙头（faucet）领取测试代币。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "need 表示必须。Anvil 默认给本地账户预存测试 ETH，足以反驳“必须从水龙头领”的说法。实验里稳定币由合约按规则铸造，支付 Gas 的测试 ETH 另记。",
    "caution": "",
    "notes": [
      "need to get test tokens",
      "need 把一种练习途径说成任何情况下都不可少的步骤。找一个不用它的完整例子。",
      [
        "用公共测试网时的确常先领取测试 ETH 来付 Gas，但这一步对应那个环境的费用来源，不决定稳定币能否被创建。",
        "本地 Anvil 预备了测试账户与余额，足以进行本地练习。Lab 中另有模拟抵押币和 sUSD，各有单独的用途。"
      ],
      "Alice 领到了测试 ETH，是否说明她已经拥有 100 sUSD？",
      "没有。测试 ETH 用于付 Gas。Lab 1 里还要有 mUSDC、完成授权与存款，金库才按规则请求铸造 sUSD。"
    ],
    "path": [
      "m-env",
      3
    ],
    "rank": [
      "P3",
      17,
      "分别说明本地链和公共测试链如何准备实验资金。"
    ]
  },
  {
    "id": "2-49",
    "n": 2,
    "i": 49,
    "s": "s4-5",
    "t": "故障阈值",
    "q": "Consensus algorithms like PBFT (Practical Byzantine Fault Tolerance) can tolerate up to approximately one-half of the participants being dishonest.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "像 PBFT（实用拜占庭容错）这样的共识算法，最多可容忍大约一半的参与者不诚实。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "经典 PBFT 的人数条件是 n ≥ 3f + 1，n 是总人数，f 是要容忍的故障人数。7 人最多保证容忍 2 人故障，比例严格低于三分之一，达不到一半。",
    "caution": "",
    "notes": [
      "approximately one-half",
      "已知故障数 f，最低总人数是 3f + 1。已知总人数 n，求最多可容忍多少人时才需要向下取整。",
      [
        "约一半让人联想到简单多数表决。拜占庭故障者可能向不同人发送冲突消息，经典 PBFT 的容错条件更严格。",
        "用 7 人检查，若要容忍 3 人，至少需要 10 人。7 人仅达到 2 人的保证门槛，不能按半数计算。"
      ],
      "总人数从 6 改为 7，可保证容忍的故障人数为什么会增加？",
      "f 最多为 ⌊(n−1)/3⌋。6 人得到 ⌊5/3⌋ = 1，7 人得到 ⌊6/3⌋ = 2。符号 ⌊ ⌋ 表示向下取整。"
    ],
    "path": [
      "m-threshold",
      6
    ],
    "rank": [
      "P1",
      18,
      "先判断题干比例，再用课堂口信模型练人数互算。",
      "换算有较强提示。还要到 4.4 亲手填向量表。"
    ]
  },
  {
    "id": "2-50",
    "n": 2,
    "i": 50,
    "s": "s3-4",
    "t": "EIP 与 ERC",
    "q": "The ERC-721 standard is used for deploying NFTs (Non-Fungible Tokens) on the Ethereum blockchain.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "ERC-721 标准用于部署 NFT（非同质化代币）。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "ERC-721 用 token ID 区分每一枚代币，就像每张有独立编号的证书。和它对照，ERC-20 关注同类代币的余额。",
    "caution": "",
    "notes": [
      "ERC-721",
      "遇到 NFT 先找“能否分别指定某一件”这条线索。",
      [
        "同一合约里，编号 8 和编号 9 可以分别属于不同地址。ERC-721 能按编号记录和查询这层归属。",
        "还有其他标准也能表示独特资产，这不妨碍 ERC-721 用于 NFT。题目说 is used，没有说 only。"
      ],
      "只告诉你 Alice 拥有两张票，能判断她是否拥有 8 号票吗？",
      "不能。数量只能回答有几张。要查具体编号的所有者，例如在该 ERC-721 合约中查 ownerOf(8)。"
    ],
    "path": [
      "m-token",
      0
    ],
    "rank": [
      "P2",
      13,
      "用两张同价、不同编号的票解释如何核对归属。"
    ]
  },
  {
    "id": "2-51",
    "n": 2,
    "i": 51,
    "s": "s6-2",
    "t": "Foundry 工具",
    "q": "Foundryup is an installer for a toolkit used in the creation of stablecoins.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "Foundryup 是一个安装器，用来安装创建稳定币时会用到的工具套件。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "foundryup 负责安装或更新 Foundry。实验再用套件中的 Forge 编译、测试与部署合约，Cast 和链交互，Anvil 运行本地节点。",
    "caution": "",
    "notes": [
      "installer",
      "看词尾，installer 是把工具准备好的安装程序。题目并没有说它亲自发行了币。",
      [
        "先用 foundryup 准备或更新工具套件，再用其中的工具处理实验项目。它在整个流程中承担安装这一步。",
        "它确实不能替你编写合约，但题目只要求它能安装会被用到的工具，不能据此否定题干。"
      ],
      "已经安装完工具，想运行 Solidity 测试，应再调用 foundryup 吗？",
      "运行 forge test。安装工具和执行项目测试是两个阶段。"
    ],
    "path": [
      "m-tools",
      7
    ],
    "rank": [
      "P3",
      17,
      "区分准备开发环境、编译合约和部署项目三个阶段。",
      "安装脚本的内部细节可后看，工具用途仍需分清。"
    ]
  },
  {
    "id": "2-52",
    "n": 2,
    "i": 52,
    "s": "s6-5",
    "t": "Shell 和 Makefile",
    "q": "The shell in Linux systems is only limited to bash.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "Linux 系统中的 Shell 仅限于 Bash。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "Shell 是命令解释器的统称。Bash 是其中一种，zsh、fish 等也能承担这项工作，因此 only（仅限）不成立。",
    "caution": "",
    "notes": [
      "only limited to bash",
      "区分一个类别和其中一个具体产品。就像浏览器有多种实现。",
      [
        "课堂脚本以 Bash 为例，只能证明 Bash 属于 Shell。某台电脑默认使用它，也不能证明 Linux 只允许这一种。",
        "只举出另一种命令解释器就能反驳 only。例如 zsh 也能解释用户输入并启动命令。"
      ],
      "脚本首行写 #!/bin/bash，对直接执行这个文件有什么提示？",
      "它指定了这个脚本要用的解释器路径。它没有要求系统里的其他脚本也都必须使用 Bash。"
    ],
    "path": [
      "m-shell",
      2
    ],
    "rank": [
      "P3",
      17,
      "辨别命令解释器这一类别和具体实现的关系。"
    ]
  },
  {
    "id": "2-53",
    "n": 2,
    "i": 53,
    "s": "s6-5",
    "t": "Shell 和 Makefile",
    "q": "Scripts in shell programming can only run sequential commands without any loops.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "Shell 脚本只能顺序执行命令，无法使用任何循环。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "Shell 支持 while 和 for 循环，也能做条件判断。例如重复执行一段命令直到条件不成立，就已经反驳了 without any loops。",
    "caution": "",
    "notes": [
      "without any loops",
      "写在纸上的行有顺序，但运行时可以按条件跳回前面的行。",
      [
        "从上往下读代码不代表每一行只能执行一次。碰到循环，程序可以回到条件判断处再做一轮。",
        "while 可以在条件成立时反复执行，for 可以依次处理多项。任意一种都足以推翻题干。"
      ],
      "a 初值 0，每轮先打印再加 1，当 a 不小于 3 时停止。最后打印的是 2 还是 3？",
      "2。输出为 0、1、2。变量增加至 3 后，下一次条件检查失败，不再执行打印。"
    ],
    "path": [
      "t-loop",
      2
    ],
    "rank": [
      "P2",
      17,
      "手抄一段脚本的执行顺序，标出何时返回条件判断。"
    ]
  },
  {
    "id": "2-54",
    "n": 2,
    "i": 54,
    "s": "s6-2",
    "t": "Foundry 工具",
    "q": "Anvil generates pre-funded accounts automatically when running a local node.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "Anvil 在运行本地节点时会自动生成预先存有资金的账户。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "pre-funded 表示已经预存资金。Anvil 默认创建一批有测试 ETH 的本地账户，方便直接练习部署和调用，余额仅属于这条本地测试链。",
    "caution": "",
    "notes": [
      "pre-funded accounts",
      "pre 表示提前。想想启动本地练习链后，第一笔部署的手续费从哪里扣。",
      [
        "Anvil 默认在练习链的初始状态中给开发账户记入测试余额，因此可以直接模拟需要 Gas 的操作。",
        "公共测试网的领币流程不能直接套到本地链上。没有访问水龙头，仍可能有本地余额。"
      ],
      "将同一个地址切换到 Sepolia，会自动出现 Anvil 那笔余额吗？",
      "不会。地址可以相同，链上的余额记录分别独立。查询时要同时确认网络和地址。"
    ],
    "path": [
      "m-env",
      8
    ],
    "rank": [
      "P2",
      17,
      "查看本地链启动记录，说明第一笔交易的费用从哪来。"
    ]
  },
  {
    "id": "2-55",
    "n": 2,
    "i": 55,
    "s": "s4-3",
    "t": "匿名与不可关联",
    "q": "Using mixer, it is impossible for the law enforcement units to trace where the money goes.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "使用混币器后，执法机构就不可能追踪到资金去向。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "关键在 impossible（不可能）。混币有助于降低交易之间的可关联性，但公开账本仍可能留下线索。把这句和第 39 题的 can enhance 放在一起记。",
    "caution": "",
    "notes": [
      "impossible",
      "判断题中“更难”和“绝对做不到”需要不同强度的证据。",
      [
        "配对难度上升只能说明某些线索减少。看不到直接对应关系，不能证明今后永远无法从其他信息核实。",
        "公开记录还可能与其他已知资料相互印证，因此无法由混币这一项条件推出任何人都不可能追踪。"
      ],
      "卷二第 39 题说 can enhance，这里说 impossible，两题答案为什么不同？",
      "前者只要求隐私有改善的可能，后者要求追踪在所有情况下都不可能。前者成立并不推出后者。"
    ],
    "path": [
      "m-privacy",
      20
    ],
    "rank": [
      "P2",
      14,
      "区分识别交易参与人和追踪资金流向所需的证据。"
    ]
  },
  {
    "id": "2-56",
    "n": 2,
    "i": 56,
    "s": "s6-5",
    "t": "Shell 和 Makefile",
    "q": "export PATH=\"$PATH:$HOME/foundry/bin\" sets directories for executable programs based on what originally stored in the environment variable PATH and add one more directory to it.",
    "o": [
      "True",
      "False"
    ],
    "a": 0,
    "zh": "export PATH=\"$PATH:$HOME/foundry/bin\" 会以环境变量 PATH 原有的内容为基础，再加入一个可执行程序的搜索目录。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "右侧的 $PATH 展开为旧目录列表，冒号分隔目录，后面追加 $HOME/foundry/bin。export 使之后启动的子进程也能继承这个变量。",
    "caution": "题目考追加目录的语义。原题写 foundry/bin，指南的安装示例是 .foundry/bin，少一个点就可能指向不同目录。",
    "notes": [
      "$PATH:$HOME/foundry/bin",
      "先读等号右边，再看左边写回哪里。冒号把两个目录项隔开。",
      [
        "旧列表出现在右边最前面，因此原有搜索位置得到保留。后面的新路径排在它们之后，子进程也能收到更新的变量。",
        "如果右侧只有新路径，才会覆盖原列表。目录是否实际存在是另一个问题，不影响这条语句在拼接列表。"
      ],
      "旧 PATH 是 /bin，HOME 是 /home/lee。按题目原文，写回的值是什么？",
      "/bin:/home/lee/foundry/bin。变量名替换为各自的值，原题中 foundry 前没有点，不能自己补上。"
    ],
    "path": [
      "m-path",
      2
    ],
    "rank": [
      "P0",
      17,
      "代入原来的 PATH 和 HOME，逐段解释命令改变了什么。",
      "老师明确会考程序理解。用这条命令练读语句，换一个路径再试。"
    ]
  },
  {
    "id": "2-57",
    "n": 2,
    "i": 57,
    "s": "s6-2",
    "t": "Foundry 工具",
    "q": "The command \"forge\" in Foundry is used exclusively for running tests in the development environment.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "在开发环境中，Foundry 的 forge 命令专门用于运行测试，没有其他用途。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "exclusively 把用途限定成了“只能测试”。forge test 只是一个子命令，Forge 还可以编译、调试和部署合约。",
    "caution": "",
    "notes": [
      "exclusively",
      "把命令名 forge 和子命令 test 分开读。题目限定的是整个工具的用途。",
      [
        "forge test 的确会运行测试。但从一个子命令能做什么，不能推出整个工具只能做这一件事。",
        "例如 forge build 可以编译项目。一个不属于运行测试的明确用途，就能推翻 exclusively。"
      ],
      "我想在终端试一小段 Solidity 表达式，和想启动一条本地开发链，分别选什么？",
      "前者用 Chisel 交互尝试表达式，后者用 Anvil 启动本地节点。再把 Forge 和 Cast 的分工各说一句。"
    ],
    "path": [
      "t-foundry",
      7
    ],
    "rank": [
      "P2",
      17,
      "举出实验里用过的子命令，分别说明运行后能看到什么。"
    ]
  },
  {
    "id": "2-58",
    "n": 2,
    "i": 58,
    "s": "s6-2",
    "t": "Foundry 工具",
    "q": "A stablecoin can be deployed using the command 'make anvil' as specified in the Makefile.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "根据实验的 Makefile，可以用命令 make anvil 部署稳定币。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "看 Lab 1 的 Makefile。make anvil 找到 anvil 这一项，只运行本地链节点。部署另有 deploy-anvil 这一项，它会调用 Forge 执行部署脚本。先有能接收交易的链，再把合约放上去。",
    "caution": "这里按课程仓库的 Makefile 判断。其他项目可以给同名目标安排不同的动作。",
    "notes": [
      "make anvil",
      "把本地链想成一本新开的账本，先问命令执行后账本中有没有多出这份合约。",
      [
        "看到节点的连接地址和开发账户，只能证明练习链已经启动。即使账户有测试 ETH，链上也未必存在稳定币合约。",
        "在这份 Makefile 里，启动节点和运行部署脚本分别对应两个目标。只做第一步，没有发出本次部署所需的交易。"
      ],
      "同学展示了本地节点的连接地址和十个开发账户。你还想看到什么，才能确认本次稳定币合约已部署？",
      "先看部署交易是否成功、生成的稳定币合约地址是什么，再连接同一条链，核对该地址上是否有合约代码，或读取预期的代币名称。开发账户的地址不能代替合约地址。"
    ],
    "path": [
      "m-runanvil",
      7
    ],
    "rank": [
      "P2",
      17,
      "对照实验输出，区分节点启动、合约部署和部署后核验。",
      "课堂还提示了 Foundry 四个工具和部署后的三个合约地址，分别见闭卷练习 07、08。"
    ],
    "added": true
  },
  {
    "id": "2-59",
    "n": 2,
    "i": 59,
    "s": "s3-4",
    "t": "EIP 与 ERC",
    "q": "ERC-777 is the only standard for fungible token contracts in Ethereum-based applications.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "ERC-777 是以太坊应用中同质化代币合约的唯一标准。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "fungible 指同类单位可以互换。比如同一合约发行的 1 枚 sUSD 和另一枚 sUSD，记账时通常只看数量。课上用 ERC-20 就能表示这类代币，这一个例子足以检验 only。",
    "caution": "题干问同质化标准是否只有一个。无需背 ERC-777 的接口细节，也不能因为题干错误就把 ERC-777 归到 NFT 一类。",
    "notes": [
      "the only standard",
      "把 only 圈出来，试着从实验里找第二个满足同样用途的标准。",
      [
        "要选 True，必须排除其他同质化代币标准。仅仅知道 ERC-777 能用于同质化代币，还没有证明它是唯一选择。",
        "Lab 1 的 SimpleStablecoin 继承 ERC20，依然可以按余额记录 sUSD。既然 ERC-20 也能做到，唯一性就被反例推翻。"
      ],
      "同一场演出的 8 号座位票和 9 号座位票卖同样的价钱。只记录某人有两张票，是否足以安排座位？",
      "不够。两张票即使同价，也要知道各自对应哪个座位。课堂中的 ERC-721 可用 token ID 区分每张票，ERC-20 则主要记录每个地址的可互换数量。"
    ],
    "path": [
      "m-onlyerc",
      0
    ],
    "rank": [
      "P2",
      13,
      "用同类单位是否可互换来判断代币标准的用途。",
      "课堂强调的是 ERC-20 与 ERC-721 的接口差异，另一个标准在这题中用于检验 only。"
    ],
    "added": true
  },
  {
    "id": "2-60",
    "n": 2,
    "i": 60,
    "s": "s6-5",
    "t": "Shell 和 Makefile",
    "q": "For the command chmod, if we set the parameter to 444, then the user can execute the corresponding file.",
    "o": [
      "True",
      "False"
    ],
    "a": 1,
    "zh": "使用 chmod 命令把权限参数设为 444 后，用户就可以执行对应文件。",
    "zo": [
      "正确",
      "错误"
    ],
    "why": "把 444 拆成文件所有者、同组用户、其他人三格。每格中读是 4、写是 2、执行是 1。单独一个 4 只包含读权限，所以三格写成 r-- / r-- / r--，都没有执行位 x。",
    "caution": "按普通文件的直接执行权限判断。用解释器读取可读脚本，例如 bash demo.sh，与直接执行 ./demo.sh 的权限检查不同。",
    "notes": [
      "parameter to 444",
      "先把三个数字分别翻成权限字母，再检查题目指定的动作需要哪一位。",
      [
        "能打开文件查看内容只说明有 r。直接执行文件还要看 x，三个 4 不能加在一起当作某一个人的权限。",
        "444 的每一组都只有 4，没有代表执行的 1。即使是文件所有者，单凭这组权限也不能直接运行它。"
      ],
      "若改成 chmod 744 demo.sh，只看普通文件的权限位，文件所有者和同组的其他用户分别能做什么？",
      "7 = 4 + 2 + 1，所有者可读、可写、可执行。后两格都是 4，同组其他用户和其余人都只能读。与 444 相比，只改了第一格。"
    ],
    "path": [
      "m-perm444",
      2
    ],
    "rank": [
      "P2",
      17,
      "把三位数字分别展开，判断不同用户各能执行哪些操作。",
      "整理稿第 17 页直接对照 755 与 444。还可换一个权限值自己推算。"
    ],
    "added": true
  }
];
