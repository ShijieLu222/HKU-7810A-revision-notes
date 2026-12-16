'use strict'
calcLessons.push({
  id:'market',rank:'P1',section:'1.1',link:'m-size',title:'市值与兑付金额',en:'Market cap',
  brief:'同一批币，按成交价和承诺价各算一次。',
  formulas:['流通量 = 已发行量 − 未流通量','市值 = 流通量 × 市价','全部兑付金额 = 待兑数量 × 承诺单价'],
  trap:'把市值当成发行人账户里的现金。市价来自成交，储备要另查银行、托管和资产记录。',
  make(pick){
    const issued=pick('已发行（万枚）',[1000,500,800,1200,1500])
    const frozen=pick('未流通（万枚）',[200,100,50,250,300])
    const price=pick('市价（美元）',[0.98,0.95,1.02,0.9,1,1.04])
    const supply=issued-frozen, cap=supply*price, diff=Math.abs(supply-cap)
    return {
      prompt:`一种稳定币共发行 ${fmt(issued)} 万枚，${frozen} 万枚还没流通。市场成交价为每枚 ${price.toFixed(2)} 美元。假设只有流通中的币可按每枚 1 美元赎回。算出市值、全部兑付金额，以及二者相差多少。`,
      steps:[
        {title:'圈出在外流通的部分',ask:'真正流通的币有多少万枚？',answer:supply,unit:'万枚',
          hint:'已发行的币里，有一部分还没进入市场。先把它扣掉。',why:'把已发行量想成印好的饭票。还没发出去的票也印好了，却没有在同学手上流通。这道题只数已经流通的票。全程保留“万”，不用补四个零。',
          math:`${issued} − ${frozen} = ${fmt(supply)} 万枚`,
          visual:{type:'split',items:[['流通中',supply],['未流通',frozen]],unit:'万枚'}},
        {title:'按市场成交价估值',ask:'当前流通市值是多少万美元？',answer:+cap.toFixed(2),unit:'万美元',
          hint:'题干里的 1 美元是窗口承诺，找买卖双方成交的价格。',why:'市值回答的是“按市场最新一笔的单价，这些币合计值多少”。把流通中的每一枚都按同一个市价计算，不代表真能以这个价一次卖完。',
          math:`${fmt(supply)} × ${price.toFixed(2)} = ${fmt(cap)} 万美元`,
          visual:{type:'flow',items:[['流通量',fmt(supply)+' 万枚'],['成交单价',price.toFixed(2)+' 美元'],['市值',fmt(cap)+' 万美元']],edges:['×','=']}},
        {title:'改用承诺兑付价',ask:'所有符合条件的币都来赎回，需支付多少万美元？',answer:supply,unit:'万美元',
          hint:'使用题设的可兑数量，每一枚都要按约定单价付钱。',why:'即使市场价变了，题设的兑付价仍然是 1 美元。这里特意设定可兑数量等于流通量，现实案例要先查两者是否相同。',
          math:`${fmt(supply)} × 1 = ${fmt(supply)} 万美元`,
          visual:{type:'bars',items:[['流通市值',+cap.toFixed(2)],['承诺兑付',supply]],unit:'万美元'}},
        {title:'比较两种金额',ask:'两个金额的差距有多少万美元？填绝对值。',answer:+diff.toFixed(2),unit:'万美元',
          hint:'大数减小数。问的是差距，所以答案不能为负。',why:'两种金额使用相同的币数，区别在于那一枚币到底按什么价算。两种单价相同时，差距自然为零。',
          math:`|${fmt(cap)} − ${fmt(supply)}| = ${fmt(diff)} 万美元`,
          visual:{type:'table',headers:['看什么','单价（美元）','合计（万美元）'],rows:[['市值',price.toFixed(2),fmt(cap)],['兑付','1.00',fmt(supply)],['相差',fmt(Math.abs(price-1)),fmt(diff)]],focus:2}}
      ],
      takeaway:`市值${price<1?'低于':price>1?'高于':'等于'}承诺兑付金额。判断能否付清仍要知道储备有多少、什么时候能变成现金。`
    }
  }
},{
  id:'arb',rank:'P3',section:'1.3',link:'t-arb',title:'双向套利与成本',en:'Arbitrage',
  brief:'先选买卖方向，再用毛价差扣除整笔成本。',
  formulas:['毛差额 = （卖出单价 − 买入单价）× 枚数','净收益 = 毛差额 − 整笔交易的总成本'],
  trap:'把整笔手续费当成每枚手续费，或只看到正的价差就判定有净收益。',
  make(pick){
    const n=pick('兑换数量（枚）',[100,200,300,500,1000])
    const price=pick('市场单价（美元）',[0.97,1.03,0.96,0.99,1.02,1.06])
    const cost=pick('整笔成本（美元）',[4,1,2,3,6,10,15])
    const low=price<1,buy=Math.min(price,1),sell=Math.max(price,1),margin=+(sell-buy).toFixed(2)
    const gross=Math.round(n*margin),net=gross-cost
    const paths=['市场买入，再向窗口赎回','窗口铸造，再到市场卖出']
    return {
      prompt:`课堂假设窗口可按每枚 1 美元即时铸造或赎回。市场单价固定为 ${price} 美元。处理 ${fmt(n)} 枚，整笔额外成本 ${cost} 美元。哪条路径的毛差额为正？扣成本后结果如何？`,
      steps:[
        {title:'先比较两边单价',ask:'哪条路径能从较低的价格开始？',answer:paths[low?0:1],choices:paths,
          hint:'先在便宜的一边拿币，再在贵的一边交币取钱。',why:low?'市场上打折了，买入成本低于窗口承诺的 1 美元。买入后才能交给窗口赎回。':'市场愿意出超过 1 美元的价格。先去窗口付 1 美元铸一枚，再到市场卖出。',
          math:`${price} ${low?'<':'>'} 1　→　${low?'折价':'溢价'}`,
          visual:{type:'flow',items:[[low?'市场买入':'窗口铸造',buy+' 美元'],['持有','1 枚'],[low?'窗口赎回':'市场卖出',sell+' 美元']],edges:['付钱','交币']}},
        {title:'把单枚价差换成整笔毛差额',ask:'没扣成本前，整笔毛差额多少美元？',answer:gross,unit:'美元',
          hint:'先用较高单价减较低单价，再把这一枚的差额放大到全部。',why:`每枚收回 ${sell} 美元，拿到它先要付 ${buy} 美元。两者相减只得到一枚的差额，乘 ${n} 才是整笔。`,
          math:`(${sell} − ${buy}) × ${n} = ${gross} 美元`,
          visual:{type:'flow',items:[['每枚差额',margin+' 美元'],['数量',fmt(n)+' 枚'],['整笔毛差额',gross+' 美元']],edges:['×','=']}},
        {title:'扣掉一次总成本',ask:'扣成本后是盈利、持平还是亏损？',answer:net>0?'盈利':net===0?'持平':'亏损',choices:['盈利','持平','亏损'],
          hint:'比较整笔毛差额和整笔成本，别把成本再乘一遍枚数。',why:'题目说的是这一整笔的额外成本，所以只扣一次。正数表示盈利，负数表示亏损，零表示刚好抵消。',
          math:`${gross} − ${cost} = ${net} 美元`,
          visual:{type:'bars',items:[['毛差额',gross],['总成本',cost]],unit:'美元'}}
      ],
      takeaway:`在这些课堂假设下，净收益为 ${net} 美元。若兑换需要等待或限额，结果还会变化。`
    }
  }
},{
  id:'rebase',rank:'P2',section:'1.4',link:'t-rebase',title:'Rebase 调整与占比',en:'Rebase',
  brief:'分清触发门槛、调整幅度和你持有的比例。',
  formulas:['偏离率 = |市价 − 目标价| ÷ 目标价 × 100%','调整后数量 = 原数量 ×（1 ± 调整幅度）','持有占比 = 我的余额 ÷ 全网总量 × 100%'],
  trap:'本题按给定的同比例调整规则。课件另有“目标价 ÷ 市价”的印刷式，方向可能相反。遇到指定公式要交代采用的规则。',
  make(pick){
    const own=pick('个人余额（枚）',[80,40,160,320,400,800])
    const supply=pick('全网数量（枚）',[8000,2000,4000,10000,20000])
    const price=pick('市价（美元）',[0.9,0.95,1.05,0.98,1.08,0.8,1.12])
    const rate=pick('调整幅度（%）',[10,5,15,20])
    const gap=Math.round(Math.abs(price-1)*100),adj=gap<=5?0:price<1?-rate:rate
    const times=(100+adj)/100, mine=own*times,total=supply*times,pct=own/supply*100
    const action=adj>0?'扩张':adj<0?'收缩':'不调整'
    return {
      prompt:`全网共 ${fmt(supply)} 枚，你有 ${own} 枚。目标价 1 美元，市价 ${price.toFixed(2)} 美元。只有偏离严格大于 5% 才调整。若触发，高价扩张、低价收缩，所有余额统一调整 ${rate}%。没有额外交易。调整后你有多少枚，占多少？`,
      steps:[
        {title:'先量出偏离幅度',ask:'当前价格偏离目标价百分之几？填正数，如 8。',answer:gap,unit:'%',
          hint:'先算市价和 1 的距离，向上和向下都取正。',why:'偏离率只量距离。涨和跌的方向要另外看市价比 1 高还是低。分母是目标价。',
          math:`|${price} − 1| ÷ 1 × 100% = ${gap}%`,
          visual:{type:'bars',items:[['实际偏离',gap],['触发边界',5]],unit:'%'}},
        {title:'再决定是否改动',ask:'按题设，钱包数量将怎样变化？',answer:action,choices:['扩张','不调整','收缩'],
          hint:'题干写的是“大于”。恰好在边界时不触发。',why:adj?`偏离超过 5%，市价${adj>0?'高于':'低于'}目标，所以${action}。改多少要用题设的 ${rate}%，不能直接用价格偏离率。`:'偏离没有超过 5%。即使题干写了调整幅度，这一轮也不使用它。',
          math:`${gap}% ${adj?'>':'≤'} 5%　→　${action}`,
          visual:{type:'flow',items:[['偏离',gap+'%'],['是否触发',adj?'是':'否'],['数量变化',(adj>0?'+':'')+adj+'%']],edges:['比 5%','看方向']}},
        {title:'计算个人余额',ask:'这轮结束后，你持有多少枚？',answer:+mine.toFixed(4),unit:'枚',
          hint:'收缩就是乘以 1 减去调整率。扩张用加法，未触发就乘 1。',why:`把原余额当作 100%。这轮结束后还持有原余额的 ${100+adj}%，所以乘以 ${times}。`,
          math:`${own} × ${times} = ${fmt(mine)} 枚`,
          visual:{type:'bars',items:[['调整前',own],['调整后',+mine.toFixed(4)]],unit:'枚'}},
        {title:'分子和分母一起更新',ask:'调整后你占全网百分之几？例如 1% 填 1。',answer:+pct.toFixed(4),unit:'%',
          hint:'全网数量和你的余额都乘相同倍数，再用新的个人余额除以新的全网数量。',why:'个人余额是分子，全网总量是分母。两者同时乘同一个正数，算比例时它们会约掉。',
          math:`${fmt(mine)} ÷ ${fmt(total)} × 100% = ${fmt(pct)}%`,
          visual:{type:'table',headers:['时间','个人（枚）','全网（枚）','占比'],rows:[['调整前',own,fmt(supply),fmt(pct)+'%'],['调整后',fmt(mine),fmt(total),fmt(pct)+'%']],focus:1}}
      ],
      takeaway:`本轮${action}，持有占比仍为 ${fmt(pct)}%。要判断财富变化，还得知道调整后的成交价。`
    }
  }
},{
  id:'luna',rank:'P2',section:'1.6',link:'t-spiral',title:'UST 兑换与增发',en:'UST & LUNA',
  brief:'看清同样的美元价值，币价越低要发几枚。',
  formulas:['兑换面值 = 销毁的 UST 数量 × 1 美元','新增 LUNA 枚数 = 兑换面值 ÷ 每枚 LUNA 报价','数量倍数 = 新增发枚数 ÷ 原增发枚数'],
  trap:'课堂历史模型把每枚 UST 按 1 美元兑换。不要把 UST 的二级市场价格、LUNA 单价、兑换面值混成同一个数。',
  make(pick){
    const n=pick('销毁 UST（枚）',[500,100,200,800,1000,2000])
    const old=pick('原报价（美元）',[25,10,20,40,50])
    const now=pick('新报价（美元）',[0.5,0.25,1,2,2.5,5])
    const before=n/old,after=n/now,scale=old/now
    return {
      prompt:`按课上简化规则，每销毁 1 UST，协议就新发价值 1 美元的 LUNA。对比两次各销毁 ${fmt(n)} UST 的情境。每枚 LUNA 报价先是 ${old} 美元，后跌至 ${now} 美元。忽略费用和兑换限制，第二次发币量是第一次的几倍？`,
      steps:[
        {title:'把兑换量换成美元',ask:'每一次需要发出的 LUNA 总价值是多少美元？',answer:n,unit:'美元',
          hint:'两次分别算，不用把两次要兑换的币加起来。',why:'先把要付的价值定下来。每枚 UST 在这个模型里对应一美元面值，LUNA 跌价不会改变这个条件。',
          math:`${fmt(n)} × 1 = ${fmt(n)} 美元`,
          visual:{type:'flow',items:[['销毁',n+' UST'],['规则','1 美元 / 枚'],['兑换面值',fmt(n)+' 美元']],edges:['×','=']}},
        {title:'按原单价换算枚数',ask:'第一次要发多少枚 LUNA？',answer:before,unit:'枚',
          hint:'已知总金额和一枚值多少，求数量用除法。',why:`可以把 LUNA 看成面值 ${old} 美元的票。用要付的美元总额除以票的单价，就知道要发几张。`,
          math:`${n} ÷ ${old} = ${fmt(before)} 枚`,
          visual:{type:'flow',items:[['总额',fmt(n)+' 美元'],['原单价',old+' 美元'],['第一次增发',fmt(before)+' 枚']],edges:['÷','=']}},
        {title:'只替换分母',ask:'第二次要发多少枚 LUNA？',answer:after,unit:'枚',
          hint:'仍然要付同样的美元价值，现在每枚更便宜了。',why:'分子还是原来的美元金额。分母变小，需要发出的数量就变多了。把结果乘回新单价，应该得到同样的兑换面值。',
          math:`${n} ÷ ${now} = ${fmt(after)} 枚`,
          visual:{type:'bars',items:[['原报价下',before],['新报价下',after]],unit:'枚'}},
        {title:'比较前后数量',ask:'第二次发币量是第一次的多少倍？',answer:scale,unit:'倍',
          hint:'问“是原来的几倍”就用新数量除以原数量，不用再减 1。',why:'相同美元价值下，也可以用原单价除以新单价交叉检查。数量增加会放大潜在卖压。',
          math:`${fmt(after)} ÷ ${fmt(before)} = ${scale} 倍`,
          visual:{type:'table',headers:['报价','增发数量','折合美元'],rows:[[old,fmt(before),fmt(n)],[now,fmt(after),fmt(n)]],focus:1}}
      ],
      takeaway:`币价下跌后，同额兑换需要发出原来 ${scale} 倍的 LUNA。若接收者继续卖出，价格可能再跌，下一轮增发压力更大。`
    }
  }
})
