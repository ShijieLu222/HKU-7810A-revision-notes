;(function registerCalculationTools() {
  const flow = (items, edges) => ({type:'flow', items, edges})
  const table = (headers, rows, focus) => ({type:'table', headers, rows, ...(focus == null ? {} : {focus})})
  const split = (items, unit) => ({type:'split', items, unit})
  const round = (n, places=2) => Number(n.toFixed(places))
  const options = (right, other, where) => {
    const choices = other.slice()
    choices.splice(where % (choices.length+1), 0, right)
    return {answer:right, choices}
  }
  const eth = fee => round(fee / 1e9, 8)
  const gas = {
    id:'gas', rank:'P1', title:'Gas 费用分拆', en:'Gas fees & fee cap', section:'3.2', link:'t-gas',
    brief:'看上限能否覆盖基础费，算销毁额、小费和总支出。',
    formulas:[
      '单价上限 < 基础单价 → 本区块不能收录',
      '过了门槛，实际小费单价 = min(小费上限，单价上限 − 基础单价)',
      '手续费 = 实际用量 × (基础单价 + 实际小费单价)',
      '1 ETH = 10⁹ gwei'
    ],
    trap:'Gas limit 限制用量，max fee per gas 限制单价。手续费只乘实际计费用量，最后才加转账本金。',
    make(pick) {
      const used = pick('预计用量（Gas）',[21000,30000,42000,48000,60000,80000])
      const base = pick('基础单价（gwei）',[10,8,12,15,18,20])
      const maxTip = pick('小费上限（gwei）',[2,1,3,4,5])
      const cap = pick('单价上限（gwei）',[15,11,9,10,12,18,20,22,25])
      const limit = used<=50000 ? 50000 : 100000
      const prompt = `Alice 想给 Bob 转 1 ETH。用量上限是 ${fmt(limit)} Gas，预计用 ${fmt(used)} Gas。每用 1 Gas，必须支付的基础费是 ${base} gwei，Alice 最多愿意给 ${maxTip} gwei 小费，两项合计最多愿付 ${cap} gwei。只看本区块的价格条件，报价够吗？若够，假设交易被收录、执行成功，用量与预计一致。Bob 能收到多少，Alice 一共付多少？`
      const guide = {
        intro:'像算电费一样，先分清用了多少和每单位多少钱。再把手续费与转给对方的钱分开记。',
        glossary:[
          ['Gas / Gas used',`Gas 计量执行交易的工作量。Gas used 是实际用量，本题若成功就按预计的 ${fmt(used)} Gas 算。`],
          ['Gas limit',`题干另设用量上限 ${fmt(limit)} Gas。上限由发起人设置，不能从用量推算。没用完的部分不收费。`],
          ['ETH 与 gwei','都是以太币的金额单位。1 ETH = 10⁹ gwei，10⁹ 表示 9 个 10 连乘，等于 1,000,000,000。'],
          ['gwei / Gas','斜线读“每”。这是做一单位工作的价钱，乘用量后才得到整笔金额。'],
          ['base fee',`本区块规定的基础单价，每 Gas 要 ${base} gwei。这部分费用会被销毁。`],
          ['max priority fee',`每 Gas 最多给 ${maxTip} gwei 小费，实际小费给打包交易的区块提议者。`],
          ['max fee',`每 Gas 的总单价上限是 ${cap} gwei，小费也要从这个额度里出。`],
          ['< 和 ≥','< 表示小于，≥ 表示大于或等于。总单价上限刚好等于基础单价也够过门槛，此时小费只能是 0。'],
          ['min(…)','两项限制都要满足，取括号里较小的数。相等时取共同的数。']
        ]
      }
      const room = cap-base
      const quote = table(['每 Gas','金额（gwei）','看什么'],[
        ['总单价上限',cap,'最多愿意付'],
        ['基础单价',base,'必须先付'],
        ['剩余空间',room,room<0?'连基础费都不够':'可用于小费']
      ],2)
      if (room<0) {
        const full=base+maxTip, fee=used*full
        return {prompt,...guide,origins:[
          `题干说每 Gas 合计最多付 ${cap} gwei，其中必须先付 ${base} gwei。用这两个单价比较，暂时不用工作量。`,
          `第 1 步已经判定本区块未收录。题干的 ${fmt(used)} Gas 和 1 ETH 都只是计划，两项在这一块都没有发生。`,
          `改报价时保留题干的基础单价 ${base} 和小费上限 ${maxTip}，两者的单位都是 gwei / Gas。只改原来的总单价上限 ${cap}。`,
          `第 3 步给出新单价 ${full} gwei / Gas。假设改价后成功，题干的预计用量 ${fmt(used)} Gas 就是本次实际用量。`
        ],steps:[
          {
            title:'先过本区块的门槛',
            why:`单价上限覆盖基础费和小费两部分。即使不给小费，${cap} 也不够付基础费 ${base}，差了 ${base-cap} gwei。交易只能等待条件变化。差额不能当作负小费。`,
            math:`可留给小费的空间 = ${cap} − ${base} = ${room} gwei / Gas，小于 0，不能收录`,
            ask:'只看本区块的价格条件，这笔交易能收录吗？',
            ...options('不能',['能'],cap),
            hint:'先把小费放到一边，比较单价上限和基础单价。',visual:quote
          },
          {
            title:'核对这一块的账',
            why:`这笔交易还未进入区块，没有执行。${fmt(used)} 是估计工作量。Bob 还没收到转账，Alice 也无需为这笔交易在这一块付费。若另一笔交易已收录、执行后回滚，它用过的 Gas 仍需付费。`,
            math:'本区块内 Alice 的支出 = 转账 0 ETH + 手续费 0 ETH = 0 ETH',
            ask:'只看这一个区块，Alice 因这笔交易共减少多少 ETH？',answer:0,unit:'ETH',
            hint:'要先有实际执行，才能按用量收费。转出的本金也要看交易有没有发生。',
            visual:flow([['Alice 报价',cap+' gwei'],['本区块','未收录'],['余额变化','双方均为 0']],['低于门槛','未执行'])
          },
          {
            title:'换成能给足小费的报价',
            why:`现在另做一个假设，区块基础费仍为 ${base}。要让提议者每 Gas 拿足 ${maxTip}，报价要给两项都留足空间。上限若只提高到 ${base}，最多只能给 0 小费。`,
            math:`${base} + ${maxTip} = ${full} gwei / Gas`,
            ask:'基础单价不变，想给足原定最高小费，总单价上限至少要设为多少？',answer:full,unit:'gwei / Gas',
            hint:'先填基础单价，再加上希望付出的小费单价。',
            visual:split([['基础单价',base],['小费单价',maxTip]],'gwei / Gas')
          },
          {
            title:'按新报价重新结算',
            why:`每用 1 Gas 都付一次单价，所以用乘法。拆开算也一样，销毁 ${fmt(used)} × ${base} = ${fmt(used*base)} gwei，提议者收到 ${fmt(used)} × ${maxTip} = ${fmt(used*maxTip)} gwei。两笔合计除以十亿得 ${fmt(eth(fee))} ETH，另付给 Bob 的 1 ETH 只在算总支出时加上。`,
            math:`${fmt(used)} Gas × ${full} gwei / Gas = ${fmt(fee)} gwei`,
            ask:`假设改完报价后已成功执行，按原预计用量支付多少 gwei 手续费？`,answer:fee,unit:'gwei',
            hint:'这里求的仅是手续费。用新单价乘实际用量。',
            visual:split([['销毁',used*base],['提议者',used*maxTip]],'gwei')
          }
        ],takeaway:`原报价 ${cap} 低于 ${base}，本区块未转账也未收费。新上限 ${full} 时若成功执行，Bob 收 1 ETH，Alice 共付 ${fmt(1+eth(fee))} ETH。两种情形分开记账。`}
      }
      const tip=Math.min(maxTip,room), price=base+tip
      const burn=used*base, reward=used*tip, fee=burn+reward
      return {prompt,...guide,origins:[
        `题干给出每 Gas 的总上限 ${cap} gwei、基础费 ${base} gwei 和小费上限 ${maxTip} gwei。先看总上限扣掉基础费还剩多少。`,
        `按题设成功执行，实际用 ${fmt(used)} Gas，基础单价每 Gas 为 ${base} gwei。图中未用额度是 ${fmt(limit)} − ${fmt(used)} = ${fmt(limit-used)} Gas。`,
        `沿用题干的 ${fmt(used)} Gas，单价换成第 1 步算出的实际小费 ${tip} gwei / Gas。`,
        `第 2 步得到销毁额 ${fmt(burn)} gwei，第 3 步得到小费 ${fmt(reward)} gwei，两者都是整笔交易的金额。`,
        `第 4 步的 ${fmt(fee)} 是整笔手续费，以 gwei 表示。10⁹ 来自固定单位换算，表示 1 ETH 里有多少个 gwei。`,
        `题干首句的 1 ETH 是转账本金，第 5 步的 ${fmt(eth(fee))} ETH 是手续费。表里两笔分项分别用第 2 步和第 3 步的金额除以 10⁹。`
      ],steps:[
        {
          title:'看小费能给多少',
            why:`小费既不能突破总上限，也不能突破自己的上限，所以取两个数中较小的那个。${room===0?'基础费恰好用完全部空间。本题假定这种零小费交易也获收录。':room<maxTip?`愿意给 ${maxTip}，可总价只容得下 ${room}。`:`即使还有 ${room} 的空间，也只能给到约定的小费上限 ${maxTip}。`}`,
          math:`${cap} − ${base} = ${room} ≥ 0，价格过关。实际小费单价 = min(${maxTip}, ${room}) = ${tip} gwei / Gas`,
          ask:'按本题上限，每单位 Gas 实际付多少小费？',answer:tip,unit:'gwei / Gas',
          hint:'从总价上限扣掉基础单价，再与愿意给的小费上限比较。',visual:quote
        },
        {
          title:'算基础费销毁额',
          why:`Gas 像电表记录的用量，gwei / Gas 像每度电的单价。只用了 ${fmt(used)}，就按这部分计费。基础费部分从流通中移除，不会进 Bob 或提议者的账户。`,
          math:`${fmt(used)} Gas × ${base} gwei / Gas = ${fmt(burn)} gwei`,
          ask:'交易成功后销毁的基础费是多少 gwei？',answer:burn,unit:'gwei',
          hint:'把实际工作量乘以基础单价。不要用 Gas limit。',
          visual:split([['计费用量',used],['未用额度',limit-used]],'Gas')
        },
        {
          title:'算区块提议者的小费',
          why:`基础费和小费都按同一份实际工作量计算。上一步只算了销毁额，这一步只乘实际小费单价 ${tip}。${tip<maxTip?'直接乘原先的小费上限会高估这笔收入。':'这次能给足原定小费。'}`,
          math:`${fmt(used)} Gas × ${tip} gwei / Gas = ${fmt(reward)} gwei`,
          ask:'本题中区块提议者一共收到多少 gwei 小费？',answer:reward,unit:'gwei',
          hint:'回到第一步，把算出的小费单价乘用量。',
          visual:flow([['实际用量',fmt(used)],['小费单价',tip],['提议者所得',fmt(reward)+' gwei']],['×','='])
        },
        {
          title:'把两笔费用合起来',
          why:`Alice 承担销毁额和提议者小费。也可以先合并单价，${base} + ${tip} = ${price}，再乘以 ${fmt(used)}，两种算法必须相等。`,
          math:`${fmt(burn)} + ${fmt(reward)} = ${fmt(fee)} gwei`,
          ask:'只算这一笔的手续费，共多少 gwei？',answer:fee,unit:'gwei',
          hint:'把销毁的部分与提议者得到的部分相加，先保留原单位。',
          visual:split([['基础费销毁',burn],['提议者小费',reward]],'gwei')
        },
        {
          title:'把 gwei 换成 ETH',
          why:`1 ETH 包含十亿个 gwei。换成更大的单位时数字会变小。把 ${fmt(fee)} 的小数点向左移九位，不够的地方补零。`,
          math:`${fmt(fee)} ÷ 1,000,000,000 = ${fmt(eth(fee))} ETH`,
          ask:'刚才的手续费折合多少 ETH？',answer:eth(fee),unit:'ETH',
          hint:'从小单位换到大单位，除以每个大单位所含的小单位数。这里是十亿。',
          visual:flow([['手续费',fmt(fee)+' gwei'],['换算', '10⁹'],['折合',fmt(eth(fee))+' ETH']],['÷','='])
        },
        {
          title:'核对双方余额',
          why:`Bob 收的是 Alice 约定转给他的 1 ETH。手续费由 Alice 另外承担。此时本金和手续费都以 ETH 表示，才可以相加。`,
          math:`1 + ${fmt(eth(fee))} = ${fmt(1+eth(fee))} ETH`,
          ask:'把本金也算上，Alice 的账户共减少多少 ETH？',answer:round(1+eth(fee),8),unit:'ETH',
          hint:'收款额加上前一步已经换成 ETH 的手续费。',
          visual:table(['去向','ETH'],[['Bob',1],['销毁',eth(burn)],['区块提议者',eth(reward)],['Alice 总支出',fmt(1+eth(fee))]],3)
        }
      ],takeaway:`用实际单价 ${price} × ${fmt(used)} 可复核手续费 ${fmt(fee)} gwei。Alice 付 ${fmt(1+eth(fee))} ETH，Bob 收 1 ETH，两者相差的正是手续费。`}
    }
  }
  const bits = {
    id:'bits',rank:'P1',title:'BIP-39 助记词长度',en:'Entropy & checksum',section:'5.2',link:'t-bits',
    brief:'给熵算词数，给词数倒推校验位和原始熵。',
    formulas:['标准词表有 2,048 = 2¹¹ 个词','校验位数 CS = 原始熵位数 ENT ÷ 32','词数 = (ENT + CS) ÷ 11','反推 CS = 词数 × 11 ÷ (32 + 1)'],
    trap:'先看给的是随机位数、总位数还是词数。校验位也参与分组，不能把后续生成的 512 位种子当作原始熵。',
    make(pick) {
      const ent=pick('甲 · 原始熵（位）',[224,128,160,192,256])
      const words=pick('乙 · 已知词数',[24,12,15,18,21])
      const cs=ent/32, total=ent+cs, count=total/11
      const bTotal=words*11, bCS=bTotal/33, bEnt=bTotal-bCS
      return {
        intro:'把随机数据和校验位看成两段纸带。甲先拼起来再切成词，乙把词还原成整条纸带再去掉校验部分。',
        glossary:[
          ['BIP-39','把一串随机数据编码成一组助记词的标准。2,048 是可选的词总数，与一组助记词里实际有几个词不同。'],
          ['bit（位）','一位只能是 0 或 1。位宽是用多少位表示一个编号。2 的右上角写几，就把几个 2 连乘。'],
          ['ENT（entropy）',`原始随机数据的长度，单位是位。甲给了 ${ent} 位，乙需要反推这个量。`],
          ['CS（checksum）','校验部分的长度，单位也是位。标准规定每 32 位原始数据配 1 位校验，32 是给定规则。'],
          ['SHA-256','一种把数据算成 256 位摘要的方法。取摘要最前面的若干位用作校验，本题只算需要取几位。']
        ],
        origins:[
          '2,048 是给定词表的大小。每个位置可填 0 或 1，所以每多一位，组合数乘 2。',
          `甲题直接给出 ENT = ${ent} 位。32 来自 BIP-39 的校验规则，与编号需要的位数无关。`,
          `甲的原始部分有 ${ent} 位，第 2 步算出还应附加 ${cs} 位校验。`,
          `第 3 步得到总长 ${total} 位，第 1 步得出每个词占 11 位。最后一组里有第 2 步算出的 ${cs} 位校验。`,
          `从这里开始单独看乙。${words} 是题给词数，11 是第 1 步的位宽。每 32 位原始数据配 1 位校验，所以 33 = 32 + 1。`,
          `乙的第 5 步给出了两个长度，全部 ${bTotal} 位，其中校验 ${bCS} 位。甲的 ${ent} 位在这里不用。`
        ],
        prompt:`两道独立的 BIP-39 题共用一张 2,048 词的标准词表。甲给 ${ent} 位随机数据，要补多少位校验，能分成多少词？乙给 ${words} 个词，反推用了多少位随机数据。只算长度，无需真实助记词。`,
        steps:[
          {
            title:'找每个词的位宽',
            why:'给每个词一个不重复的编号。1 位能写 0、1 两种编号，2 位能写 00、01、10、11 四种。继续翻倍，10 位只有 1,024 种，11 位才够。第一个编号是 0，所以最后一个是 2,048 − 1。',
            math:'2¹⁰ × 2 = 1,024 × 2 = 2,048。每词 11 位，编号从 0 到 2,047。',
            ask:'从标准词表里指定一个词，每组需要几位？',answer:11,unit:'位',
            hint:'从两种可能开始，连续乘 2，看看几次能达到词表大小。',
            visual:table(['位数','可表示的编号','组合数'],[[1,'0–1',2],[4,'0–15',16],[10,'0–1,023',1024],[11,'0–2,047',2048]],3)
          },
          {
            title:'甲 · 先算校验长度',
            why:`先数 ${ent} 位里有几份 32 位，每份对应 1 位校验。于是只要从 SHA-256 摘要开头取 ${cs} 位。求长度时无须算出摘要内容。`,
            math:`CS = ${ent} ÷ 32 = ${cs} 位`,
            ask:'甲需要补上的校验部分有多少位？',answer:cs,unit:'位',
            hint:'用原始随机串的长度除以 32，先不管词表大小。',
            visual:flow([['熵 ENT',ent+' 位'],['每份', '32 位'],['校验 CS',cs+' 位']],['÷','='])
          },
          {
            title:'甲 · 合成待分组的串',
            why:`把 ${cs} 位校验接在 ${ent} 位原串的最右边。校验由原串决定，用于发现部分抄写错误，原来的随机位一个也没被替换。`,
            math:`${ent} + ${cs} = ${total} 位`,
            ask:'甲在切分之前，一共有多少位？',answer:total,unit:'位',
            hint:'保留全部原始位，再把上一问的校验接在后面。',
            visual:split([['原始随机位',ent],['末尾校验',cs]],'位')
          },
          {
            title:'甲 · 按位宽切分',
            why:`从左到右每 11 位切一组，每组查出一个词，所以用总长除以每组位数。前 ${count-1} 组用掉 ${count-1} × 11 = ${(count-1)*11} 位，最后一组由 11 − ${cs} = ${11-cs} 位原始数据和 ${cs} 位校验组成。`,
            math:`${total} ÷ 11 = ${count} 个词`,
            ask:'甲最终得到多少个助记词？',answer:count,unit:'个词',
            hint:'把合成后的总长度除以第一步找到的位宽。',
            visual:table(['甲的分组','原始位','校验位','合计'],[[`前 ${count-1} 组`,(count-1)*11,0,(count-1)*11],['最后一组',11-cs,cs,11],['全部',ent,cs,total]],1)
          },
          {
            title:'乙 · 从词数找回校验',
            why:'1 位校验对应 32 位原始数据，在合计 33 位里占 1 位。乙由词数换出的总长已经含校验，所以除以 33。只有已知纯随机部分时才除以 32。这里按比例算，校验位仍都放在末尾。',
            math:`${words} × 11 = ${bTotal} 位，${bTotal} ÷ 33 = ${bCS} 位`,
            ask:`乙的 ${words} 词里共含多少位校验？`,answer:bCS,unit:'位',
            hint:'先把词数转成总位数。每 32 位原始数据连同 1 位校验，共占几位？',
            visual:flow([['乙的词数',words],['总位数',bTotal],['校验位',bCS]],['× 11','÷ 33'])
          },
          {
            title:'乙 · 取回随机位数',
            why:`总长度由原始和校验两部分相加得到，已知其中一部分，用减法就能找出另一部分。按规则复核，${bCS} 位校验对应 ${bCS} × 32 = ${bEnt} 位随机数据。`,
            math:`${bTotal} − ${bCS} = ${bEnt} 位`,
            ask:'乙在加校验之前，原始熵是多少位？',answer:bEnt,unit:'位',
            hint:'已知总长度和校验长度，两者相减。',
            visual:split([['乙的原始随机位',bEnt],['末尾校验',bCS]],'位')
          }
        ],
        takeaway:`甲从 ${ent} 位熵得到 ${count} 词。乙的 ${words} 词由 ${bEnt} 位熵和 ${bCS} 位校验组成。代回去验算，(${bEnt} + ${bCS}) ÷ 11 = ${words}。仅凭长度推不出具体单词。`
      }
    }
  }
  const vocab = 'angry badman cathy daddy flying highest ice jelly john mother mutual opposite payment quit rabbit zebra'.split(' ')
  const binary = (n,w) => n.toString(2).padStart(w,'0')
  const toy = {
    id:'toy',rank:'P1',title:'16 词小词表',en:'Binary word indices',section:'5.2',link:'t-bits',
    brief:'把校验接到最右边，按位权读出每个词的编号。',
    formulas:['位宽 k 满足 2ᵏ = 词表大小','组数 = (原始位数 + 指定校验位数) ÷ k','四位编号 = 左起各位依次乘 8、4、2、1 后相加'],
    trap:'这道纸笔题直接给了校验位，按题设拼接。编号从 0 开始。示例词串不能用于钱包。',
    make(pick) {
      const data=pick('原始值（十进制）',[111974,25,45473,65535,128054,169179,209718,238703,262143])
      const check=pick('校验值（十进制）',[1,0,2,3])
      const raw=binary(data,18), cs=binary(check,2), chunks=(raw+cs).match(/.{4}/g)
      const ids=chunks.map(x=>parseInt(x,2)), words=ids.map(i=>vocab[i])
      const sum=chunk=>[8,4,2,1].map((weight,i)=>chunk[i]+'×'+weight).join(' + ')
      const weights=(chunk)=>table(['从左数','该位','位权','计入编号'],[8,4,2,1].map((w,i)=>[i+1,chunk[i],w,Number(chunk[i])*w]))
      const tail=chunks[4]
      const wrong=i=>words.map((w,k)=>i===k?vocab[(ids[k]+1)%16]:w).join(' ')
      return {
        intro:'先确定几位能指向一个词，再把数字串分组。每组算出一个编号，按编号查一次词。',
        glossary:[
          ['二进制与十进制','二进制每位只写 0 或 1。十进制用 0 到 9，就是平常的写法。“自己改数”用十进制，题面会自动转换。'],
          ['原始位',`本题规定保留 18 位。十进制 ${fmt(data)} 变成二进制时反复除以 2，记下每次余数，商到 0 时倒着读余数，左边补 0 到 18 位。`],
          ['校验位',`本题直接给 2 位。十进制 0、1、2、3 分别写成 00、01、10、11，这次选的是 ${check}，对应 ${cs}。`],
          ['k（位宽）','每组里有几位。2ᵏ 表示把 k 个 2 连乘，因为每一位都有两种可能。'],
          ['位权','一个 1 放在不同位置代表的大小。二进制向左移一位，代表的数值翻倍。'],
          ['下标','词表给每个单词的编号。第一个词标 0，后面依次加 1。相同编号永远查同一个词。']
        ],
        origins:[
          '题干词表从 0 排到 15，含首尾共 15 − 0 + 1 = 16 个词。每个二进制位有两种写法。',
          `题干的原始串长 18 位，给定的校验串 ${cs} 长 2 位。第 1 步得出每组 4 位。`,
          `第 2 步最左一组是 ${chunks[0]}。最右位代表 1，依次向左翻倍得到 2、4、8，所以从左读的权重是 8、4、2、1。`,
          `第 2 步切出的第 2 至 4 组依次为 ${chunks.slice(1,4).join('、')}。每换一组，都从第 3 步的 8、4、2、1 重新开始算。`,
          `前 4 组共用掉 4 × 4 = 16 位。原始串剩 18 − 16 = 2 位，即 ${raw.slice(-2)}。再接题给的 ${cs}。`,
          `第 3 步得首个编号 ${ids[0]}，第 4 步得中间三个编号 ${ids.slice(1,4).join('、')}，第 5 步得末个编号 ${ids[4]}。用题干词表逐个查。`
        ],
        prompt:`用课件第 1 题的 16 词小词表，把 18 位原始数据和给定的 2 位校验变成词串。原始值 ${fmt(data)} 和校验值 ${check} 已经转成下方两行二进制。直接用这两行，开头的 0 也算一位。`,
        code:`原始位  ${raw}\n校验位  ${cs}\n\n`+Array.from({length:8},(_,i)=>`${String(i).padStart(2)} ${vocab[i].padEnd(9)}  ${String(i+8).padStart(2)} ${vocab[i+8]}`).join('\n'),
        steps:[
          {
            title:'由词表大小决定组宽',
            why:'每多用一位，能区分的词就多一倍。三位只能区分 8 个词。再加一位，0000 到 1111 正好能给表里的每个词分一个编号。',
            math:'2 × 2 × 2 × 2 = 16，乘了 4 个 2，所以 k = 4 位',
            ask:'这张 16 词的表，每组用几位刚好够？',answer:4,unit:'位',
            hint:'从 1 开始，连续翻倍，数一数几次能到 16。',
            visual:table(['位数','可编号的词数'],[[1,2],[2,4],[3,8],[4,16]],3)
          },
          {
            title:'先拼再切',
            why:`先把 ${cs} 接到 ${raw} 最右边，再从左往右每四位画一道竖线。每组都要占 4 位，所以总长度除以 4 才是组数。竖线只帮你看分组，不占位。`,
            math:`(18 + 2) ÷ 4 = 20 ÷ 4 = ${chunks.length} 组。${chunks.join(' | ')}`,
            ask:'包括校验位在内，能完整切成几组？',answer:chunks.length,unit:'组',
            hint:'把两段的长度相加，然后除以前一步的组宽。',
            visual:flow([['原始位',18],['校验位',2],['待分组',20]],['+','='])
          },
          {
            title:'把首组翻译成编号',
            why:`把每个 0 或 1 乘以所在位置的权重，0 会让这一项变成 0，1 则保留权重。加起来得到编号 ${ids[0]}，在词表里直接找数字 ${ids[0]} 旁的 ${words[0]}，不用再加 1。`,
            math:`${chunks[0]} → ${sum(chunks[0])} = ${ids[0]}`,
            ask:'第一组对应的十进制下标是多少？',answer:ids[0],
            hint:'只看最左边一组。把每一位下方的 8、4、2、1 与该位相乘，再加总。',
            visual:weights(chunks[0])
          },
          {
            title:'核对中间三组',
            why:`第二组按式子算。第三组 ${chunks[2]} 得 ${sum(chunks[2])} = ${ids[2]}。第四组 ${chunks[3]} 得 ${sum(chunks[3])} = ${ids[3]}。编号相同就保留相同的词。`,
            math:`${chunks[1]} → ${sum(chunks[1])} = ${ids[1]}`,
            ask:'第二组的十进制下标是多少？',answer:ids[1],
            hint:'跳过最左四位，取接下来的四位，仍按从左到右的位权计算。',
            visual:table(['组','四位','编号','单词'],[1,2,3].map(i=>[i+1,chunks[i],ids[i],words[i]]),0)
          },
          {
            title:'把最后一组单独放大',
            why:`末组的前两位来自原串，分别占 8 和 4。后两位来自校验，分别占 2 和 1。校验也参与编号计算，因此改校验值会改变最后一个词。查编号 ${ids[4]} 可得 ${words[4]}。`,
            math:`${tail} → ${sum(tail)} = ${ids[4]}`,
            ask:'最后一组的十进制下标是多少？',answer:ids[4],
            hint:'把原始数据末两位放在高位，两位校验放在低位。',
            visual:flow([['原串尾部',raw.slice(-2)],['校验',cs],['末组',tail],['编号',ids[4]]],['接上','合成','换算'])
          },
          {
            title:'按原顺序查词',
            why:'逐行用下标找词，每一个下标都要保留。可以把词串再查回二进制，验证最后两位与给定校验一致。',
            math:`${ids.join('、')} → ${words.join(' ')}`,
            ask:'哪一行是完整且顺序正确的词串？',...options(words.join(' '),[wrong(0),wrong(4)],data+check),
            hint:'先用首组下标排除一个选项，再用末组下标复核。',
            visual:table(['组','四位','编号','单词'],ids.map((id,i)=>[i+1,chunks[i],id,vocab[id]]),4)
          }
        ],
        takeaway:`五个下标依次是 ${ids.join('、')}。最后一个词 ${words[4]} 同时编码了原串末两位 ${raw.slice(-2)} 和校验 ${cs}。标准 BIP-39 才用 2,048 词表和每组 11 位。`
      }
    }
  }
  const cloud = {
    id:'cloud',rank:'P1',title:'Codespaces 额度',en:'Core-hours & GB-months',section:'6.5',link:'m-cloud',
    brief:'按开机时间计核时，按保留时间计存储。',
    formulas:['核时 = 每台核数 × 台数 × 同时开机小时','可开机小时 = 计算额度 ÷ 全部机器的总核数','存储用量 = 总容量 × (保留小时 ÷ 当月小时)','可保留小时 = 存储额度 × 当月小时 ÷ 总容量'],
    trap:'停止计算后，保留的空间仍会累计存储用量。题中的容量和额度均为课堂假设。',
    make(pick) {
      const cores=pick('每台核数',[2,4,6,8])
      const n=pick('实例数（台）',[1,2])
      const gb=pick('每台存储（GB）',[32,16,20,24,30,40,48,60,64])
      const h=pick('保留时间（小时）',[200,60,96,150,240,300,360,480])
      const cpus=n*cores, space=n*gb, runtime=120/cpus, hours=15*720/space
      const usage=round(space*h/720), days=round(hours/24)
      const showRounding=(numerator,denominator,result)=>{
        const scaled=Math.floor(numerator*1000/denominator)
        return numerator*100===Math.round(result*100)*denominator
          ? '= '+result.toFixed(2)
          : '= '+(scaled/1000).toFixed(3)+(numerator*1000%denominator?'…':'')+' ≈ '+result.toFixed(2)
      }
      return {
        intro:'想成两张独立的账单。开机才消耗计算额度，文件留着就会消耗存储额度。',
        glossary:[
          ['Codespaces / 实例','可以理解为租来的云端开发电脑。一台算一个实例，题中所有机器共用一个账户的额度。'],
          ['核 / 核时','核是计算资源的单位。1 个核运行 1 小时，累计 1 核时（core-hour）。多个核同时运行要分别计入。'],
          ['GB / GB·月','GB 表示占用多大的存储空间。“·”表示乘，1 GB 留满 1 个月算 1 GB·月（GB-month）。'],
          ['720 小时','本题按每月 30 天、每天 24 小时计算。30 × 24 = 720 小时，只用于这道题的月度换算。'],
          ['保留时长',`从创建到删除共 ${h} 小时，包括停机时段。存储和计算的上限各自从额度未用时算起。`],
          ['≈ 与四舍五入','≈ 表示约等于。保留两位小数时，看第三位是否达到 5。达到就把第二位加 1，否则舍去。只在最后取舍。']
        ],
        origins:[
          `题干每台 ${cores} 核，共 ${n} 台。这一问指定同时工作 1 小时。`,
          `120 核时是题干假定的账户总额度，第 1 步算出全部机器每小时共用 ${cpus} 核时。`,
          `每台占 ${gb} GB，${n} 台共 ${gb} × ${n} = ${space} GB。计划保留 ${h} 小时，整月 30 × 24 = 720 小时。`,
          `题给的存储额度是 15 GB·月，1 个月折算 720 小时。第 3 步得到总容量 ${space} GB。本问从创建时算起，不扣计划时长。`,
          `第 4 步精确算出最多保留 ${hours} 小时。1 天有 24 小时，题给的 ${h} 小时只用于比较计划有没有超额。`
        ],
        prompt:`课堂假定一个月 30 天，账户有 120 核时计算额度和 15 GB·月存储额度。建 ${n} 台相同的 Codespaces，每台 ${cores} 核，占 ${gb} GB。运行时一起开机，停机仍保留空间。单看计算额度能开多久？若总共保留 ${h} 小时，消耗多少存储额度？单看存储额度最多能留几天？`,
        steps:[
          {
            title:'算每小时消耗的核时',
            why:`1 个核运行 1 小时记 1 核时。每台有 ${cores} 个核，同时启动 ${n} 台，经过同一个小时，合计工作的核有 ${cpus} 个。`,
            math:`${cores} × ${n} × 1 = ${cpus} 核时`,
            ask:'全部实例一起运行 1 小时，共用多少核时？',answer:cpus,unit:'核时',
            hint:'核数是每台的规格，先乘同时运行的台数。',
            visual:flow([['每台核数',cores],['台数',n],['总核数',cpus]],['×','='])
          },
          {
            title:'把核时换成开机时间',
            why:`每过一小时就从 120 核时里扣 ${cpus}。把总额度按每小时的消耗来分，得到所有实例一起运行的钟表时间，不要再乘台数。`,
            math:`120 ÷ ${cpus} = ${runtime} 小时`,
            ask:'单看计算额度，全部一起开机最多能持续几小时？',answer:runtime,unit:'小时',
            hint:'用共享的核时额度除以上一步的每小时消耗。',
            visual:flow([['核时额度',120],['每小时消耗',cpus],['可运行',runtime+' 小时']],['÷','='])
          },
          {
            title:'切换到存储账本',
            why:`留满一个月会用 ${space} GB·月。只保留一部分时间，就按它占整月的比例 ${h} ÷ 720 来算。先乘后除，避免把这个比例提前四舍五入。图里其余时间是 720 − ${h} = ${720-h} 小时。`,
            math:`${space} × (${h} ÷ 720) = ${fmt(space*h)} ÷ 720 ${showRounding(space*h,720,usage)} GB·月`,
            ask:`全部保留 ${h} 小时，累计多少 GB·月？四舍五入到小数点后两位。`,answer:usage,unit:'GB·月',
            hint:'先算总 GB，再乘保留时间占整月的比例。中途先别取近似值。',
            visual:split([['保留时段',h],['当月其余时间',720-h]],'小时')
          },
          {
            title:'反推能保留多少小时',
            why:`先把 15 GB·月换成 15 × 720 = 10,800 GB·小时。每过一小时要消耗 ${space} GB·小时。用总量除以每小时的消耗，得到从创建时算起的可保留时间。`,
            math:`15 × 720 ÷ ${space} = 10,800 ÷ ${space} = ${hours} 小时`,
            ask:'只看存储，从创建起最多可保留几小时？填精确值。',answer:hours,unit:'小时',
            hint:'把月额度乘本月小时数，除以所有实例合计占用的 GB。这里求的是总时长。',
            visual:flow([['额度','10,800 GB·时'],['总容量',space+' GB'],['最长保留',hours+' 小时']],['÷','='])
          },
          {
            title:'两种时长分开核对',
            why:`每凑满 24 小时才是 1 天，所以把小时数除以 24。图中第 2 步得到的开机时间 ${runtime} 小时只和计算有关。两段时间可以重叠，不能相加。计划保留 ${h} 小时，${h>hours?'超过':h===hours?'恰好用完':'没有超过'}存储额度。`,
            math:`${hours} ÷ 24 ${showRounding(hours,24,days)} 天`,
            ask:'只看存储额度，最长能保留几天？四舍五入到小数点后两位。',answer:days,unit:'天',
            hint:'把可保留小时数除以 24。核时只影响计算。',
            visual:{type:'bars',items:[['可同时开机',runtime],['最多保留',hours],['计划保留',h]],unit:'小时'}
          }
        ],
        takeaway:`计算额度够同时开机 ${runtime} 小时，存储额度够保留 ${hours} 小时（约 ${days} 天）。两段时间可以重叠。${h} 小时的存储用量约 ${usage} GB·月，${h>hours?'超过':'没有超过'}题给额度。`
      }
    }
  }
  const loop = {
    id:'loop',rank:'P0',title:'Shell 循环输出',en:'Bash while loop',section:'6.5',link:'t-loop',
    brief:'逐轮写出变量、输出和最后一次失败的判断。',
    formulas:['只有 a < 上界 才进入本轮','本轮结束值 = 本轮进入值 + 步长','退出值 = 起点 + 执行轮数 × 步长','条件检查次数 = 执行轮数 + 最后一次失败的 1 次'],
    trap:'echo 读取执行到那一行时的值。打印后再给变量加数，不会改掉已经打印的内容。',
    make(pick) {
      const start=pick('起点 a',[0,1,2,3,4])
      const limit=pick('判断上界',[3,1,2,4,5,6])
      const step=pick('每轮增加',[1,2,3])
      const pos=pick('echo 在循环体第几行',[1,2])
      const before=pos===1
      const body=['  echo "$a"',`  a=$((a + ${step}))`]
      if (!before) body.reverse()
      const code=[`a=${start}`,`while [ "$a" -lt ${limit} ]; do`,...body,'done'].join('\n')
      const trace=[]
      let a=start
      while(a<limit) {
        trace.push([a,before?a:a+step,a+step])
        a+=step
      }
      const n=trace.length, output=trace.map(row=>row[1])
      const sequence=output.join('、')||'无输出'
      const wrong=n ? [trace.map(row=>row[before?2:0]).join('、'),[...output,output[n-1]+step].join('、')] : [String(start),String(start+step)]
      const rows=trace.map(([entered,printed,next],i)=>[i+1,entered,'进入',printed,next])
      rows.push([n+1,a,'退出','—',a])
      return {
        intro:'把 a 想成一张可以擦写数字的纸。执行加法就改纸上的数字，遇到 echo 才把当时的数字抄到输出栏。',
        glossary:[
          ['Shell / Bash','Shell 是读懂并执行命令的程序，Bash 是其中一种。读这段脚本时，从第一行向下走，遇到循环才回头。'],
          ['a 与 =',`a 是保存一个数的变量名。a=${start} 表示先把 ${start} 存进去。等号表示把右边的结果写进左边的变量。`],
          ['"$a"','$ 表示读变量，双引号让读出来的内容作为一个整体使用。这里读取 a 当前的数字，屏幕上不会打印引号。'],
          ['while [ … ]',`while 表示每轮开始前都检查方括号里的条件。-lt 是 less than，写成数学符号就是 <，表示严格小于。右边的 ${limit} 是判断上界。相等时也要退出。`],
          ['; do 和 done','分号分开两条命令。do 到 done 之间的两行是循环体。通过检查就按顺序执行，到 done 再回去检查，未通过就退出。'],
          ['echo','把后面的内容打印一行。只读取变量，不会改变它的值。'],
          ['$((…))',`双括号里的部分做算术。a=$((a + ${step})) 先读旧值再加 ${step}，最后把结果写回 a。每轮增加的 ${step} 叫步长。`]
        ],
        origins:[
          `代码第 1 行给出起点 ${start}，第 2 行 -lt 右边的 ${limit} 是比较对象。先查条件，再看下面两行。`,
          `第 1 步判断${n?'可以进入':'没有进入'}循环。第 3 行是${before?'打印':'加 '+step}，第 4 行是${before?'加 '+step:'打印'}。这两行只有在进入后才执行。`,
          `从起点 ${start} 开始，代码里每次更新都加 ${step}。每到 done 就回第 2 行，仍然拿当前值和 ${limit} 比较。`,
          `第 3 步表中标“进入”的有 ${n} 行，每次进入执行一次加 ${step}。起点 ${start} 只在第 1 行赋值一次。`,
          `第 3 步记录了 ${n} 次进入，第 4 步算出退出时 a = ${a}。结束的依据是拿这个值和上界 ${limit} 再比较一次。`
        ],
        prompt:'读这段 Bash 脚本。先写每一轮屏幕上会出现什么，再数循环体执行次数、退出时 a 的值和检查次数。选项用顿号分隔不同输出行。',code,
        steps:[
          {
            title:'先看能否进入循环',
            why:`while 先检查条件再决定是否执行循环体。把 $a 替换成刚存进去的数，再把 -lt 读作“小于”。${start===limit?'起点刚好等于上界，相等也不能进入。':n?'起点比上界小，开始执行 do 后面的语句。':'起点比上界大，整个循环体都跳过。'}`,
            math:`[ "$a" -lt ${limit} ] → ${start} < ${limit}　${n?'成立':'不成立'}`,
            ask:'第一次检查后，程序会执行循环体吗？',...options(n?'会':'不会',[n?'不会':'会'],start+limit),
            hint:'先把 $a 换成第一行给的数，再读成“小于”。',
            visual:flow([['初值',start],['条件',`a < ${limit}`],['动作',n?'进循环':'退出']],['代入','判断'])
          },
          {
            title:'按行找到第一次输出',
            why:n?`进入时 a 是 ${start}。${before?`先 echo，把 ${start} 写到屏幕上。再执行加法，a 变为 ${start+step}。`:`先算 ${start} + ${step} 并写回 a，再由 echo 读出 ${start+step}。即使更新后达到上界，也要走到 done 才会重新判断。`}`:`循环体被跳过，echo 和加 ${step} 都没机会执行。初始化 a=${start} 本身不会打印内容。`,
            math:n?(before?`先打印 ${start}，再算 a = ${start} + ${step} = ${start+step}`:`先算 a = ${start} + ${step} = ${start+step}，再打印 ${output[0]}`):`a 保持 ${start}，没有输出行`,
            ask:'第一次会打印什么？若没有执行 echo，选“无输出”。',
            ...options(n?String(output[0]):'无输出',n?[String(before?start+step:start),'无输出']:[String(start),String(start+step)],step+pos),
            hint:'从 do 往下按顺序读。只有运行到 echo 时才写一行。',
            visual:n?flow([['进来时',start],...before?[['打印',start],['新值',start+step]]:[['新值',start+step],['打印',start+step]]],before?['echo','加法']:['加法','echo']):flow([['初值',start],['条件','不成立'],['输出','没有行']],['检查','跳过'])
          },
          {
            title:'把终端输出连起来',
            why:`表里每行对应一次条件检查，上一行的“结束 a”移到下一行的“当前 a”。${n?`“打印”一栏抄的是${before?'当前 a，因为先输出':'结束 a，因为先加再输出'}。最后一行的 ${a} 已经不小于 ${limit}，没有执行打印。`:'只有退出这一行，没有打印过任何数字。'}`,
            math:`逐行输出　${sequence}`,
            ask:'从开始到结束，完整输出是哪一组？',...options(sequence,wrong,start+step+limit),
            hint:'画三列，分别写进入时的 a、echo 当时的 a、更新后的 a。只抄 echo 那列。',
            visual:table(['检查','当前 a','动作','打印','结束 a'],rows,n)
          },
          {
            title:'计算退出时的变量',
            why:`循环体共执行 ${n} 次，每次把 a 增加 ${step}。${n?`最后一次进入时 a 为 ${trace[n-1][0]}，更新后变成 ${a}。步长大时可以越过上界。`:'第一次检查就退出，加法一次也没做。'}`,
            math:`退出值 = ${start} + ${n} × ${step} = ${start} + ${n*step} = ${a}`,
            ask:'脚本执行结束时，变量 a 的值是多少？',answer:a,
            hint:'在初值上加每一轮的增量。最终值取第一次不满足条件时的 a。',
            visual:flow([['起点',start],['总增量',n*step],['退出时',a]],['+','='])
          },
          {
            title:'补上最后一次检查',
            why:n?`每次通过检查都执行一轮，所以有 ${n} 次成功的检查。程序还得发现 ${a} < ${limit} 不成立才能停下。最后这次有检查、没打印。`:`起点 ${start} 已经不小于 ${limit}。程序一开始就检查失败，同一次检查让程序退出，只算一次。`,
            math:`${n} + 1 = ${n+1} 次`,
            ask:'从脚本开头到结束，while 的条件一共检查了几次？',answer:n+1,unit:'次',
            hint:'除了允许进入的判断，还有哪一次让程序结束？',
            visual:split([['允许进入',n],['决定退出',1]],'次')
          }
        ],
        takeaway:`这次输出为“${sequence}”，循环体执行 ${n} 次，条件检查 ${n+1} 次，最后 a = ${a}。${n?`如果只交换循环体两行，输出会变成“${wrong[0]}”，退出值不变。`:'即使交换两行，第一次条件仍不成立。'}`
      }
    }
  }
  const roles=['文件所有者','同组其他用户','其他人']
  const rights=d=>[4,2,1].map((v,i)=>d&v?'rwx'[i]:'-').join('')
  const parts=d=>[4,2,1].filter(v=>d&v).join(' + ')||'0'
  const chmod = {
    id:'chmod',rank:'P2',title:'chmod 文件权限',en:'Read, write & execute',section:'6.5',link:'m-perm444',
    brief:'看三位数字分别给谁授权，再判断能否直接执行。',
    formulas:['从左到右依次是所有者、同组其他用户、其他人','每组数字由读 r 的 4、写 w 的 2、执行 x 的 1 相加得到，只加已授权的项','补执行位时，原本缺 x 才加 1，已有 x 就保持原值'],
    trap:'三个数字要按身份分别读，不能加成一个总分。有读权限，未必有直接执行权限。',
    make(pick) {
      const mode=pick('权限值',[444,755,744,644,750,700,640,600,664,751])
      const who=pick('查看第几组',[1,2,3])-1
      const digits=String(mode).split('').map(Number), d=digits[who], role=roles[who]
      const can=!!(d&1), count=digits.filter(x=>x&1).length
      const updated=digits.slice()
      updated[who]=d|1
      const codes=digits.map(rights)
      const list=table(['身份','数值','拆开','字母'],roles.map((name,i)=>[name,digits[i],parts(digits[i]),codes[i]]),who)
      return {
        intro:'先确定应该读哪一组，再把这一组拆成读、写、执行三个开关。最后只改题目要求改的那个开关。',
        glossary:[
          ['chmod','change mode 的缩写。命令格式是 chmod、权限数字、文件名，三部分用空格分隔。这里只需要读懂命令。'],
          ['demo.sh 与 ./','demo.sh 是练习脚本的文件名。开头加 ./ 表示从当前目录找它。'],
          ['三位权限数字','每位都在 0 至 7 之间，用一个数字记录一组身份的权限。三组分开读，顺序是所有者、文件所属组内的其他用户、其余人。'],
          ['r / w / x','read 是读文件，write 是改文件，execute 是执行文件。字母放在固定的位置，哪项没给就写横线 -。'],
          ['4、2、1','每个开关只有开或关两种可能。用二进制三位表示，最右一位值 1，向左依次翻倍为 2 和 4，恰好能区分 8 种组合。']
        ],
        origins:[
          `从命令中抄出 ${mode}。题目给的身份是${role}，用所有者、同组其他用户、其他人的固定顺序定位。`,
          `第 1 步选出 ${d}。读、写、执行的固定权重分别为 4、2、1，每个权重最多用一次。`,
          `第 2 步把 ${d} 译成了 ${rights(d)}。只看第三个位置，执行 x 对应权重 1。`,
          `回到原值 ${mode}，三组分别取 ${digits.join('、')}。沿用第 2 步拆法，每组有 x 记 1，没有就记 0。`,
          `第 1 步定位到第 ${who+1} 组，原值 ${d}。第 3 步确认它${can?'已有':'缺少'}执行位。其余两组照抄题给的 ${mode}。`
        ],
        prompt:`假设已给练习脚本设置下列权限。目标身份是${role}。该身份有哪些权限？三组中有几组有直接执行位？只给目标身份补足执行位，新的三位数是多少？只按三组权限位判断，忽略特权和其他限制。`,
        code:`chmod ${mode} demo.sh`,
        steps:[
          {
            title:'先锁定身份',
            why:`命令中的 ${mode} 要分成 ${digits.join('、')} 来读。每个位置描述一种身份，选了第 ${who+1} 位，就不能再从其他位置借权限。`,
            math:`第 ${who+1} 位 = ${d}`,
            ask:`${role}对应的那一个数字是多少？`,answer:d,
            hint:'先写出“所有者、组、其他”的三个位置，再逐位抄数字。',
            visual:table(['位置','身份','数字'],roles.map((r,i)=>[i+1,r,digits[i]]),who)
          },
          {
            title:'把数字拆成三个开关',
            why:`从大到小试减。${d>=4?`${d} 够减 4，记 r，剩 ${d-4}。`:`${d} 不够减 4，读的位置留横线。`}${d&2?`余下 ${d%4} 够减 2，记 w，剩 ${d%2}。`:`余下 ${d%4} 不够减 2，写的位置留横线。`}${d&1?'还剩 1，记 x。':'余数是 0，执行的位置留横线。'}`,
            math:`${d} = ${d&4} + ${d&2} + ${d&1} → ${rights(d)}`,
            ask:'按读、写、执行的顺序，这一组应该写成哪三个符号？',
            ...options(rights(d),[rights(d^1),rights(d^2)],d+who),
            hint:'读占 4，写占 2，执行占 1。每一项都有固定的位置。',
            visual:table(['权限','权重','有无','写法'],[4,2,1].map((v,i)=>[['读','写','执行'][i],v,d&v?'有':'无',rights(d)[i]]))
          },
          {
            title:'检查直接执行位',
            why:`${role}的权限为 ${rights(d)}，最右边${can?'有 x，具备直接执行位。':'是横线，缺少直接执行位。'}题目只问 ./demo.sh 所需的执行位。能读取脚本内容和能直接执行脚本要分开判断。`,
            math:`${d} ${can?'包含':'不包含'} 1 → ${can?'有 x':'缺少 x'}`,
            ask:`只看当前权限位，${role}有直接执行位吗？`,...options(can?'有':'没有',[can?'没有':'有'],who),
            hint:'检查本组第三个符号。前面有 r 只表示可读。',
            visual:list
          },
          {
            title:'逐组清点执行权限',
            why:`三组并排写是 ${codes.join(' / ')}。读的 4 和写的 2 都是偶数，只有执行的 1 会把一组变成奇数。所以数奇数就能数出有 x 的组。${count?'具备 x 的身份有'+roles.filter((_,i)=>digits[i]&1).join('、')+'。':'三组都没有 x。'}`,
            math:`${digits.map(x=>x&1).join(' + ')} = ${count} 组`,
            ask:'原来三组中，有执行位的共有几组？',answer:count,unit:'组',
            hint:'每组含 1 就计一次。用奇数、偶数也能快速判断。',
            visual:table(['身份','原权限','有执行位？'],roles.map((r,i)=>[r,codes[i],digits[i]&1?'有':'没有']))
          },
          {
            title:'只补目标身份的执行位',
            why:can?`第 ${who+1} 组本来就有 x。重复授予同一个权限不会再加 1，因此三组全部保持原样。`:`第 ${who+1} 组缺少 x，原值 ${d} 加 1 得 ${d+1}，读写两位不变。其余两组按原顺序抄回。`,
            math:`${mode} → ${updated.join('')}`,
            ask:`只让${role}确保具备 x，其他权限全部保留。新的三位数字是多少？`,answer:Number(updated.join('')),
            hint:'该组已经有 x 就保持不变，缺少时才加 1。最后把三组连起来。',
            visual:table(['身份','原值','新值','新权限'],roles.map((r,i)=>[r,digits[i],updated[i],rights(updated[i])]),who)
          }
        ],
        takeaway:`${mode} 写成 ${codes.join(' / ')}。${role}原先${can?'已有':'没有'}执行位。调整后是 ${updated.join('')}。对比 444 和 755，前者三组都只能读，后者三组都有 x。`
      }
    }
  }
  calcLessons.push(gas,bits,toy,cloud,loop,chmod)
})()
