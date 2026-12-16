;(() => {
  'use strict';
  const vector = xs => '(' + xs.join(', ') + ')';
  const majority = xs => xs.find(x => xs.filter(y => x === y).length > xs.length / 2) ?? 'nil';
  const count = (xs, x) => xs.filter(y => y === x).length;
  const person = n => n + ' 号';
  const personCount = n => n + ' 人';
  const flow = (items, edges) => ({type:'flow', items, edges});
  const table = (headers, rows, focus = 0) => ({type:'table', headers, rows, focus});
  const votes = items => ({type:'votes', items:items.map(([name,xs]) => [name,xs,majority(xs)])});
  const split = (items, unit) => ({type:'split', items, unit});
  const bars = (items, unit) => ({type:'bars', items, unit});

  calcLessons.push({
    id:'byz', rank:'P0', title:'四人向量填表', en:'Byzantine agreement', section:'4.4', link:'w-byz',
    brief:'逐行抄下直收消息，再按列投票，拼出三个人的最终名单。',
    formulas:['第 0 轮 · 行看收信人，列看原报数人','自己的列保留原值','别人的列用 1 票直收 + 2 票旁观者转述','3 票中至少 2 票相同才取该值，否则填 nil'],
    trap:'把同一行的四个数混在一起投票，或让原报数人再替自己多投一票。',
    make(pick) {
      const x = pick('3 给 1 的值 x',[2,1,3,4]);
      const y = pick('3 给 2 的值 y',[4,1,2,3]);
      const z = pick('3 给 4 的值 z',[2,1,3,4]);
      const ids = [1,2,3,4], good = [1,2,4], sent = [x,y,z];
      const row = n => n === 3 ? [4,1,3,1] : [1,2,sent[good.indexOf(n)],4];
      const ballot = (who,col) => [who,...ids.filter(k => k !== col && k !== who)].map(k => row(k)[col-1]);
      const cell = (who,col) => who === col ? who : majority(ballot(who,col));
      const result = who => ids.map(col => cell(who,col));
      const third = cell(1,3);
      const header = ['谁在记','1 报','2 报','3 报','4 报'];
      const raw = good.map((who,i) => ({
        title:`第 0 轮，填 ${who} 号的行`,
        why:[
          '先当 1 号。四个格子按原报数者排序。第 1 格写自己报的 1，第 2、4 格抄诚实者的 2、4。第 3 格只用发给你的 x。',
          '换到 2 号。把自己报的 2 留在第 2 格。3 号给你的那封信标作 y，即使和上一行不同也先照抄。',
          '4 号自己占第 4 格。z 是 3 号发给 4 号的内容，所以它落在第 3 格。现在沿竖直方向看，只有这一列可能不同。'
        ][i],
        math:`${['x','y','z'][i]} = ${sent[i]} → ${who} 号记 ${vector(row(who))}`,
        ask:`刚收到直接消息，还没交换记录。${who} 号的第 0 轮整行是什么？`,
        choices:ids.map(v => vector([1,2,v,4])), answer:vector(row(who)),
        hint:`找“3 号 → ${who} 号”的箭头，按发信人的编号放入格子。`,
        visual:table(header,good.map((n,j) => [person(n),...(j <= i ? row(n) : [1,2,'？',4])]),i)
      }));
      const two = ballot(1,2);
      const summary = third === 'nil' ? '三个数各得一票。大家都有完整消息，但没有哪个数过半，所以统一填 nil。'
        : `数字 ${third} 得到 ${count(sent,third)} 票，超过三票的一半。即使自己直接听到另一个数，也采用这个多数值。`;
      return {
        prompt:`同步口信题。1、2、4 号诚实，分别向所有人报 1、2、4。第 0 轮，故障的 3 号给 1、2、4 号分别报 ${x}、${y}、${z}。第 1 轮诚实者交换整行，3 号向每人转述 (4, 1, 3, 1)。从每个人的记录推到最终向量（vector）。`,
        code:`3 → 1   x = ${x}\n3 → 2   y = ${y}\n3 → 4   z = ${z}`,
        steps:[...raw,{
          title:'第 1 轮，只看第 3 列',
          why:`站在 1 号的位置，先拿自己记的 ${x}，再拿 2 号和 4 号转述的 ${y}、${z}。划掉 3 号对自己的转述。另两人只是先写自己的票，三张票的内容相同。${summary}`,
          math:`1 号的三票 ${vector(ballot(1,3))} → ${third}`,
          ask:'交换整行后，1 号最终在第 3 格写什么？',
          choices:['1','2','3','4','nil'], answer:String(third),
          hint:'把三位诚实者第 0 轮的第 3 格圈起来。找一个至少出现两次的数。',
          visual:votes(good.map(n => [person(n),ballot(n,3)]))
        },{
          title:'把手指移到第 2 列',
          why:'1 号直接收到 2。3 号说自己听到 1，4 号说自己听到 2。此时划掉的是 2 号自己转述的第 2 格。3 号的错误转述仍要计入，但无法改变结果。2 号本人则直接保留自己的数。',
          math:`1 号读到 ${vector(two)} → ${cell(1,2)}`,
          ask:'1 号核对第 2 列。按“直收、3 号转述、4 号转述”排序，哪三张票有效？',
          choices:['(2, 2, 2)','(2, 1, 2)','(1, 3, 4)','(2, 3, 2)'], answer:vector(two),
          hint:'3 号转述的整行里取第 2 个数。原报数人的直收消息保留，只排除他再次转述自己的那一格。',
          visual:table(['1 号的依据','第 2 格','处理'],[['自己直收',2,'计入'],['2 号转述',2,'排除本人复述'],['3 号转述',1,'计入'],['4 号转述',2,'计入']],2)
        },{
          title:'拼回完整向量',
          why:`换到 4 号。第 1、2 列都有两票诚实报告，第 3 列用三位诚实者的记录，第 4 列直接写自己的 4。对 1、2 号重复这个过程，得到完全相同的四格。故障者那格只要求大家相同。`,
          math:`1、2、4 号最终均为 ${vector(result(4))}`,
          ask:'4 号最终写下哪一整行？按 1、2、3、4 的原报数顺序选。',
          choices:[1,2,3,4,'nil'].map(v => vector([1,2,v,4])).concat(vector([4,1,third,4])),
          answer:vector(result(4)),
          hint:'先固定自己和另外两名诚实者的格子。检查第 3 格是否采用了投票后的值。',
          visual:table(['4 号填哪列','取用的票','填入'],ids.map(j => [`第 ${j} 列`, j === 4 ? '自己的原值' : ballot(4,j).join('、'),cell(4,j)]),2)
        }],
        takeaway:`从 ${vector(sent)} 到 ${vector(result(1))}。自检时比对三位诚实者的四格，不能只比第 3 格。${third === 'nil' ? '再把 x 改成 y，看哪一格改变。' : '再将 x、y、z 设为 1、2、4，试试没有多数的情形。'}`
      };
    }
  },{
    id:'counter', rank:'P0', title:'六人两轮反例', en:'Counterexample', section:'4.5', link:'s4-5',
    brief:'让两位诚实者得到不同的多数，找出改变结论的那一票。',
    formulas:['看第 5 列，排除 5 号本人的再次转述','直收 1 票 + 其余诚实者 3 票 + 6 号 1 票','5 张票中至少 3 张相同才过半'],
    trap:'第 0 轮听到不同数字还不足以构成反例，要展示两名诚实者最后真的填得不同。',
    make(pick) {
      const a = pick('5 给 1、2 的值',[1,3,5,7,9]);
      const b = pick('5 给 3、4 的值',[2,4,6,8]);
      const plain = [a,a,b,b], one = [...plain,a], two = [...plain,b];
      return {
        prompt:`沿用四人题的两轮口信规则。1 至 4 号诚实，5 和 6 号串通。只看第 5 列。5 号先给 1、2 号报 ${a}，给 3、4 号报 ${b}。接着 6 号对 1 号声称听到 ${a}，对 2 号声称听到 ${b}。检验一致性（agreement）。`,
        steps:[{
          title:'先凑齐四位诚实者的票',
          why:`以 1 号为例，自己直收 ${a}，2 号转述 ${a}，3、4 号各转述 ${b}。换成 2 号，他与 1 号互换直收和转述的角色。两人拥有相同的四票。`,
          math:`${vector(plain)} → ${a}、${b} 各 2 票`,
          ask:`先把 6 号的票放在一旁。1 号手上的四张诚实报告里，有多少张写着 ${a}？`,
          answer:count(plain,a), unit:'票',
          hint:'只数 1 到 4 号各自直接听到的内容。5 号的第二轮自述不计。',
          visual:table(['记录来自','1 号看到','2 号看到'],plain.map((v,i) => [person(i+1),`${i===0?'直收':'转述'} ${v}`,`${i===1?'直收':'转述'} ${v}`]))
        },{
          title:'补上 1 号的第五票',
          why:`补入 6 号对 1 号的说法后，写着 ${a} 的票从 2 张变成 3 张，另一个数仍占 2 张。五票已有严格多数。`,
          math:`${vector(one)} → ${majority(one)}`,
          ask:'1 号的第 5 格最终填哪个数？请填报数值，不填票数。',
          answer:majority(one),
          hint:'先确定 6 号对谁说了什么，再把这一票放到对应的一边。',
          visual:votes([['1 号第 5 格',one]])
        },{
          title:'切换到 2 号',
          why:`2 号起点和 1 号相同。改变的是 6 号最后送来的那张票，写的是 ${b}。于是 ${b} 拿到了三票。诚实者会如实转述，故障者却可以向不同的人发送不同说法。`,
          math:`${vector(two)} → ${majority(two)}`,
          ask:'2 号的第 5 格最终填哪个数？仍然填报数值。',
          answer:majority(two),
          hint:'重新从那四张共同的票开始，别把 1 号收到的末票带过来。',
          visual:votes([['1 号第 5 格',one],['2 号第 5 格',two]])
        },{
          title:'确定反例推翻了什么',
          why:`同是诚实者，1 号写 ${a}，2 号写 ${b}。同一列有分歧，完整向量当然不同。一个合法输入就足以推翻“照搬这套两轮法总能一致”的保证。评价其他协议需要另行证明。`,
          math:`${a} ≠ ${b} → 两份名单不同`,
          ask:'仅凭上面这个例子，哪一句可以严格推出？',
          choices:['六人每次都会分歧','照搬两轮法可能失去一致性','所有协议都已被这个例子否定'],
          answer:'照搬两轮法可能失去一致性',
          hint:'区分“存在一次失败”和“每次都会失败”。',
          visual:table(['诚实者','共用四票','6 号补票','第 5 格'],[['1 号',vector(plain),a,majority(one)],['2 号',vector(plain),b,majority(two)]],1)
        }],
        takeaway:`背下构造的方法。先把共同的四票平分给 ${a} 和 ${b}，再让 6 号对不同人各补一边。这样连开始听到相同消息的 1、2 号都会分歧。`
      };
    }
  },
  {
    id:'threshold', rank:'P1', title:'容错人数与轮数', en:'Fault tolerance', section:'4.5', link:'m-threshold',
    brief:'从人数反推容错上限，再为目标故障数设计规模和轮数。',
    formulas:['至少需要 n = 3m + 1 人','最多容忍 m = ⌊(n − 1) ÷ 3⌋ 人','课堂口信算法共 m + 1 轮，编号 0 至 m'],
    trap:'正好三分之一也超出保证范围。目标故障数与现有人数实际能容忍的上限可能不同。',
    make(pick) {
      const n = pick('现有人数 n',[6,4,5,7,8,9,10,13,20,31]);
      const m = pick('目标故障人数 m',[2,1,3,4,5,6,7,8]);
      const capacity = Math.floor((n-1)/3), min = 3*m+1;
      const extra = Math.max(0,min-n);
      const relation = extra ? `现有 ${n} 人，离门槛还差 ${extra} 人`
        : n === min ? '现有人数恰好达标' : `现有人数超过最低要求 ${n-min} 人`;
      return {
        prompt:`同步口信模型中，每人都能直接联系其他人，消息没有可转交的数字签名。现有 ${n} 人，包括可能的故障者。团队希望保证容忍 ${m} 人故障。求当前上限、目标人数、缺口和达到目标后的轮数（rounds）。`,
        steps:[{
          title:'现有人数能保多少',
          why:`保证要求故障人数严格小于总人数的三分之一。先减 1，再除以 3，只取完整的组数。${n-1} 里有 ${capacity} 个完整的 3。多容忍一人就需要 ${3*(capacity+1)+1} 人，超出了现在的 ${n} 人。`,
          math:`⌊(${n} − 1) ÷ 3⌋ = ⌊${n-1} ÷ 3⌋ = ${capacity}`,
          ask:`只看现在的 ${n} 人，最多保证容忍几人故障？`,
          answer:capacity, unit:'人',
          hint:'向下取整就是只留整数部分。先减 1 可以处理人数恰好为 3 的倍数的情况。',
          visual:table(['尝试容忍','至少要有','现有规模'],[capacity,capacity+1].map(f => [personCount(f),personCount(3*f+1),n>=3*f+1?'满足':'不足']))
        },{
          title:'按目标反推最低人数',
          why:`这一步换用题目希望容忍的 ${m} 人。三倍只有 ${3*m} 人，故障比例恰好等于三分之一。需要再添一位让比例降到界限之下。总数已经包括可能故障的人。`,
          math:`3 × ${m} + 1 = ${min}`,
          ask:`若要保证容忍 ${m} 个故障者，总人数最少是多少？`,
          answer:min, unit:'人',
          hint:'用目标故障数乘 3，再考虑严格小于的条件。',
          visual:flow([['目标故障',m],['三倍',3*m],['最低总数',min]],['× 3','+ 1'])
        },{
          title:'只补不足的人数',
          why:`把刚算出的最低规模和现有规模比较。${relation}。如果差值小于等于零，新增人数填零。`,
          math:`max(0, ${min} − ${n}) = ${extra}`,
          ask:'在现有团队基础上最少还要增加多少人？够用就填 0。',
          answer:extra, unit:'人',
          hint:'用最低总人数减现有人数，增加人数不能是负数。',
          visual:bars([['已有',n],['目标最低',min]],'人')
        },{
          title:'把最初的发送也算上',
          why:`假设人数已经达标。第 0 轮直接报数，接下来走 ${m} 轮转述。轮次从零开始编号，所以最后一轮的编号比总轮数少一。${m === 2 ? '七人容两人的例子中，第 2 轮结束后先在各分支取多数，再把分支结论和直收票合并。' : '每次转述都沿新路径传递，路径中不重复同一个人。'}`,
          math:`1 + ${m} = ${m+1} 轮，编号 0 至 ${m}`,
          ask:`人数达标后，课堂算法若按容忍 ${m} 人设计，连最初报数在内共几轮？`,
          answer:m+1, unit:'轮',
          hint:'轮次包括一次直接发送，之后的转述轮数由目标故障数决定。',
          visual:split([['直接报数',1],['后续转述',m]],'轮')
        }],
        takeaway:`${n} 人最多保证容忍 ${capacity} 人。目标为 ${m} 人时至少需要 ${min} 人，采用 ${m+1} 轮口信算法。这个轮数不能直接当作实际 PBFT 的阶段数。`
      };
    }
  },{
    id:'blind', rank:'P2', title:'RSA 盲签名四步', en:'RSA blind signature', section:'4.2', link:'w-rsa',
    brief:'拆开幂运算，亲手找到能消掉遮挡的逆元，再验签。',
    formulas:['盲化 m′ = (m × rᵉ) mod n','盲签 s′ = (m′)ᵈ mod n','去盲 s = (s′ × r⁻¹) mod n','验签 sᵉ mod n 应等于原消息 m'],
    trap:'逆元满足乘积余 1。验签则应还原原消息，两个检验看的是不同的数。',
    make(pick) {
      const m = pick('原券号 m',[5,4,2,7,8,10,13,14,16,19]);
      const r = pick('遮挡数 r',[2,4,5,7,8,10,17]);
      const n = 33;
      const rem = value => value % n;
      const divide = value => `${value} = ${Math.floor(value/n)} × ${n} + ${rem(value)}`;
      const raw = m*r**3, masked = rem(raw);
      const sq = rem(masked*masked), fourth = rem(sq*sq);
      const product = fourth*sq*masked, signed = rem(product);
      let inv = 1;
      while (rem(r*inv) !== 1 && inv < n) inv++;
      const k = (r*inv-1)/n;
      const clear = rem(signed*inv), checked = rem(clear**3);
      return {
        prompt:`用小整数演示盲签名。券号 m = ${m}，用户选与 33 互质的遮挡数 r = ${r}。模数 n = 33，公钥指数 e = 3，签名者私钥指数 d = 7。mod 33 表示除以 33 只保留余数。跟着用户、签名者、验签人算一圈。`,
        steps:[{
          title:'① 用户先遮住券号',
          why:`先把 ${r} 连乘三次，得到 ${r**3}。再乘原券号 ${m}。把积每 33 个划成一组，剩下 ${masked}。用户把这个余数交给签名者，自己留着 r。`,
          math:`${m} × ${r}³ = ${raw}，${divide(raw)}`,
          ask:'用户交出的盲化消息 m′（blinded message）是多少？填 0 到 32 的余数。',
          answer:masked,
          hint:'先对遮挡数使用公开指数 e，原券号只乘一次。',
          visual:flow([['遮挡数',r],['三次方',r**3],['乘券号',raw],['送出 m′',masked]],['立方',`× ${m}`,'取余'])
        },{
          title:'② 签名者拆开七次方',
          why:`7 = 4 + 2 + 1。先平方取余，得到 ${sq}。把这个余数再平方取余，得到四次方的余数 ${fourth}。最后乘回二次方和一次方的余数。中途丢掉的都是 33 的整倍数，所以最终余数不变。`,
          math:`${masked}⁷ mod 33 = (${fourth} × ${sq} × ${masked}) mod 33 = ${signed}`,
          ask:'签名者用私钥指数 d 对 m′ 做幂运算，返回的盲签名 s′ 是多少？',
          answer:signed,
          hint:'依次求 m′ 的二次方、四次方余数，用四次方 × 二次方 × 一次方凑出七次方。',
          visual:table(['幂次','这次算什么','除以 33 余几'],[['一次',masked,masked],['二次',`${masked} × ${masked}`,sq],['四次',`${sq} × ${sq}`,fourth],['七次',`${fourth} × ${sq} × ${masked} = ${product}`,signed]],3)
        },{
          title:'③ 去盲前，先找逆元',
          why:`找一个正整数 t，使 ${r} × t 除以 33 余 1。试 33 的整倍数加 1，直到可以被 ${r} 整除。第一个合适的数是 ${k} × 33 + 1 = ${r*inv}，除以 ${r} 得 ${inv}。这就是模逆元。`,
          math:`${r} × ${inv} = ${r*inv} = ${k} × 33 + 1`,
          ask:`模 33 下，遮挡数 ${r} 的最小正逆元 r⁻¹ 是多少？`,
          answer:inv,
          hint:`按 34、67、100……的顺序试。找到能被 ${r} 整除的数，填商。`,
          visual:table(['尝试次数','33 × 次数 + 1',`能被 ${r} 整除吗`],Array.from({length:k},(_,i) => [i+1,33*(i+1)+1,i+1===k ? `能，商是 ${inv}` : '不能']),k-1)
        },{
          title:'③ 用户消掉遮挡',
          why:`签名者把盲化消息提升到七次方，原来的遮挡部分变成 r 的 21 次方。本例 33 = 3 × 11，指数按 φ(33) = (3 − 1) × (11 − 1) = 20 化简。因为 r 与 33 互质，r²⁰ 除以 33 余 1，所以 r²¹ 只剩一个 r。乘逆元就能把它变成 1，留下原券号的签名。`,
          math:`${signed} × ${inv} = ${signed*inv}，${divide(signed*inv)}`,
          ask:'用逆元处理返回的盲签名 s′，得到的去盲签名 s 是多少？',
          answer:clear,
          hint:'将上一步的逆元乘在签名者返回的数字上，然后除以 33 取余。',
          visual:flow([['返回 s′',signed],['乘逆元',signed*inv],['签名 s',clear]],[`× ${inv}`,'取余'])
        },{
          title:'④ 用公钥验签',
          why:`拿到去盲签名 ${clear} 后，任何人都能用公开指数 3 检查。${divide(clear**3)}。余数和最初的券号 ${m} 相等，所以验签通过。`,
          math:`${clear}³ mod 33 = ${clear**3} mod 33 = ${checked}`,
          ask:'验签人把 s 的三次方除以 33，余数是多少？',
          answer:checked,
          hint:'用公开指数 e，对象是去盲后的签名。最后和最初的 m 比较。',
          visual:flow([['去盲签名',clear],['三次方',clear**3],['验得券号',checked]],['立方','取余'])
        }],
        takeaway:`券号 ${m} → 盲化值 ${masked} → 盲签名 ${signed} → 去盲签名 ${clear} → 验回 ${checked}。小整数只用来练手算，真实方案还要处理安全参数、编码和随机性。`
      };
    }
  },
  {
    id:'age', rank:'P2', title:'币龄与持有门槛', en:'Coin age', section:'4.1', link:'s4-1',
    brief:'分批记币天，区分尚未达标、刚满门槛和超过上限。',
    formulas:['原始币天 = 各批数量 × 各自持有天数，再相加','本题未满 30 天计 0，满 30 天后按实际天数计，最多 90 天','有效币天 = 各批数量 × 各自计入天数，再相加'],
    trap:'把 30 天当作扣除额，或先将两批天数相加再判断资格。每批要单独过门槛。',
    make(pick) {
      const a = pick('甲批数量（枚）',[10,1,5,25,40,100]);
      const x = pick('甲批持有（天）',[10,29,30,31,60,89,90,91,100]);
      const b = pick('乙批数量（枚）',[20,2,4,10,15,50]);
      const y = pick('乙批持有（天）',[5,29,30,35,45,90,91,120]);
      const days = v => v<30 ? 0 : Math.min(v,90);
      const raw = a*x+b*y, valid = a*days(x)+b*days(y);
      function qualify(name,num,d) {
        const eligible = days(d);
        const reason = d<30 ? `距离满 30 天还差 ${30-d} 天。这一批暂时不计入，持有的币仍在。`
          : d>90 ? `已经达到门槛，但超过 90 天的 ${d-90} 天没有额外权重。`
          : `已经持满 30 天，且未超过 90 天。达到门槛后从第一天开始算，${d} 天全部计入。`;
        return {
          title:`单独检查${name}批`,
          why:`${name}批有 ${num} 枚，每枚已放 ${d} 天。${reason}先确定可以计入的天数，再乘枚数。`,
          math:`${d} 天 → 计 ${eligible} 天 → ${num} × ${eligible} = ${fmt(num*eligible)} 币天`,
          ask:`${name}批每枚持有 ${d} 天，应用门槛和上限后，每枚计入几天？`,
          answer:eligible, unit:'天',
          hint:'先检查是否满 30 天，满了才比较实际天数和 90 天的上限。',
          visual:bars([['实际持有',d],['起算门槛',30],['天数上限',90],['实际计入',eligible]],'天')
        };
      }
      return {
        prompt:`早期权益证明（PoS）课堂模型中，甲批 ${a} 枚放了 ${x} 天，乙批 ${b} 枚放了 ${y} 天。先算原始币龄，再按每批满 30 天才计入、最多计 90 天的规则重算。一枚币放一天叫一个币天（coin-day）。`,
        steps:[{
          title:'先算没有限制的币天',
          why:`甲批的每一枚都贡献 ${x} 天，共 ${fmt(a*x)} 币天。乙批每枚贡献 ${y} 天，共 ${fmt(b*y)} 币天。两批放的时间可能不同，所以先分别相乘再相加。`,
          math:`${a} × ${x} + ${b} × ${y} = ${fmt(raw)} 币天`,
          ask:'先忽略 30 天门槛和 90 天上限，两批合计多少原始币天？',
          answer:raw, unit:'币天',
          hint:'每一批都把枚数乘自己的天数。注意题目要的是合计。',
          visual:split([['甲批',a*x],['乙批',b*y]],'币天')
        },qualify('甲',a,x),qualify('乙',b,y),{
          title:'把合格的币天加起来',
          why:`甲批计 ${fmt(a*days(x))} 币天，乙批计 ${fmt(b*days(y))} 币天。${valid===0?'两批都未满 30 天，即使原始币天很多，有效币天仍为零。':valid===raw?'两批都在可全额计入的范围，有效值等于原始值。':`门槛与上限合计使 ${fmt(raw-valid)} 个原始币天没有计入。`}`,
          math:`${a} × ${days(x)} + ${b} × ${days(y)} = ${fmt(valid)} 币天`,
          ask:'按题设规则，现在两批合计有多少有效币天？',
          answer:valid, unit:'币天',
          hint:'沿用刚算出的计入天数，分别乘原来的枚数。结果不能大于原始币天。',
          visual:table(['批次','枚数','持有天数','计入天数','有效币天'],[['甲',a,x,days(x),a*days(x)],['乙',b,y,days(y),b*days(y)],['合计',a+b,'—','—',valid]],2)
        }],
        takeaway:`原始 ${fmt(raw)} 币天，应用本题门槛后为 ${fmt(valid)} 币天。把甲批持有天数从 29 改到 30，单是甲批就会多出 ${fmt(30*a)} 个有效币天。课堂模型中用于出块的币龄随后重新起算。`
      };
    }
  },{
    id:'halving', rank:'P2', title:'比特币区块补贴减半', en:'Bitcoin halving', section:'3.5', link:'s3-5',
    brief:'从区块高度判断减半次数，再分开算补贴、交易费和时间。',
    formulas:['减半次数 k = ⌊区块高度 ÷ 210,000⌋','每块补贴 = 50 ÷ 2ᵏ BTC','矿工本块收入 = 补贴 + 本块交易费','一段间隔的年数 ≈ 210,000 × 平均分钟数 ÷ 60 ÷ 24 ÷ 365'],
    trap:'币价和日历都不触发减半。区块高度达到边界时新补贴立即生效，交易费另加。',
    make(pick) {
      const height = pick('区块高度',[840000,209999,210000,210001,419999,420000,630000,839999,1050000,1260000]);
      const fee = pick('本块交易费（BTC）',[0.25,0.01,0.05,0.1,0.5,1.2]);
      const minutes = pick('平均分钟／块',[10,8,9,11,12]);
      const gap = 210000, k = Math.floor(height/gap), subsidy = 50/2**k;
      const total = Number((subsidy+fee).toFixed(8));
      const duration = gap*minutes, years = Number((duration/60/24/365).toFixed(2));
      const at = k*gap, next = at+gap;
      return {
        prompt:`比特币起始区块补贴为 50 BTC，从高度 0 开始，每 210,000 块减半一次（halving）。题设区块高度 ${fmt(height)}，该块交易费合计 ${fee} BTC。另假设每块平均用 ${minutes} 分钟，按 365 天一年估计一次完整间隔。`,
        steps:[{
          title:'数跨过了几条边界',
          why:`第一段从高度 0 到 209,999。刚到 210,000 就已经发生第一次减半。当前高度落在 ${fmt(at)} 至 ${fmt(next-1)}，除以 210,000 后只保留整数部分。`,
          math:`${fmt(height)} = ${k} × 210,000 + ${fmt(height-at)}`,
          ask:'到这个区块为止，补贴一共减半了多少次？',
          answer:k, unit:'次',
          hint:'除以 210,000，取整数商。如果恰好整除，刚跨过的边界也算。',
          visual:table(['区间起点','区间终点','已减半次数'],[...new Set([Math.max(k-1,0),k,k+1])].map(i => [fmt(i*gap),fmt((i+1)*gap-1),i]),k===0?0:1)
        },{
          title:'只对新增补贴除以二',
          why:`${k===0?'还没跨过第一条边界，保持初始补贴。':`每次只留下上一段的一半。连续 ${k} 次，相当于把 50 除以 ${2**k}。`}这是本块新产生的币，交易费下一步单独处理。`,
          math:`50 ÷ 2^${k} = 50 ÷ ${2**k} = ${subsidy} BTC`,
          ask:'这一块单独的区块补贴（subsidy）是多少 BTC？',
          answer:subsidy, unit:'BTC',
          hint:'从 50 开始，按上一步算出的次数连续除以 2。',
          visual:table(['发生次数','生效高度','每块补贴 BTC'],Array.from({length:k+1},(_,i) => [i,fmt(i*gap),50/2**i]),k)
        },{
          title:'把本块交易费加回来',
          why:`用户这批交易付了 ${fee} BTC。交易费来自已有的币，直接加在 ${subsidy} BTC 的补贴上。减半规则只改变新增补贴。`,
          math:`${subsidy} + ${fee} = ${total} BTC`,
          ask:'矿工完整领取本块补贴和所有交易费，共可获得多少 BTC？',
          answer:total, unit:'BTC',
          hint:'本块交易费是题目给定的合计值，直接参与加法。',
          visual:split([['补贴',subsidy],['交易费',fee]],'BTC')
        },{
          title:'把一个完整间隔换成年',
          why:`一整个间隔只有 210,000 块。按题设的 ${minutes} 分钟一块，先得到 ${fmt(duration)} 分钟，除以 60 换小时，再除以 24 和 365 换成年。实际出块时间有波动，年数仅为估计。`,
          math:`210,000 × ${minutes} ÷ 60 ÷ 24 ÷ 365 ≈ ${years.toFixed(2)} 年`,
          ask:'按本题的平均出块时间，两次相邻减半之间约有多少年？四舍五入到小数点后两位。',
          answer:years, unit:'年',
          hint:'用一次完整间隔的区块数乘每块耗时。最后一步再四舍五入。',
          visual:flow([['区块数','210,000'],['分钟',fmt(duration)],['小时',fmt(duration/60)],['约合年数',years.toFixed(2)]],[`× ${minutes}`,'÷ 60','÷ 8,760'])
        }],
        takeaway:`高度 ${fmt(height)} 的补贴是 ${subsidy} BTC。下一次减半从高度 ${fmt(next)} 开始。改变平均出块时间只改变估算的 ${years.toFixed(2)} 年，区块数仍是 210,000。`
      };
    }
  },{
    id:'utxo', rank:'P2', title:'比特币找零与手续费', en:'UTXO and change', section:'3.5', link:'s3-5',
    brief:'区分钱包余额和本次输入，画清哪些旧票据被花掉。',
    formulas:['输入总额 = 所有被选中旧输出之和','找零 = 输入总额 − 付款 − 手续费','普通交易的手续费 = 输入总额 − 输出总额','付款后钱包余额 = 未动用的旧输出 + 找零'],
    trap:'选中的旧输出必须整笔花掉。找零会成为新输出，手续费留作输入和输出的差额。',
    make(pick) {
      const a = pick('地址 5（BTC）',[10,11,13,15,20]);
      const b = pick('地址 6（BTC）',[5,6,7,8,9]);
      const pay = pick('付款（BTC）',[12,11,13,14]);
      const fee = pick('手续费（BTC）',[0.01,0,0.02,0.05,0.1,0.25,0.5]);
      const untouched = 2, input = a+b;
      const feeCents = Math.round(fee*100), change = ((input-pay)*100-feeCents)/100;
      const outputs = (input*100-feeCents)/100, balance = ((input-pay+untouched)*100-feeCents)/100;
      return {
        prompt:`你的钱包有三笔未花费的旧输出（UTXO）。地址 5 有 ${a} BTC，地址 6 有 ${b} BTC，地址 9 另有 ${untouched} BTC。只花地址 5、6 的两笔，向商家地址 7 支付 ${pay} BTC，手续费 ${fee} BTC，剩余找回自己的地址 8。`,
        steps:[{
          title:'只加被选中的旧输出',
          why:`把旧输出想成必须整张交出的纸钞。地址 5 和 6 的两张都交出，地址 9 的 ${untouched} BTC 继续留在钱包。于是原余额有 ${input+untouched} BTC，但这笔交易只动用了 ${input} BTC。`,
          math:`${a} + ${b} = ${input} BTC`,
          ask:'这次交易的输入（inputs）总额是多少 BTC？',
          answer:input, unit:'BTC',
          hint:'先圈出题目指定要花的两笔。钱包里另外一笔没有被引用。',
          visual:table(['旧输出所在地址','金额 BTC','交易后的状态'],[['5',a,'已花掉'],['6',b,'已花掉'],['9',untouched,'原样保留']],2)
        },{
          title:'先付商家，再扣手续费',
          why:`输入扣除商家收到的 ${pay} BTC，暂余 ${input-pay} BTC。${fee===0?'本题忽略手续费，余下全部找回。':`还要留出 ${fee} BTC 作为手续费。`}你的地址 8 会收到一笔新的找零输出。`,
          math:`${input} − ${pay} − ${fee} = ${change} BTC`,
          ask:'回到地址 8 的找零（change）是多少 BTC？',
          answer:change, unit:'BTC',
          hint:'商家要足额收款，所以从交易输入中先减付款，再减手续费。',
          visual:split([['商家',pay],['找零',change],['手续费',fee]],'BTC')
        },{
          title:'只数交易新建的输出',
          why:`这笔普通付款新建两笔输出，地址 7 收款，地址 8 找零。矿工费由输入和输出的差额体现。把 ${outputs} 从 ${input} 中减掉，正好还原 ${fee} BTC 的手续费。`,
          math:`${pay} + ${change} = ${outputs} BTC，${input} − ${outputs} = ${fee} BTC`,
          ask:'商家收款与找零合计，这笔付款交易新建的输出总额是多少 BTC？',
          answer:outputs, unit:'BTC',
          hint:'不计那笔未动用的旧输出。手续费也没有单独列为这笔付款的第三个输出。',
          visual:table(['这笔钱去哪里','金额 BTC','付款交易的新输出'],[['地址 7',pay,'是'],['地址 8',change,'是'],['手续费',fee,'否']],2)
        },{
          title:'回到自己的钱包',
          why:`商家那笔已经属于对方。你还掌握地址 9 的旧输出和地址 8 的新找零。也可以拿原余额 ${input+untouched} 减去 ${pay} 的付款和 ${fee} 的费用，核对余额。`,
          math:`${untouched} + ${change} = ${balance} BTC`,
          ask:'交易确认后，你自己的钱包合计还能花多少 BTC？',
          answer:balance, unit:'BTC',
          hint:'找回来的钱只是一部分。检查开头还有哪一笔一直留在钱包里。',
          visual:flow([['地址 9 旧输出',untouched],['地址 8 新找零',change],['钱包余额',balance]],['+','='])
        }],
        takeaway:`这笔交易满足 ${input} = ${pay} + ${change} + ${fee}。你的钱包留下 ${balance} BTC，其中只有 ${change} BTC 来自新找零。旧交易历史仍在，已经花掉的两笔不能再次使用。`
      };
    }
  });
})();
