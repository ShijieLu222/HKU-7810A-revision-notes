// 日常单位推演两套实验，链上最小单位单独用 BigInt 核算。
(() => {
  const f = n => fmt(n);
  const num = (title, why, math, ask, answer, unit, hint, visual) =>
    ({title, why, math, ask, answer, unit, hint, visual});
  const choice = (title, why, math, ask, answer, choices, hint, visual) =>
    ({title, why, math, ask, answer, choices, hint, visual});
  const table = (headers, rows, focus) => ({type:'table',headers,rows,focus});
  const flow = (items, edges) => ({type:'flow',items,edges});
  const bars = (items, unit) => ({type:'bars',items,unit});
  const split = (items, unit) => ({type:'split',items,unit});
  const round = (x,d=8) => Number(x.toFixed(d));

  calcLessons.push({
    id:'vault',rank:'P0',title:'平价金库对账',en:'Vault · mint & redeem',section:'7.2',link:'w-vault',
    brief:'从授权追到退款，用两本账查出谁还有券、谁能领钱。',
    formulas:['存入 x 枚现金 → 储备 C 加 x，供应 S 加 x','转券只换持有人，直接捐钱只增加 C','成功赎回 y 张券 → C 减 y，S 减 y','每张券能退 1 枚现金，足额要求 C ≥ S'],
    trap:'批准扣款时钱还没走。Bob 能否赎回看手中有多少券，和他以前存过多少钱无关。',
    make(pick){
      const d=pick('存入 mUSDC',[960,400,600,1000,1500]);
      const t=pick('转给 Bob 的 sUSD',[200,100,150,300,400]);
      const r=pick('申请赎回 sUSD',[100,50,150,200,300,350]);
      const gift=pick('直接捐入 mUSDC',[20,0,10,50,100]);
      const ok=r<=t, paid=ok?r:0, alice=d-t, bob=t-paid, supply=d-paid, reserve=supply+gift;
      const ledger=[['存入后',d,0,d,d],['转账后',alice,t,d,d],['赎回尝试后',alice,bob,supply,supply],['最后',alice,bob,reserve,supply]];
      const labels=['时点','Alice 的券','Bob 的券','储备 C','总供应 S'];
      return {
        intro:'画两本账，一本记金库里有多少现金，另一本记每个人手里有多少券。每个动作先判断它动了哪本账。',
        glossary:[
          ['C · mUSDC','金库保管的现金总数，按枚计。mUSDC 是实验里的模拟现金代币。'],
          ['S · sUSD','所有人手上还没销毁的券加起来，按张计。sUSD 是实验里发行的稳定币。'],
          ['x、y',`x 是存入的 ${f(d)} 枚现金。y 是实际成功退掉的券数，要先检查 Bob 能否交出申请的 ${f(r)} 张。`],
          ['1 换 1、≥、<','每张券可换回 1 枚现金，所以现金数要大于或等于券数。≥ 是大于或等于，< 是小于。'],
          ['approve、allowance','前者是授权这个动作，后者是目前还允许代扣的额度。'],
          ['deposit、mint','存款时金库先用 transferFrom 按授权代扣现金，再用 mint 新发券。'],
          ['transfer、redeem','transfer 把已有的券交给别人。redeem 是赎回，金库用 burn 销毁交回的券，再付现金。']
        ],
        origins:[
          `起初金库为空，储备从 0 记起。题干里第一个 ${f(d)} 是 Alice 钱包里的现金，授权的 ${f(d)} 是可扣上限。`,
          `第 1 步后储备仍是 0，题目还说初始券数为 0。“全部存入”指 ${f(d)} 枚，发券比例是每枚 1 张。`,
          `第 2 步的 ${f(d)} 张全在 Alice 手里。转账指令只说把其中 ${f(t)} 张转给 Bob。`,
          `第 2 步金库收到 ${f(d)} 枚现金，第 3 步 Bob 收到 ${f(t)} 张券。Bob 申请用 ${f(r)} 张券换回 ${f(r)} 枚现金，能否成功要检查两边余额。`,
          `第 3 步 Alice 剩 ${f(alice)} 张。第 4 步 ${ok?'Bob 用 '+f(t)+' 张里的 '+f(paid)+' 张成功换钱，剩 '+f(bob)+' 张。':'Bob 赎回失败，一张也没扣，手里仍有 '+f(t)+' 张。'}`,
          `从第 2 步存入的 ${f(d)} 枚中扣掉第 4 步实退的 ${f(paid)} 枚，再看题干最后的额外转款 ${f(gift)} 枚。第 5 步的 ${f(supply)} 张用于核对。`
        ],
        prompt:`实验一把 mUSDC 当现金、sUSD 当可退的券，按 1 换 1。起初金库为空，券供应和授权额度都为零。Alice 有 ${f(d)} 枚现金，授权金库扣 ${f(d)} 枚并全部存入。她转给 Bob ${f(t)} 张券，Bob 尝试赎回 ${f(r)} 张。随后${gift?'有人另向金库直接转入 '+f(gift)+' 枚现金':'没有额外转款'}。每个动作各自提交，金库有铸造和销毁权限，未暂停。最后谁有券，现金够退吗？`,
        steps:[
          num('先看授权',
            'approve 好比签一张代扣同意书。它只修改 allowance（最多允许扣多少），金库现在还没有发起扣款，Alice 也没收到券。',
            `可扣额度 0 → ${f(d)}，储备 0 → 0`,'刚完成 approve，还没调用 deposit 时，金库里有多少 mUSDC？',0,'mUSDC',
            '想想银行签了代扣协议的那一刻，账单是否已经付款。',
            table(['动作','Alice 现金','可扣额度','金库现金'],[['起初',d,0,0],['授权后',d,d,0]],1)),
          num('收钱再发券',
            `金库在 deposit 内通过 transferFrom 从 Alice 收走 ${f(d)} 枚现金。收到钱后调用 mint，把同样多的新券记到 Alice 名下。总供应 S 只数券，不把现金也算进去。`,
            `C = 0 + ${f(d)} = ${f(d)}，S = 0 + ${f(d)} = ${f(d)}`,
            '存款完成、还没转账时，全部地址合计有多少张 sUSD？',d,'sUSD','按题目的平价兑换规则，把收到的现金换成新券。',
            flow([['Alice 交现金',f(d)+' mUSDC'],['金库收到',f(d)+' mUSDC'],['Alice 领券',f(d)+' sUSD']],['代扣','铸造'])),
          num('转账只改持有人',
            `transfer 从 Alice 的券余额扣去 ${f(t)}，同时给 Bob 加上 ${f(t)}。没有新券产生，也没有现金离开金库。`,
            `Alice 剩 ${f(d)} − ${f(t)} = ${f(alice)}，两人合计 ${f(alice)} + ${f(t)} = ${f(d)}`,
            '转完券后，Alice 还剩多少 sUSD？',alice,'sUSD','只在 Alice 的券余额里做减法。',
            split([['Alice 留下',alice],['Bob 收到',t]],'sUSD')),
          num('检查这次退款',
            `金库有 ${f(d)} 枚现金，能覆盖申请。接下来 burn 要从 Bob 的余额销毁 ${f(r)} 张券。${ok?'Bob 手里的券足够，销毁成功，金库退回等量现金。这个实验用金库的角色销毁，无需 Bob 再授权。':'Bob 的券不够，整笔赎回回滚，不会自动退一部分。前面成功的转账仍有效。'}`,
            `现金 ${f(d)} ≥ ${f(r)}，券数 ${f(t)} ${ok?'≥':'<'} ${f(r)}。实退 ${f(paid)} 枚，Bob 余券 ${f(t)} − ${f(paid)} = ${f(bob)} 张`,
            '这一次 Bob 钱包实际收到多少 mUSDC？',paid,'mUSDC','先核对现金，再核对 Bob 的券。实验不拆分申请。',
            table(['Bob','手里的券','已收现金'],[['申请前',t,0],['申请后',bob,paid]],1)),
          num('用两人余额复算',
            `所有还在外面的券都在这两人手里。把余额加起来，再用原供应减去成功销毁量来复核。${ok?'现金和券同步减少。':'刚才没能销毁任何券。'}`,
            `S = ${f(alice)} + ${f(bob)} = ${f(d)} − ${f(paid)} = ${f(supply)}`,
            'Bob 这次操作结束后，sUSD 总供应 S 是多少？',supply,'sUSD','一张券从甲转给乙，仍然只算一张。',
            table(labels,ledger.slice(0,3),2)),
          num('最后查储备',
            gift?'直接向金库地址转现金，没有调用 deposit，也没有触发 mint。储备增加，任何人的券都没有增加。只要求足额时应比较 C ≥ S。':'这次没有额外转款，正常存取使储备和供应同步变化。试着把直接捐入改成正数，再想想为什么 C 等于 S 会过于严格。',
            `C = ${f(d)} − ${f(paid)} + ${f(gift)} = ${f(reserve)} 枚，C − S = ${f(reserve)} − ${f(supply)} = ${f(gift)}`,
            '所有动作结束后，金库实际有多少 mUSDC？',reserve,'mUSDC','从存入的现金中减掉实际付给 Bob 的钱，再加上额外转款。',
            table(labels,ledger,3))
        ],
        takeaway:`Alice 余 ${f(alice)} 张券，Bob 余 ${f(bob)} 张。金库有 ${f(reserve)} 枚现金，能按数量覆盖 ${f(supply)} 张券。若暂停销毁，即使现金足够也可能暂时退不了。`
      };
    }
  },{
    id:'ratio',rank:'P1',title:'抵押率正算与反算',en:'Collateral ratio',section:'1.5',link:'t-ratio',
    brief:'从借款倒推押几枚，再换个币价重算借款上限。',
    formulas:['最低抵押价值 = 目标债务 × 最低抵押率','所需枚数 = 最低抵押价值 ÷ 单价','抵押率 = 抵押市值 ÷ 债务 × 100%','总借款上限 = 当前抵押市值 ÷ 最低抵押率'],
    trap:'借款是分母。总借款上限里已经包括旧债，算可追加借款时还要扣掉旧债。',
    make(pick){
      const debt=pick('借款额（美元）',[100,200,400,1000,1000000]);
      const price=pick('初始单价（美元）',[50,25,0.5,5,10]);
      const min=pick('最低抵押率（%）',[150,160,180,200]);
      const move=pick('价格涨跌（%）',[-20,20,-40,-10,0,10]);
      const initial=debt*min/100, qty=round(initial/price), now=round(price*(100+move)/100);
      const value=initial*(100+move)/100, cr=min*(100+move)/100, cap=debt*(100+move)/100;
      const extra=Math.max(0,cap-debt), factor=min/100;
      const change=move===0?'不变':(move>0?'上涨':'下跌')+Math.abs(move)+'%';
      return {
        intro:'先用借款条件反推需要押多少，再保持枚数不变，按新价格重算这批币能支持的借款。',
        glossary:[
          ['债务、抵押市值',`你欠 ${f(debt)} 美元。抵押市值是押在合约里的币按当时单价合计值多少钱，两者都用美元。`],
          ['最低抵押率',`题设的借款门槛 ${min}%，每借 100 美元至少要押价值 ${min} 美元的币。实际抵押率会随币价变化。`],
          ['% 与倍数','百分号表示除以 100。写成倍数时去掉百分号并把前面的数除以 100。反过来，倍数乘 100 再加百分号。'],
          ['价格涨跌',`涨跌以原价每枚 ${f(price)} 美元为基准，原价算 100%。上涨就加，下跌就减。`],
          ['百分点','比较两个百分比时，直接相减得到相差的百分点。例如 110% 和 100% 相差 10 个百分点。']
        ],
        origins:[
          `借款额 ${f(debt)} 美元和门槛 ${min}% 都在题干里。“刚好押够”表示取门槛的等号。`,
          `第 1 步求出要押 ${f(initial)} 美元。此时还在办借款，题干给出的初始单价是每枚 ${f(price)} 美元。`,
          `第 2 步押了 ${f(qty)} 枚。原价每枚 ${f(price)} 美元，题设价格${change}，${move?'相对于原价的比例是 100% '+(move>0?'+':'−')+' '+Math.abs(move)+'%。':'仍按原价的 100% 计。'}`,
          `第 3 步估值是 ${f(value)} 美元。题目不计利息、未还款，所以分母仍是借来的 ${f(debt)} 美元。`,
          `第 3 步给出 ${f(value)} 美元的抵押品。门槛沿用第 1 步的 ${min}%（${f(factor)} 倍），第 4 步算出的 ${f(cr)}% 只描述当前情况。`,
          `第 5 步允许的总债务为 ${f(cap)} 美元，题干里的旧债 ${f(debt)} 美元已占用其中的额度。`
        ],
        prompt:`你打算借入价值 ${f(debt)} 美元的稳定币。每枚抵押币值 ${f(price)} 美元，借款后抵押率至少为 ${min}%。先刚好押够，再假设单价${change}。抵押币可以拆分，不计利息，不还款也不执行清算。要押多少枚？按最新报价还能借多少？`,
        steps:[
          num('先算需要押多少钱',
            `每借 1 美元，要押价值 ${f(factor)} 美元的币。借了多少个 1 美元，就需要多少份这样的保障，所以乘这个倍数。百分号已经表示除以 100，只换算一次。`,
            `${min}% = ${min} ÷ 100 = ${f(factor)}，最低抵押价值 = ${f(debt)} × ${f(factor)} = ${f(initial)} 美元`,
            '刚好达到借款要求，抵押品至少要值多少美元？',initial,'美元','先还原百分数，再考虑抵押价值要比借款高还是低。',
            split([['对应本金',debt],['超额部分',initial-debt]],'美元')),
          num('把美元换成枚数',
            `每一枚都贡献 ${f(price)} 美元的抵押价值。要凑到 ${f(initial)} 美元，问里面装得下多少个 ${f(price)}。反过来用枚数乘原价就能核对。`,
            `${f(initial)} ÷ ${f(price)} = ${f(qty)} 枚`,
            '按初始单价，最少要存入多少枚抵押币？',qty,'枚','已知总价和每枚单价，求数量。',
            flow([['需要的价值',f(initial)+' 美元'],['每枚单价',f(price)+' 美元'],['抵押数量',f(qty)+' 枚']],['÷','='])),
          num('只更新币价',
            `价格${change}，新单价等于原来的 ${100+move}%。合约里还锁着 ${f(qty)} 枚，币的数量和债务都没有随报价变化。用原来的枚数乘现在的单价。`,
            `新价倍数 = ${move?'(100 '+(move>0?'+':'−')+' '+Math.abs(move)+')':'100'} ÷ 100 = ${f((100+move)/100)}\n新单价 = ${f(price)} × ${f((100+move)/100)} = ${f(now)} 美元/枚\n总值 = ${f(qty)} × ${f(now)} = ${f(value)} 美元`,
            '价格变化后，所有抵押币合计值多少美元？',value,'美元','先用 100% 加上带正负号的涨跌幅，再乘原抵押总值。',
            table(['时点','枚数','单价（美元）','抵押总值（美元）'],[['最初',qty,price,initial],['现在',qty,now,value]],1)),
          num('重算每一元债的保障',
            `把价值放在分数上面，把仍欠的 ${f(debt)} 美元放在下面。每欠 1 美元，现在有 ${f(cr/100)} 美元抵押。${move?'从 '+min+'% 到 '+f(cr)+'%，相差 '+f(Math.abs(min-cr))+' 个百分点。':'报价不变，比例也保持在初始门槛。'}`,
            `${f(value)} ÷ ${f(debt)} = ${f(cr/100)} 倍，写成百分数是 ${f(cr/100)} × 100% = ${f(cr)}%`,
            '现在的抵押率是百分之几？填百分号前的数。',cr,'%','先用能支持债务的资产除以债务，再换成百分数。',
            bars([['当前抵押价值',value],['欠款',debt],['原借款要求',initial]],'美元')),
          num('反推总借款上限',
            `倒过来问这堆抵押品能支持多少债务。每借 1 美元要用掉 ${f(factor)} 美元的抵押价值，所以要除以最低倍数。用题定门槛，不用刚算出的实际比例。`,
            `${f(value)} ÷ ${f(factor)} = ${f(cap)} 美元`,
            '按现在的价格、原借款门槛，允许的总债务上限是多少美元？',cap,'美元','第一步是借款额乘倍数，现在反过来求借款额。',
            flow([['当前总值',f(value)],['要求倍数',f(factor)],['总债务上限',f(cap)]],['÷','='])),
          num('扣掉已经借的部分',
            cap>debt?'上限比旧债高，差额才是还能借的数。把新旧债相加，正好回到上一步。':cap===debt?'现有借款正好用完额度，追加一笔正数债务就会低于门槛。':'目前旧债已经超过按现价能新开的额度。可追加金额最低为零。单凭借款门槛不能断定可以清算。',
            `上限 − 旧债 = ${f(cap)} − ${f(debt)} = ${f(cap-debt)}，可追加 ${f(extra)} 美元`,
            '不补抵押品、不还旧债，最多还能新借多少美元？',extra,'美元','可新增金额不能是负数。',
            bars([['总债务上限',cap],['旧债',debt],['可追加',extra]],'美元'))
        ],
        takeaway:`初始抵押 ${f(qty)} 枚，现在抵押率 ${f(cr)}%。用 ${f(cap)} × ${f(factor)} = ${f(value)} 美元复核借款上限。下一题另给清算条件。`
      };
    }
  });

  calcLessons.push({
    id:'liquidation',rank:'P1',title:'清算线与奖励上限',en:'Liquidation & bonus',section:'7.6',link:'w-loan',
    brief:'判断边界，算清算人实际拿到几枚，谁承担差额。',
    formulas:['合约抵押率读数 = floor(抵押品市值 × 100 ÷ 债务金额)','借款或取回后须 ≥ 150%，清算须 < 120%','清算边界单价 = 债务金额 × 1.20 ÷ 抵押枚数','清算目标枚数 = 债务金额 × 1.10 ÷ 现价，最多拿走原有抵押枚数'],
    trap:'跌破 150% 不等于可以清算。奖励按债务算，最多只能给出仓位中剩下的抵押品。',
    make(pick){
      const amount=pick('押入 mWETH',[1,2,3,4]);
      const debt=pick('旧债 sUSD',[1000,2000,3000,4000]);
      const price=pick('现价（美元/枚）',[1150,1200,1190,1100,1050,1000,900,1500,1600,1800]);
      const value=amount*price, rate=value*100/debt, cr=Math.floor(rate);
      const eligible=cr<120, line=debt*120/100/amount, target=debt*110/100, take=Math.min(amount,target/price);
      const received=round(take,5), got=Math.min(target,value), gain=got-debt;
      const policy=eligible?'可以清算':cr<150?'不能清算，也不能再借':'不能清算，现仓达到借款线';
      const coverage=cr===120?'刚好等于 120%，还没有跌破。':cr===150?'恰在 150%，此时多借一点就会低于借款线。':cr>150?'可以考虑再借，但必须用新增债务后的比例复查。':eligible?'严格低于 120%，第三方才有资格发起清算。':'低于借款要求，但还没有跌破清算线。';
      const origins=[
        `用题干中锁着的 ${amount} 枚 mWETH 和现价 ${f(price)} 美元/枚。Alice 转给 Bob 的 ${f(debt)} sUSD 是借来的钱。`,
        `分子用第 1 步估出的 ${f(value)} 美元。分母是旧债 ${f(debt)} sUSD × 1 美元/枚。乘 100 是把倍数换成百分数的读数。`,
        `拿第 2 步的 ${f(cr)}% 对照实验给定的两条线。120% 查旧仓能否被清算，150% 查借款或提走抵押品后的仓位。`
      ];
      const steps=[
        num('先给抵押物标价',
          `Alice 把借来的币转给 Bob，只是换了持币人。debtOf(Alice) 仍是 ${f(debt)} sUSD，抵押的 ${f(amount)} 枚 mWETH 也没被转走。现价决定它们合计能值多少钱。`,
          `${f(amount)} × ${f(price)} = ${f(value)} 美元`,
          '现在仓位里的抵押品总值多少美元？',value,'美元','只乘抵押数量和最新的每枚单价。',
          flow([['抵押数量',amount+' 枚'],['每枚报价',f(price)+' 美元'],['抵押总值',f(value)+' 美元']],['×','='])),
        num('按代码读抵押率',
          `除以债务是要看每欠 1 美元有多少抵押。代码先乘 100 再做整数除法，保住小于 1 倍的部分，最后才丢掉百分数的小数位。${rate===cr?'这组数字正好整除。':'舍去小数前约为 '+f(rate)+'%。'}`,
          `floor(${f(value)} × 100 ÷ ${f(debt)}) = floor(${f(value*100)} ÷ ${f(debt)}) = ${f(cr)}，表示 ${f(cr)}%`,
          'collateralRatio 返回的整数是多少？取百分号前的数，舍去小数。',cr,'%',
          '分母是 Alice 的旧债，不能换成她转账后的钱包余额。',
          bars([['抵押品',value],['债务',debt],['清算边界所需价值',debt*1.2],['借款线所需价值',debt*1.5]],'美元')),
        choice('分开两条线',
          `150% 管新增借款和取回抵押品，检查的是操作后的比例。120% 管旧仓位能否被清算。${coverage}`,
          `${f(cr)}% ${eligible?'<':cr===120?'=':'>'} 120%，${f(cr)}% ${cr<150?'<':cr===150?'=':'>'} 150%。${policy}`,
          '按当前仓位，哪一句成立？',policy,['不能清算，也不能再借','可以清算','不能清算，现仓达到借款线'],
          '先读清算条件里有没有等号，再看借款线。',
          table(['检查项目','要求','此刻'],[['清算','低于 120%',eligible?'符合':'不符合'],['现仓达借款线','至少 150%',cr>=150?'符合':'不符合']],0))
      ];
      if(eligible){
        origins.push(
          `第 3 步允许清算。Bob 代还全部旧债，共 ${f(debt)} 美元。实验说奖励按这笔债务的 10% 算，基础本金本身算 100%。`,
          `第 4 步的目标是 ${f(target)} 美元。题干给出每枚 ${f(price)} 美元，仓位上限是 Alice 起初押的 ${amount} 枚。`,
          `第 4 步目标 ${f(target)} 美元，第 1 步实际库存值 ${f(value)} 美元。第 5 步已比较过两者，Bob 付出的旧债仍是 ${f(debt)} 美元。`
        );
        steps.push(
          num('先算理想偿付价值',
            `假设 Bob 愿意用自己的 ${f(debt)} sUSD 一次还清 Alice 的债。按实验规则，目标是取回本金等值的抵押品，再额外拿到债务的 10%，也就是 ${f(target-debt)} 美元。`,
            `奖励 ${f(debt)} × 0.10 = ${f(target-debt)} 美元，目标 ${f(debt)} + ${f(target-debt)} = ${f(target)} 美元`,
            '暂时不考虑仓位够不够，Bob 连本带奖励希望取得价值多少美元的抵押品？',target,'美元',
            '奖励的计算基数是还掉的债务。',
            split([['偿还的本金',debt],['目标奖励',target-debt]],'美元')),
          num('换算枚数并封顶',
            `每枚值 ${f(price)} 美元，所以把目标美元数除以每枚价格，就得到要取的枚数。${value<target?'目标数量超过库存，只能给出全部 '+amount+' 枚。':value===target?'本金和奖励刚好用完整个仓位。':'仓位足够，剩下约 '+f(round(amount-take,5))+' 枚仍留在 Alice 的仓位。'}先比较，再把最终枚数四舍五入。`,
            `目标 ${f(target)} ÷ ${f(price)} ≈ ${f(round(target/price,5))}，最多 ${f(amount)} 枚，实得约 ${f(received)} 枚`,
            'Bob 实际取得多少 mWETH？最多保留 5 位小数，四舍五入。',received,'mWETH',
            '把按价格换出的枚数与实际抵押数量比较，取较小值。',
            bars([['目标数量',round(target/price,5)],['实际库存',amount],['可取得',received]],'mWETH')),
          num('看奖励有没有拿全',
            `直接比较目标价值和仓位价值，避开上一问枚数四舍五入的误差。${gain<0?'连本金也不够。若仍全额偿债，清算人会亏钱，所以现实中他可能不愿出手。':gain===0?'恰够还本，没有额外奖励。':got<target?'本金够，但实际奖励没有到 10%。':'抵押品足够，拿到了完整奖励。'}`,
            `${f(target)} 和 ${f(value)} 取较小值，实得 ${f(got)} 美元。净收益 = ${f(got)} − ${f(debt)} = ${f(gain)} 美元`,
            '忽略费用，Bob 按现价立即折算的净收益是多少美元？亏损请填负数。',gain,'美元',
            '先在目标金额与抵押总值中取小，再扣清算人交出的全部本金。',
            table(['收支','美元'],[['实际取得的价值',got],['清算支出',debt],['净收益',gain]],2))
        );
      }else{
        const required=debt*1.5, add=Math.max(0,required-value);
        origins.push(
          `第 3 步未满足清算条件。现在把价格当成未知数，仍用旧债 ${f(debt)} 美元和原仓位 ${amount} 枚，刚好到边界时抵押率等于 120%。`,
          `第 4 步算的是假设价格。回到第 1 步的实际抵押总值 ${f(value)} 美元，用旧债 ${f(debt)} 美元和实验规定的 150% 做比较。`,
          `用第 4 步边界价 ${f(line)} 美元/枚，按本问要求每枚再降 1 美元。第 5 步的补款没有发生。按旧债 ${f(debt)} 美元加 10% 奖励。`
        );
        steps.push(
          num('倒推清算边界价',
            '当前无法清算。试着找到危险区的入口。让抵押总值恰好等于欠款的 1.2 倍，再平均分到每一枚抵押币上。恰好在这个价格时仍不允许清算。',
            `边界总值 ${f(debt)} × 1.20 = ${f(debt*1.2)} 美元，边界单价 ${f(debt*1.2)} ÷ ${amount} = ${f(line)} 美元/枚`,
            '保持原债务和抵押数量，单价降到多少美元时，精确抵押率恰好为 120%？',line,'美元/枚',
            '列出等式，抵押数量 × 单价 = 债务 × 120%。',
            flow([['旧债',f(debt)],['边界总值',f(debt*1.2)],['边界单价',f(line)]],['× 1.2','÷ '+amount])),
          num('回到原报价看借款线',
            `仍用本题现价 ${f(price)} 美元。旧债要达到 150% 的借款要求，需要 ${f(required)} 美元抵押。${add?'只补到这条线，仍不能再借正数金额。':'现有抵押品已满足旧债的要求，无需补充。'}`,
            `所需 ${f(debt)} × 1.50 = ${f(required)} 美元，差额 ${f(required)} − ${f(value)} = ${f(required-value)}，需补 ${f(add)} 美元`,
            '按题中现价，为使旧债的抵押率至少达到 150%，还需补多少美元的抵押价值？',add,'美元',
            '算旧债的 1.5 倍和原报价下总值的差。已经足够时不用补。',
            bars([['150% 所需',required],['现有抵押',value],['还需补足',add]],'美元')),
          num('再试低一点的价格',
            `单价低于边界，允许清算。仓位还值 ${amount} × ${f(line-1)} = ${f((line-1)*amount)} 美元，足以付给 Bob 本金和奖励。将目标金额除以新单价换成抵押币，最后才四舍五入。`,
            `新价 ${f(line)} − 1 = ${f(line-1)} 美元/枚。目标 ${f(debt)} × 1.10 = ${f(target)} 美元，可取 ${f(target)} ÷ ${f(line-1)} ≈ ${f(round(target/(line-1),5))} 枚`,
            '另用原仓位，单价比上面算出的 120% 边界价低 1 美元。Bob 全额还债可拿多少 mWETH？四舍五入保留 5 位小数。',round(target/(line-1),5),'mWETH',
            '先看是否跌破清算线。用本金加 10% 后除以新的单价，再核对库存。',
            table(['单价（美元）','能清算吗','Bob 可取（枚）'],[[line,'不能',0],[line-1,'能',round(target/(line-1),5)]],1))
        );
      }
      return {
        intro:'先判断旧仓位有没有跌到可以清算，再算代还债务的人想拿多少、仓位实际能给多少。',
        glossary:[
          ['mWETH、sUSD',`mWETH 是实验中押着的币，现价 ${f(price)} 美元/枚。借出的稳定币 sUSD 按每枚 1 美元计。`],
          ['debtOf(Alice)','查 Alice 仍欠的债。钱包里有多少币和她欠多少债分开记录。'],
          ['collateralRatio','合约计算的抵押率读数。用美元比较抵押品和债务，100 表示 100%，也就是 1 倍。'],
          ['floor、≈','floor 表示向下取整，如 3.9 取 3。≈ 表示近似相等。本题另有枚数题要求四舍五入到小数点后 5 位，看第 6 位，满 5 进 1。'],
          ['≥ 150%、< 120%','实验给的门槛。≥ 包含等号，< 不含等号。150% = 150 ÷ 100 = 1.50 倍，120% = 1.20 倍。'],
          ['清算、1.10','Bob 用自己的 sUSD 代还 Alice 的全部债，换走一部分抵押品。本金 100% 加目标奖励 10% 是 110%，即本金的 1.10 倍。']
        ],
        origins,
        prompt:`实验一第 5 题中，Alice 曾在抵押充足时借入 ${f(debt)} sUSD 并全转给 Bob，仓位锁着 ${amount} 枚 mWETH，现价每枚 ${f(price)} 美元。按 1 sUSD 折 1 美元。借款或提款后抵押率要求至少 150%，低于 120% 可全额清算，目标奖励为债务的 10%，受剩余抵押品限制。判断 Bob 能否清算，并算清实际所得。忽略费用和最小单位尾差。`,
        steps,
        takeaway:eligible?`本题 ${f(cr)}% 允许清算。若全额还债成功，Alice 的债归零，Bob 付出 ${f(debt)} sUSD，收到约 ${f(received)} 枚 mWETH。把现价切到恰好能覆盖本金的水平，观察奖励。`:`原报价下 ${f(cr)}%，Bob 不能拿走抵押品。换成每枚严格低于 ${f(line)} 美元才允许清算。试试减少抵押数量或提高旧债，观察奖励上限。`
      };
    }
  },{
    id:'nav',rank:'P2',title:'申购份数与现金缺口',en:'Subscription · NAV',section:'8.3',link:'t-holdings',
    brief:'让两人花同样的钱，比较份数、最新估值与能立刻用的现金。',
    formulas:['申购份数 = 交入现金 ÷ 申购时的 NAV','当前估值 = 持有份数 × 最新的 NAV','可用现金 = 两笔交款之和 − 已划走的购债款','现金缺口 = max(当前估值 − 可用现金, 0)'],
    trap:'上调报价不会自动产生现金。金库现金不够时，还要查国债等真实资产能否变现。',
    make(pick){
      const pay=pick('每人交入 USDC',[1000,500,800,1200,2000]);
      const old=pick('初始净值（USDC/份）',[1,1.25,0.8,2]);
      const invest=pick('首笔购债比例（%）',[0,80,100,20,50]);
      const now=pick('最新净值（USDC/份）',[1.25,1,0.8,2]);
      const alice=round(pay/old), spent=pay*invest/100, left=pay-spent, aValue=round(alice*now);
      const bob=round(pay/now), total=alice+bob, value=round(aValue+pay), cash=left+pay, gap=Math.max(0,round(value-cash));
      return {
        intro:'分开记每人持有的份数、这些份额今天值多少钱，以及金库现在能付出多少现金。',
        glossary:[
          ['USDC、tBILL','实验用 USDC 记现金，用 tBILL 记基金份额。一份凭证可以随报价升值或贬值。'],
          ['NAV','Net Asset Value，净资产价值。这里的报价是每一份的净值，单位 USDC/份，斜线读作“每”。'],
          ['subscribe','申购，即用现金购买份额。谁在什么时间买，就用那时的报价。'],
          ['invest、%',`购债时划走第一笔现金的 ${invest}%。百分号表示除以 100。这一比例只针对 Alice 的交款。`],
          ['attest',`报告人把每份净值从 ${f(old)} 更新到 ${f(now)} USDC。更新报价本身没有现金转账。`],
          ['max、0','max 取括号里较大的数。现金足够时没有缺口，用 0 表示。']
        ],
        origins:[
          `Alice 第一笔交款是 ${f(pay)} USDC。她申购当时 1 份标价 ${f(old)} USDC，先用这两个数。`,
          `题设金库起初为 0，第 1 步收到 ${f(pay)} USDC。操作员用这笔钱的 ${invest}% 购债，此时 Bob 还没付款。`,
          `第 1 步买到的 ${f(alice)} 份一直没卖。报告人给出的最新单价是每份 ${f(now)} USDC。第 2 步余下的 ${f(left)} USDC 只记在现金栏。`,
          `题干里 Bob 第二笔也交 ${f(pay)} USDC，交款时间在报价更新之后，当时每份 ${f(now)} USDC。`,
          `第 1 步 Alice 有 ${f(alice)} 份，第 4 步 Bob 有 ${f(bob)} 份。现在每份都按报告人最新报价 ${f(now)} USDC 计。`,
          `第 5 步估值 ${f(value)} USDC 是两人要变现的金额。第 2 步留下 ${f(left)} USDC，第 4 步又收到 Bob 的 ${f(pay)} USDC，期间没有卖债收回现金。`
        ],
        prompt:`实验二的基金从零开始。Alice 交 ${f(pay)} USDC，申购时 NAV（每份净值）是 ${f(old)} USDC。操作员用首笔现金的 ${invest}% 买国债。之后报告人把 NAV 报为 ${f(now)} USDC，Bob 也交 ${f(pay)} USDC 申购。没有赎回、卖债或补款。若两人都想按新报价变现，今天金库的现金够吗？`,
        steps:[
          num('第一次按价买份额',
            `把一份 tBILL 想成一张基金凭证。每张售价 ${f(old)} USDC，Alice 交的钱能买多少张，就用总价除以单价。申购本身只收钱发份额，买国债是下一步。`,
            `${f(pay)} ÷ ${f(old)} = ${f(alice)} 份`,
            'Alice 的 subscribe 完成后拿到多少份 tBILL？',alice,'份','把 USDC 除以每份要花的 USDC。',
            flow([['交入现金',f(pay)+' USDC'],['每份价格',f(old)+' USDC'],['Alice 持有',f(alice)+' 份']],['÷','='])),
          num('追踪购债后现金',
            `${invest?'金库付出去买债券的钱不能再当作随时能转走的现金。':'购债比例为 0%，全部现金留在金库。'}这是基金在安排资产，Alice 仍然持有 ${f(alice)} 份。`,
            `购债款 ${f(pay)} × (${invest} ÷ 100) = ${f(spent)} USDC，留存现金 ${f(pay)} − ${f(spent)} = ${f(left)} USDC`,
            '购债安排完成，Bob 尚未申购时，金库剩多少 USDC？',left,'USDC','先算用掉多少，再从第一笔交款扣除。',
            split([['金库留存',left],['用于购债',spent]],'USDC')),
          num('重估老持有人的份额',
            `每份现在值 ${f(now)} USDC，共有 ${f(alice)} 份，所以用乘法。attest 更新的是每份报价，金库现金仍为 ${f(left)} USDC。`,
            `${f(alice)} × ${f(now)} = ${f(aValue)} USDC`,
            '刚更新报价时，Alice 持有的份额账面值多少 USDC？',aValue,'USDC','已知份数求价值，用乘法。',
            table(['时点','份数','净值','估值','金库现金'],[['购债后',alice,old,pay,left],['报价更新',alice,now,aValue,left]],1)),
          num('新买家用新价格',
            `Bob 现在才交钱，按 ${f(now)} USDC 买一份。${old===now?'两次价格相同，同样的钱买到相同的份数。':old<now?'新价格更高，同样的钱买到更少的份数。':'新价格更低，同样的钱买到更多的份数。'}这次申购还给金库带来 ${f(pay)} USDC 现金。`,
            `${f(pay)} ÷ ${f(now)} = ${f(bob)} 份`,
            'Bob 实际拿到多少份？',bob,'份','使用 Bob 交款当时的那一列报价。',
            bars([['Alice 持有',alice],['Bob 持有',bob]],'份')),
          num('合并两人的估值',
            `两人的买入价格可能不同，但此刻每一份按同一报价估值。也可以用 Alice 现在的价值加上 Bob 刚投入的 ${f(pay)} USDC 复核。`,
            `(${f(alice)} + ${f(bob)}) × ${f(now)} = ${f(total)} × ${f(now)} = ${f(value)} USDC`,
            '按最新净值，两个人的份额合计值多少 USDC？',value,'USDC','把份数先相加，统一乘当前净值。',
            table(['持有人','份数','当前净值','估值（USDC）'],[['Alice',alice,now,aValue],['Bob',bob,now,pay],['合计',total,now,value]],2)),
          num('查今天还差多少现金',
            `用需要支付的钱减去手边现金。${gap?'差额为正，这些钱还要通过卖债或其他补款筹集。':value<cash?'差额为负，现金有余，缺口填 0。':'差额为零，现金刚好够付。'}这一问只判断即时支付能力，尚未核实国债实际价值。`,
            `金库现金 ${f(left)} + ${f(pay)} = ${f(cash)} USDC，现金缺口 = max(${f(value)} − ${f(cash)}, 0) = max(${f(round(value-cash))}, 0) = ${f(gap)} USDC`,
            '两人都按新报价变现，仅用金库现有现金还差多少 USDC？足够时填 0。',gap,'USDC','把手边现金与本次所需付款比较。max 表示取两数中较大的一个。',
            bars([['全部份额估值',value],['可用现金',cash],['即时现金缺口',gap]],'USDC'))
        ],
        takeaway:`共 ${f(total)} 份，报价合计 ${f(value)} USDC，金库可用 ${f(cash)} USDC。现金缺口是 ${f(gap)} USDC。要判断整体资产是否够，还得核对真实持仓、收益和到账时间。`
      };
    }
  });

  calcLessons.push({
    id:'redeem',rank:'P3',title:'锁价赎回与领款',en:'Enqueue · settle · claim',section:'8.5',link:'w-queue',
    brief:'看同一张票，分清应付金额、可领取金额和钱包到账。',
    formulas:['锁定金额 = 入队份数 × 入队时净值','锁价后总承诺 = 未入队份数 × 最新净值 + 锁定金额','结算时销毁份额并备款，领取时才进钱包'],
    trap:'入队的份额还没销毁，但已锁住金额。不能把全部份额按新价计算后再加一次票款。',
    make(pick){
      const n=pick('最初持有（份）',[1000,800,1200,1500]);
      const request=pick('入队份数（份）',[400,240,300,500,600]);
      const lock=pick('入队净值（USDC/份）',[1,1.25,1.1,0.8]);
      const next=pick('新净值（USDC/份）',[1.25,1.4,0.9,1]);
      const left=n-request, ticket=round(request*lock), remaining=round(left*next), owed=round(remaining+ticket);
      const raw=round(n*next), cash=n-ticket;
      const balances=[['入队前',n,0,n,0,0],['入队后',left,request,n,0,0],['改报价后',left,request,n,0,0],['结算后',left,0,cash,ticket,0],['领取后',left,0,cash,0,ticket]];
      const labels=['时点','手中份数','队列份数','金库现金','队列现金','钱包现金'];
      return {
        intro:'跟着一张赎回票走三站。每到一站，先找份额在哪个地址，再找现金在哪个地址。',
        glossary:[
          ['tBILL、USDC','tBILL 代表基金份额，按份计。USDC 是付款的现金单位。题设起初两者读数相同，记账时要分开。'],
          ['NAV',`每份净值，即 1 份可以换多少 USDC。入队价是 ${f(lock)} USDC/份，更新后的报价为 ${f(next)} USDC/份。`],
          ['Vault、Queue','Vault 是保管现金的金库。Queue 是排队处理赎回申请的合约，有独立地址，可以保管份额和现金。'],
          ['enqueue、Request','enqueue 是入队，Request 是生成的申请记录，像一张带金额的取款票。'],
          ['assetsLocked、pendingAssets','前者是一张票在入队时写定的应付额，后者是全部待结算票的应付额合计。'],
          ['settle、claimable','settle 是结算，销毁交回的份额并备款。claimable 记录某人现在可领的金额。'],
          ['claim','持有人领款，把已备妥的现金从队列转入自己的钱包。'],
          ['totalClaimValue()','合约查询函数，用所有尚未销毁的份额乘当前报价。它没有把锁价票单独估值。']
        ],
        origins:[
          `题设 Alice 原有 ${f(n)} 份，交给队列 ${f(request)} 份。金库原有 ${f(n)} USDC，是另一笔现金记录。`,
          `取第 1 步交回的 ${f(request)} 份和题干里的入队净值 ${f(lock)} USDC/份。${f(next)} USDC/份是排队期间才更新的报价。`,
          `第 1 步仍在手里的 ${f(left)} 份按最新价 ${f(next)} USDC/份算。第 2 步算出的票面 ${f(ticket)} USDC 已包含入队的 ${f(request)} 份。`,
          `题设金库起初有 ${f(n)} USDC，入队和改报价都没有划款。结算只需给第 2 步那张票备好 ${f(ticket)} USDC。`,
          `第 4 步金库已从 ${f(n)} USDC 减到 ${f(cash)} USDC，差额就是票款 ${f(ticket)} USDC。此时还没执行最后的领取。`,
          `题干给出钱包起初为 0，第 5 步尚可领取 ${f(ticket)} USDC。第 4 步留下的金库现金 ${f(cash)} USDC 可用来核对总额。`
        ],
        prompt:`Alice 是唯一持有人，有 ${f(n)} 份 tBILL，钱包现金为零。金库有 ${f(n)} USDC，队列为空。她先授权并按每份 ${f(lock)} USDC 的净值交回 ${f(request)} 份排队，等待期间净值更新为每份 ${f(next)} USDC。随后有权限的人给足预算结算，她再领取。追踪份额和现金各去了哪里。`,
        steps:[
          num('交份额换一张票',
            `enqueue 让队列暂时代管 ${f(request)} 份。Alice 已经不能再转走这些份额，但合约还没有销毁它们，全网总供应仍是 ${f(n)} 份。现在没有现金进钱包。`,
            `${f(n)} − ${f(request)} = ${f(left)} 份`,
            '刚入队时，Alice 自己地址上的 tBILL 还剩多少份？',left,'份','总供应没变，把它分成手中的份额和暂存在队列的份额。',
            split([['仍在手中',left],['队列暂存',request]],'份')),
          num('看票面写下的数',
            '队列创建 Request 时就把应付金额写入 assetsLocked。这个字段记录的是承诺。就像退款回执上写了退款额，开出回执时银行余额还没有增加。',
            `${f(request)} × ${f(lock)} = ${f(ticket)} USDC`,
            '这张票锁定多少 USDC？',ticket,'USDC','看交回的份数，找到入队那一刻的报价。',
            flow([['交回',f(request)+' 份'],['入队净值',f(lock)],['票面应付',f(ticket)+' USDC']],['×','='])),
          num('更新报价后分两堆',
            `两部分分别估值，每份只算一次。若另问 totalClaimValue()，代码用所有未销毁份额乘最新价，即 ${f(n)} × ${f(next)} = ${f(raw)} USDC。${lock===next?'两次单价恰好相同，所以两种算法这里数值一致。':'这会把已排队的份额也改按新价计算，与票面约定有别。'}`,
            `手中份额 ${f(left)} × ${f(next)} = ${f(remaining)} USDC。加上旧票，合计 ${f(remaining)} + ${f(ticket)} = ${f(owed)} USDC`,
            '结算前，手中份额按新净值估算，再加票面应付，合计多少 USDC？',owed,'USDC','先把排队部分从手中份额剔除，两部分各用各的价格。',
            table(['项目','份数','适用净值','金额（USDC）'],[['手中',left,next,remaining],['票据',request,lock,ticket],['合计',n,'分开计价',owed]],2)),
          num('结算备款并销毁',
            `settle 从金库划出 ${f(ticket)} USDC 到队列，销毁暂存的 ${f(request)} 份。总供应减到 ${f(left)} 份，pendingAssets（待结算额）归零，claimable（可领取额）增到 ${f(ticket)}。`,
            `金库现金 ${f(n)} − ${f(ticket)} = ${f(cash)} USDC`,
            '完成 settle 后，金库地址还有多少 USDC？',cash,'USDC','从原金库现金中扣除本次为票据备好的金额。',
            table(labels,balances.slice(0,4),3)),
          choice('找到钱所在的地址',
            '结算完成时，队列替用户保管真金白银。你在队列合约里查到的可领取余额，是可以提走的数额。打开用户钱包看 USDC，此时还没有增加。',
            `队列现金 ${f(ticket)}，Alice 可领 ${f(ticket)}，Alice 钱包现金 0`,
            '完成 settle、尚未 claim 时，这笔票款实际在哪个地址？','队列 Queue',['Alice 钱包','金库 Vault','队列 Queue'],
            '看 settle 时谁从金库收钱，claim 时谁负责把钱转给用户。',
            split([['金库留存',cash],['队列备款',ticket],['Alice 钱包',0]],'USDC')),
          num('领款才真正到账',
            `Alice 调用 claim。队列先把她的可领额清零，再把现金转进她的钱包。若再调一次，已经没有第二笔钱可领。队列里留下的历史票据不会重复付款。`,
            `钱包 0 + ${f(ticket)} = ${f(ticket)} USDC。核对金库、队列、钱包，${f(cash)} + 0 + ${f(ticket)} = ${f(n)} USDC`,
            '领取完成后，Alice 钱包里的 USDC 余额是多少？',ticket,'USDC','领的是已经备好的票款。手上剩余份额仍未卖出。',
            table(labels,balances,4))
        ],
        takeaway:`票面 ${f(ticket)} USDC 从待结算变成可领取，最后才成为实收。Alice 仍持有 ${f(left)} 份。三处现金相加始终是 ${f(n)} USDC，领款没有创造新钱。`
      };
    }
  },{
    id:'fifo',rank:'P3',title:'队首预算与整笔回滚',en:'FIFO · budget & revert',section:'8.5',link:'w-fifo',
    brief:'交换预算和现金，区分正常停止与整笔结算被撤销。',
    formulas:['剩余预算 = 本次上限 − 这次已划金额','一张票超过剩余预算 → 停在该票前','预算够但实际划款失败 → 整笔 settle 回滚','未结算张数 = 历史票数 − head'],
    trap:'预算只规定最多能付多少。若第二次划款失败，同一笔交易里第一张票刚做的变动也会撤销。',
    make(pick){
      const first=pick('0 号票（USDC）',[1000,500,375]);
      const second=pick('1 号票（USDC）',[100,110,125,250]);
      const budget=pick('预算上限（USDC）',[1100,1050,100,374,500,600,1000,1250]);
      const cash=pick('金库现金（USDC）',[1050,1100,0,499,500,600,1000,1250]);
      const check=(p,b,c)=>p>b?'停在本票前':p>c?'划款失败':'暂时划款成功';
      const firstOp=check(first,budget,cash), done=firstOp==='暂时划款成功';
      const b=done?budget-first:budget, c=done?cash-first:cash;
      const secondOp=done?check(second,b,c):'未轮到这张票';
      const fail=firstOp==='划款失败'||secondOp==='划款失败';
      const head=fail||!done?0:secondOp==='暂时划款成功'?2:1;
      const paid=(head>0?first:0)+(head>1?second:0), pending=first+second-paid;
      const op=['停在本票前','划款失败','暂时划款成功'];
      const result=fail?'整笔回滚，无返回值':`正常结束，返回 ${f(paid)} USDC`;
      const cmp=(p,lim,bal)=>p>lim?`票面 ${f(p)} > 预算 ${f(lim)}，停止`:p>bal?`预算 ${f(lim)} ≥ ${f(p)}，现金 ${f(bal)} < ${f(p)}，划款失败`:`预算 ${f(lim)} 和现金 ${f(bal)} 都 ≥ ${f(p)}，暂划 ${f(p)}`;
      return {
        intro:'先用草稿记下每张票的结果，等整笔结算结束再确认哪些能保留。预算和现金始终分两行写。',
        glossary:[
          ['FIFO、Queue','FIFO 是先到先处理，Queue 是按顺序保管赎回申请的队列。票号从 0 数起，0 号是第一张。'],
          ['head','下一张待处理票的编号。两张全结清时它会指向 2，表示已到末尾。'],
          ['USDC、预算',`USDC 是现金单位。预算 ${f(budget)} USDC 是本次最多允许付的总额，金库实际有 ${f(cash)} USDC 可用。`],
          ['settle、revert','settle 一次处理多张票。revert 即回滚，撤销本次调用的全部变动，包括刚处理成功的票。'],
          ['>、≥、<','> 是大于，≥ 是大于或等于，< 是小于。刚好能付整张时通过该项检查。'],
          ['totalClaimable、claim','totalClaimable 是已结算、还没领走的票款总额。用户调用 claim 领取后，钱才进入钱包。']
        ],
        origins:[
          `题干的 head 为 0，要从票面 ${f(first)} USDC 的 0 号开始。先对照预算 ${f(budget)} USDC，允许支付后再对照实际现金 ${f(cash)} USDC。`,
          `两行起点分别是预算 ${f(budget)}、现金 ${f(cash)}。第 1 步${done?'暂时划走第一张票款 '+f(first):'没有成功划款，实际划走 0'} USDC。`,
          done?`第 2 步留下预算 ${f(b)} USDC、现金 ${f(c)} USDC。1 号是题干第二张票，票面 ${f(second)} USDC。`:`第 1 步的 0 号票${fail?'划款报错':'没通过预算检查'}。尽管 1 号票面只有 ${f(second)} USDC，本次也不能跳过 0 号处理它。`,
          `题干有 2 张票，head 从 0 开始。第 1 步对 0 号的判断是“${firstOp}”，第 3 步对 1 号的判断是“${secondOp}”。两张都在同一次调用里。`,
          `题干里可领取额起初为 0，还没人领款。按第 4 步最终 head = ${head}，${head===0?'没有票排在这个编号前面':head===1?'只算 0 号的 '+f(first)+' USDC':'算 0 号的 '+f(first)+' USDC 和 1 号的 '+f(second)+' USDC'}。`
        ],
        prompt:`FIFO 就是先来先处理。Queue 共有两张票，均未结算。0 号要 ${f(first)} USDC，1 号要 ${f(second)} USDC，起初 head（队首编号）为 0，可领取总额为 0。在一次 settle 调用中，预算上限为 ${f(budget)} USDC，金库实际现金为 ${f(cash)} USDC。按实验二规则整张处理，不拆票、不跳号。超预算就正常停止，实际划款报错则撤销整笔调用。最后哪些票算结清了？还没人领款。`,
        steps:[
          choice('先试队首一张',
            first>budget?'先查预算，连第一张都装不下，就停在这里。即使后面金额小也不能跳过去。此时没有发出划款请求。':first>cash?'预算允许这笔支出，但金库拿不出足够的现金，实际转账会报错。':'预算同意付，金库也转得出来。先在草稿上把第一张标为结算，等整个调用完成再确认。',
            cmp(first,budget,cash),'检查 0 号票时，第一步的处理结果是哪种？',firstOp,op,
            '先比较票面与预算。预算允许，才尝试从金库拿钱。',
            bars([['0 号票',first],['最初预算',budget],['最初现金',cash]],'USDC')),
          num('记下临时余额',
            done?'同一次划款既占用额度，也花掉真金白银，所以两行都减一次票款。钱只转走了一笔。':'第一张没有划出现金，预算也没有被占用。两行都保留原来的数，本次到此为止。',
            `预算 ${f(budget)} − ${f(done?first:0)} = ${f(b)}，现金 ${f(cash)} − ${f(done?first:0)} = ${f(c)}`,
            '只看第一张的处理结果，先不考虑第二张，金库暂时剩多少 USDC？',c,'USDC',
            '用实际现金减去此时已经成功划走的钱。',
            table(['阶段','剩余预算','金库现金'],[['开始',budget,cash],['只看 0 号票',b,c]],1)),
          choice('看第二张能否处理',
            !done?'第一张就让本次操作停止或失败，程序没有走到 1 号票。':second>b?'剩余预算付不起整张，程序正常停下，之前的成功划款可以保留。':second>c?'剩余预算允许付款，程序实际去划款时却发现现金不足。这次失败会向外传递，导致整个调用撤销。':'两项余额都足以支付整张，划款后两张票都已处理，后面没有新票。',
            done?cmp(second,b,c):`0 号票${first>budget?'预算不足':'划款失败'}，1 号票未执行`,
            '本次调用进行到 1 号票时，会发生什么？若没有走到这一步也请选择。',secondOp,[...op,'未轮到这张票'],
            '先问程序是否走到第二张。若走到，再用两行剩余数分别比较。',table(['票号','票面','动作'],[[0,first,firstOp],[1,second,secondOp]],1)),
          num('确认最后的队首',
            fail?(done?'第二次划款失败，和第一张属于同一次 settle。刚才划出去的钱、销毁的份额和前移的 head 都恢复为调用前的状态。':'第一张实际划款失败，队首保持原来的编号。'):'每成功结算一整张，head 就前进一位。如果全部结清，head 指向历史数组末尾之后的位置。历史记录仍然保留。',
            `${result}。head = 原编号 0 + 最终结清 ${head} 张 = ${head}，未结算张数 = 2 − ${head} = ${2-head}`,
            '整个调用结束或回滚后，head 最终是多少？',head,'',
            '能保留下来的成功结算张数，决定了队首实际推进几位。',
            table(['票号','金额','最终状态'],[[0,first,head?'已结算':'等待'],[1,second,head===2?'已结算':'等待']],Math.min(head,1))),
          num('区分备款与到账',
            `只把最终保留下来的票款记入 totalClaimable（已结算可领取总额）。${fail?'这里问回滚后的存储状态，报错的调用本身没有正常返回值。':'所有可领现金还在队列里。'}用户没有调用 claim，钱包实收依然是 0。`,
            `可领合计 = 原有 0 + 0 号结清 ${f(head>0?first:0)} + 1 号结清 ${f(head>1?second:0)} = ${f(paid)} USDC。待结算 ${f(first)} + ${f(second)} − ${f(paid)} = ${f(pending)} USDC`,
            '最终 totalClaimable 是多少 USDC？',paid,'USDC','按最终 head 之前的票面求和。',
            split([['可领取',paid],['仍待结算',pending]],'USDC'))
        ],
        takeaway:`${result}。最终金库还剩 ${f(cash-paid)} USDC，队列中可领 ${f(paid)} USDC。固定两张票为 1,000 和 100，试着把 1,050 与 1,100 在预算和现金之间互换。`
      };
    }
  });

  calcLessons.push({
    id:'units',rank:'P2',title:'最小单位与精度换算',en:'Decimals · integer division',section:'7.4',link:'t-digits',
    brief:'把钱包金额写成整数，推导精度差，再试极小额取整。',
    formulas:['链上整数 = 日常数量 × 10^小数位数，读回时做除法','换算指数 = 份额位数 + 报价位数 − 现金位数','赎回现金整数 = floor(份额整数 × 报价整数 ÷ 10²⁰)','申购份额整数 = floor(现金整数 × 10²⁰ ÷ 报价整数)'],
    trap:'指数写错 12 位，领币、授权、存款若一起写错，也可能照样通过等量检查。先把整数还原成人能读的金额。',
    make(pick){
      const pay=pick('申购金额（USDC）',[2.5,1,6.25,25,125,1000]);
      const price=pick('净值（USDC/份）',[1.25,1,2,0.8,2.5]);
      const tiny=pick('小额份额最小单位',[999999999999,1000000000000,1000000000001,2500000000000,3750000000000]);
      const raw=round(pay*1e6,0), nav=round(price*1e8,0);
      const shares=BigInt(raw)*10n**20n/BigInt(nav);
      const human=Number(shares)/1e18, exact=shares.toLocaleString('en-US');
      const mini=Number(BigInt(tiny)*10n**8n/10n**20n);
      return {
        intro:'把大单位拆成最小单位，就像把元换成分。先在每个数旁边写清楚它是现金、报价还是份额，再决定移几位小数点。',
        glossary:[
          ['链上整数','合约记了多少个最小单位。小数位数叫精度，举例说，2 位精度下的 1.25 元记成 125 分。'],
          ['10^、次方','^ 后面的数叫指数。10^3 也写作 10³，等于 10 × 10 × 10，也就是 1 后面补 3 个零。'],
          ['USDC · 6 位','现金，1 USDC 记成 10⁶ 个现金最小单位。'],
          ['NAV · 8 位','每份净值，表示一份基金值多少 USDC。预言机是提供报价的程序，按 8 位小数记录这个单价。'],
          ['tBILL · 18 位','基金份额，1 份记成 10¹⁸ 个份额最小单位。现金和份额各用各的刻度。'],
          ['floor','对本题的正数做整数除法，丢掉不够一个最小单位的余数。比如 7 ÷ 4 只取 1，余下的 3 舍去。']
        ],
        origins:[
          `钱包显示 ${f(pay)} USDC。题干指定现金精度是 6 位，所以每枚包含 10⁶ 个最小单位。`,
          `第 1 步把 ${f(pay)} USDC 按 6 位编码。假设误用了题干中 tBILL 的 18 位，比较两次对同一金额的编码。`,
          `题干里 1 份的价格是 ${f(price)} USDC，报价单独规定用 8 位。这一问没有用到钱包余额 ${f(pay)} USDC。`,
          '题设的两个输入是 18 位份额和 8 位单价，目标是 6 位现金。先看“份数 × 每份价格 = 现金”这条式子。',
          `第 1 步得到现金整数 ${f(raw)}，第 3 步得到报价整数 ${f(nav)}，第 4 步算出需调整 20 位。题干的 18 位用于把份额读回钱包显示值。`,
          `最后另给 ${f(tiny)} 个份额最小单位，已经是整数，不再乘 10¹⁸。此处单价另定为 1 USDC/份，按第 3 步的方法写成 1 × 10⁸。`
        ],
        prompt:`钱包显示 ${f(pay)} USDC，每份净值 ${f(price)} USDC。实验规定 USDC 有 6 位小数、净值报价 8 位、tBILL 份额 18 位。用这笔现金申购，求代码里的整数与钱包收到的份数。再另取 ${f(tiny)} 个份额最小单位，按净值 1 USDC/份试一次极小额赎回。`,
        steps:[
          num('把现金拆成小格',
            '1 元可以记作 100 分。同样，6 位小数表示 1 USDC 拆成一百万份最小单位。钱包显示的是大单位，合约收的是小单位的整数个数。',
            `${f(pay)} × 10⁶ = ${f(raw)}`,
            '代码中应传入多少个 USDC 最小单位？',raw,'个','把小数点向右移 6 位，位数不够就补零。',
            flow([['钱包读数',f(pay)+' USDC'],['每枚拆成','1,000,000 格'],['合约整数',f(raw)]],['×','='])),
          num('检查多写了多少零',
            '求放大倍数，用误写的整数除以正确整数。同一笔金额在上下各出现一次，可以约去。18 个 10 里约掉 6 个 10，还剩 12 个 10 相乘。这一问只填指数。',
            `(${f(pay)} × 10¹⁸) ÷ (${f(pay)} × 10⁶) = 10^(18 − 6) = 10¹²`,
            '若误用 18 位代替 6 位，传入的整数会放大到原来的 10 的几次方？只填指数。',12,'次方',
            '相同底数的幂相除，指数做减法。',
            table(['写法','传入整数','合约按 6 位读回（枚）'],[['正确',f(raw),f(pay)],['多写零',(BigInt(raw)*10n**12n).toLocaleString('en-US'),f(pay*1e12)]],1)),
          num('报价用自己的精度',
            '报价记录一份基金值多少钱，和转账金额使用不同的精度。每份净值乘以一亿之后，才是预言机提供的整数。不要先把 8 位报价截成 6 位。',
            `${f(price)} × 10⁸ = ${f(nav)}`,
            '每份净值在 8 位精度的报价记录中写成哪个整数？',nav,'',
            '看净值的位数，不能照搬 USDC 的位数。',
            table(['对象','显示值','精度','代码中的整数'],[['现金',f(pay),6,raw],['每份净值',f(price),8,nav]],1)),
          num('找出要消掉的位数',
            '两个整数相乘，相当于把实际现金放大了 10¹⁸ × 10⁸ 倍。指数相加，因为两个数中的 10 全部连乘。现金整数只需放大 10⁶ 倍，除掉多出的位数才能换回现金的刻度。',
            '10¹⁸ × 10⁸ = 10²⁶。要从 26 位降到 6 位，多出 26 − 6 = 20 位，需除以 10²⁰。',
            '份额整数乘报价整数，换成现金整数要除以 10 的几次方？只填指数。',20,'次方',
            '把两种输入精度相加，再减去目标精度。',
            flow([['份额精度','18 位'],['净值精度','8 位'],['乘积','26 位'],['现金精度','6 位']],['+','=','去掉 20 位'])),
          num('反向求出申购份数',
            `赎回时用份额整数乘报价、再除 10²⁰。申购方向相反，先乘回 10²⁰，再除报价，最后除以每份的 10¹⁸ 个小格。直接用钱包金额验算，${f(pay)} ÷ ${f(price)} = ${f(human)} 份。`,
            `份额整数 = ${f(raw)} × 10²⁰ ÷ ${f(nav)} = ${exact}。钱包显示 ${exact} ÷ 10¹⁸ = ${f(human)} 份`,
            '申购后钱包显示多少份 tBILL？填日常份数。',human,'份',
            '先分清问题问的是原始整数还是屏幕读数。用钱包里的金额和净值也能独立计算。',
            table(['项目','原始整数','日常数量'],[['现金',f(raw),f(pay)+' USDC'],['份额',exact,f(human)+' 份']],1)),
          num('用很小的数试边界',
            `沿用第 4 步，乘 10⁸ 再除 10²⁰，相当于除以 10 的 20 − 8 = 12 次方。每凑满一万亿个份额最小单位，才能换到一个 USDC 最小单位。${tiny%1e12?'余下 '+f(tiny%1e12)+' 个份额最小单位对应的金额不足一格，被舍去。':'这组数正好整除，没有余数。'}`,
            `floor(${f(tiny)} × 10⁸ ÷ 10²⁰) = floor(${f(tiny)} ÷ 10¹²) = ${mini}`,
            `净值为 1 时，${f(tiny)} 个份额最小单位折成多少个 USDC 最小单位？按整数除法舍去余数。`,mini,'个',
            '先把乘 10⁸、除 10²⁰ 合并，再数够多少个完整单位。',
            table(['份额整数','折成 USDC 最小单位'],[['999,999,999,999',0],['1,000,000,000,000',1],['本题 '+f(tiny),mini]],2))
        ],
        takeaway:`${f(pay)} USDC 对应 ${f(raw)} 个最小单位，能申购 ${f(human)} 份。极小额例子只换出 ${mini} 个 USDC 最小单位。若只检查份额整数大于零，折算结果仍可能为零。`
      };
    }
  },{
    id:'rent',rank:'P3',title:'代币化租金分配',en:'Tokenized rental income',section:'2.2',link:'t-rent',
    brief:'分清房产参考值与实收净租金，按登记份额计算分成。',
    formulas:['持有比例 = 登记持有份数 ÷ 全部份数','参考金额 = 房产参考值 × 持有比例','实收净租金 = 已收到的租金 − 约定费用','个人分成 = 实收净租金 × 持有比例'],
    trap:'房产估值只用来算题设中的参考金额。可分配的钱要从实际收到的租金中扣掉约定费用。',
    make(pick){
      const total=pick('拆分总数（份）',[10000,100,500,1000,2000]);
      const held=pick('登记持有（份）',[25,1,12,20,50,75]);
      const gross=pick('实收租金（港元）',[1200000,600000,120000,12000,6000]);
      const fee=pick('约定费用率（%）',[0,5,10,20,25]);
      const house=60000000, ratio=held*100/total, reference=house/total, cost=reference*held;
      const expense=gross*fee/100, net=gross-expense, per=net/total, share=round(net*held/total);
      return {
        intro:'先算你占全部份额的几分之几，再分清两笔钱，一笔是整套房的参考值，另一笔是今年实际可以分的净租金。',
        glossary:[
          ['枚、份',`本题 1 枚代币代表 1 份租金收益权，所有份额分成相同。登记日持有 ${held} 枚，就按 ${held} 份计算。`],
          ['港元、万','本题所有金额都用港元。1 万是 10,000，把 6,000 万展开时要在 6,000 后面加 4 个零。'],
          ['%、占比','% 表示除以 100。算出个人份数与总份数的比值后，乘 100 得到百分号前的数。代回金额公式时要保留百分号。'],
          ['实收、净租金',`实收是已到账的 ${f(gross)} 港元。按实收金额的 ${fee}% 扣费后，剩下的叫净租金。`]
        ],
        origins:[
          `登记日你有 ${held} 枚，按题设每枚 1 份算。全体合计 ${f(total)} 份，已经包括你的这部分。`,
          `题设给的房产参考值按港元展开，6,000 × 10,000 = 60,000,000。第 1 步你的占比是 ${held} 份除以 ${f(total)} 份。`,
          `换看实际到账的租金 ${f(gross)} 港元。题干约定从这笔租金里扣 ${fee}%，房产参考值不参与扣费。`,
          `第 3 步算出全体可分 ${f(net)} 港元。第 1 步你有 ${f(total)} 份中的 ${held} 份，比例为 ${f(ratio)}%。`,
          `题干只约定拆分本年净租金。登记记录显示你有 ${held} 份，第 4 步得出的 ${f(share)} 港元是这一年对应的分成。`
        ],
        prompt:`一套房参考值 6,000 万港元。题设将本年净租金收益权等分为 ${f(total)} 份，每枚代币对应一份，按房产参考值等分计算每份参考金额。登记日你有 ${held} 枚。实际收到租金 ${f(gross)} 港元，费用占实收租金的 ${fee}%，余款全部按登记份数分配。算出你的份额占比、参考金额和本年分成。`,
        steps:[
          num('先看你占几份',
            `把全部租金权当成一张分成 ${f(total)} 格的表。你占 ${held} 格，同权意味着每一格分到的钱相同。先算占比，再乘 100 换成百分数。`,
            `${held} ÷ ${f(total)} = ${f(held/total)}，写成百分数为 ${f(held/total)} × 100% = ${f(ratio)}%`,
            '你的租金收益权占百分之几？填百分号前的数。',ratio,'%','分子是登记日你的份数，分母是全部同权份数。',
            split([['你的份额',held],['其他人',total-held]],'份')),
          num('算持有量的参考金额',
            `本题约定按房产参考值平分，每份对应 ${f(reference)} 港元。乘你的份数是参考金额。二级市场实际能卖多少还得看是否有人愿意出这个价格。`,
            `每份 60,000,000 ÷ ${f(total)} = ${f(reference)} 港元。你持有的部分为 ${f(reference)} × ${held} = ${f(cost)} 港元`,
            '你持有的全部代币按题设合计参考金额是多少港元？',cost,'港元',
            '先算每一份对应的参考值，也可把整套房的参考值乘持有比例。',
            flow([['房产参考值','6,000 万'],['每份参考值',f(reference)],['持有参考值',f(cost)]],['÷ '+total,'× '+held])),
          num('找出真正可分的现金',
            `${fee?'每收到 100 港元，就先扣 '+fee+' 港元。算好全年费用，再从实收额中减掉，余额才参与分配。':'本次费用为零，实收额正好就是净租金。'}`,
            `费用 ${f(gross)} × (${fee} ÷ 100) = ${f(expense)} 港元。净租金 ${f(gross)} − ${f(expense)} = ${f(net)} 港元`,
            '今年全部持有人可共同分配的净租金是多少港元？',net,'港元',
            '按实际收款计算费用。这里不用房价。',
            split([['可分配净租金',net],['约定费用',expense]],'港元')),
          num('按份数分给自己',
            `把净租金除以 ${f(total)}，每份可以分到 ${f(per)} 港元。再乘你登记持有的 ${held} 份。用净租金乘刚才算的持有比例也应得到同一个数。`,
            `每份 ${f(net)} ÷ ${f(total)} = ${f(per)} 港元。个人分成 ${f(per)} × ${held} = ${f(share)} 港元。复核 ${f(net)} × ${f(ratio)}% = ${f(share)} 港元`,
            '你今年可分到多少港元净租金？',share,'港元',
            '可以先算一份，再扩到你的全部份数。注意百分号不能漏。',
            table(['分配对象','登记份数','分到的净租金（港元）'],[['你',held,share],['其他人',total-held,round(net-share)],['合计',total,net]],0)),
          choice('金额背后是哪种权利',
            `收益权合同说明分哪笔钱。链上记录说明登记日你持有 ${held} 份，收款流水支持实收 ${f(gross)} 港元。要证明居住权或处分房屋的权利还需要另外的文件依据。`,
            `${held} 份 → 本年净租金 ${f(share)} 港元`,
            '依据本题约定，哪项权利可以从这次计算中得到支持？','按登记比例分本年净租金',['自动获得对应面积的居住权','按登记比例分本年净租金','要求平台按房产参考值回购'],
            '回到题目第一段，找出合同把哪一项权益拆成了份额。',
            table(['证据','核实内容'],[['收益权合同','本年净租金'],['登记余额',held+' 份'],['实际收款',f(gross)+' 港元'],['个人分成',f(share)+' 港元']],3))
        ],
        takeaway:`同一个 ${f(ratio)}%，乘房产参考值算出 ${f(cost)} 港元，乘净租金才是分到的 ${f(share)} 港元。保持份数不变，试着把租金减半，观察哪项结果会变。`
      };
    }
  });
})();
