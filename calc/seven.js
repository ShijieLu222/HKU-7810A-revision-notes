'use strict'
// The same oral-message paths as the seven-person illustration in `4.5.
calcLessons.push({
  id:'seven', rank:'P2', title:'七人三轮表', en:'Nested majority', section:'4.5',link:'m-threshold',
  brief:'先在分支内数 5 票，再合并成 6 票。遇上平票要写 nil。',
  formulas:['内层每组 5 票，至少 3 票相同才通过','外层用 1 票直收 + 5 个分支结论，至少 4 票相同才通过','本题没有过半的值就记 nil'],
  trap:'轮 2 的转述不能经过已经在路径里的任何人。也不能把所有内层原始票堆在一起一次表决。',
  make(pick){
    const a=pick('第一种值',[1,3,5,7]),b=pick('第二种值',[2,4,6,8])
    const who=pick('我的编号',[1,2,3,4,5])
    const k=pick('6 号报第一种值的人数',[3,2,4,1])
    const direct=[a,a,a,b,b,b]
    const people=[1,2,3,4,5,6],relay=people.find(i=>i!==who&&i<6)
    const route=people.filter(i=>i!==who&&i!==relay)
    const honestVotes=[direct[relay-1],...route.map(i=>i===6?b:a)]
    const reports=people.slice(0,5).map(i=>i<=k?a:b)
    const cast=[reports[who-1],...people.filter(i=>i<6&&i!==who).map(i=>reports[i-1])]
    const sixth=k>=3?a:b, outer=[a,a,a,b,b,sixth],final=sixth===a?String(a):'nil'
    const choices=[String(a),String(b),'nil']
    return {
      prompt:`你是 ${who} 号，只算第 7 列。1–5 号诚实，6 和 7 号可能说谎。轮 0，7 号给 1–6 号依次发 ${direct.join('、')}。轮 1，6 号向 1–5 号依次报 ${reports.join('、')}，其他人照实转述。轮 2，6 号把别人说的两种值对调，其他人仍照实转述。最终你会填什么？`,
      steps:[
        {title:'留好自己的直收票',ask:`看轮 0，第 ${who} 个位置是多少？`,answer:direct[who-1],
          hint:'第 7 列代表原始发送者。你是接收人，在最初六个数里按你的编号找一个。',
          why:'最终会有六个格子，各代表一个直接听过 7 号说话的人。自己的格子用亲耳听到的值，不再向别人打听。',
          math:`7 → ${who}　直收值 = ${direct[who-1]}`,
          visual:{type:'table',headers:['接收者','7 号直发','我用哪条'],rows:people.map(i=>[i+' 号',direct[i-1],i===who?'直收':'分支核对']),focus:who-1}},
        {title:'拆出一个诚实分支',ask:`看 7 → ${relay} → 你 的分支。你直接听 ${relay} 号报一次，另有四人转述。五票中多少票为 ${a}？`,answer:4,unit:'票',
          hint:`排除 7 号、${relay} 号和你本人。四名转述者中只有 6 号反着说。`,
          why:`${relay} 号亲耳听到 ${a}，也对你报 ${a}。轮 2 中 ${route.join('、')} 号各帮忙转述一次。只有 6 号改报 ${b}，所以这个分支过半。其余诚实分支也都保住原值。`,
          math:`1 票直听 + 3 票如实转述 = 4 票为 ${a}`,
          visual:{type:'votes',items:[[relay+' 号分支',honestVotes,a]],caption:`首票直听，其余按 ${route.join('、')} 号排列。`}},
        {title:'核对 6 号的五种说法',ask:'单独判断 6 号这条分支，五票的多数值是什么？',choices,answer:String(sixth),
          hint:'6 号可能对每个人说不同的值。把你直接听到的一票与其余四个诚实者听到的四票合起来。',
          why:'这一组是对 6 号在轮 1 说了什么做表决。因为转述者都是诚实的，不管你是 1–5 中的谁，收集到的这五个数只是排列顺序不同。',
          math:`${a} 有 ${k} 票，${b} 有 ${5-k} 票。过半的是 ${sixth}。`,
          visual:{type:'votes',items:[['6 号分支',cast,sixth]],caption:'第一票是你直听的值，后面是其他人的转述。'}},
        {title:'最后合并六个格子',ask:'现在把你的直收票和五个分支结论合起来，第 7 列最终写什么？',choices,answer:final,
          hint:`前五格是诚实者最初收到的值，末格用上一步的结论。六票的严格多数至少要四票。`,
          why:`1–5 号的格子中有三个 ${a} 和两个 ${b}。第六格现在是 ${sixth}，${final==='nil'?'双方各三票，都没有超过一半。':'第一种值达到四票，超过半数。'}只数这六个格子，内层票不重复计入。`,
          math:`${outer.join('，')}　→　${final}`,
          visual:{type:'votes',items:[['第 7 列',outer,final]],caption:'从左到右对应 1 至 6 号。'}}
      ],
      takeaway:`第 7 列填 ${final}。试着只改“我的编号”，诚实者看到的路径会变，最终这一列仍应一致。`
    }
  }
})
