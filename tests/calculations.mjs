// Run with node tests/calculations.mjs. Use the browser scripts as-is, without a DOM.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { createContext, runInContext } from 'node:vm'

const root = new URL('../', import.meta.url)
const read = file => readFileSync(new URL(file, root), 'utf8')
const home = read('index.html')
// Most anchors are static. Tutors and mini diagrams are mounted by the main reader.
const anchors = new Set(Array.from(home.matchAll(/\bid="([^"]+)"/g),m=>m[1]))
const tutors = new Map(Array.from(read('app.js').matchAll(/sid:\s*'([^']+)',\s*id:\s*'([^']+)'/g),m=>['t-'+m[2],m[1]]))
const diagrams = runInContext(read('topics.js')+'\nrevisionFigures',createContext({}))
for (const [id,section] of diagrams) tutors.set('m-'+id,section)
const scripts = readdirSync(new URL('calc/', root)).filter(f => f.endsWith('.js') && !['models.js','app.js'].includes(f))
const context = createContext({})
for (const file of ['models.js', ...scripts.sort()]) {
  runInContext(read('calc/'+file), context, {filename:file})
}
const {calcLessons, buildProblem, gradeStep, changeNumbers, fmt} = runInContext(
  '({calcLessons, buildProblem, gradeStep, changeNumbers, fmt})', context)
// Reproducible draws, including the wrap from the final set of values back to the first.
runInContext('Math.random = () => 0', context)

// Pin each opening example's inputs. Its complete answer key is recomputed below.
const defaults = {
  market:[1000,200,.98], arb:[100,.97,4], rebase:[80,8000,.9,10], luna:[500,25,.5],
  byz:[2,4,2], counter:[1,2], seven:[1,2,1,3], threshold:[6,2], blind:[5,2],
  age:[10,10,20,5], halving:[840000,.25,10], utxo:[10,5,12,.01],
  vault:[960,200,100,20], ratio:[100,50,150,-20], liquidation:[1,1000,1150],
  nav:[1000,1,0,1.25], redeem:[1000,400,1,1.25], fifo:[1000,100,1100,1050],
  units:[2.5,1.25,999999999999], rent:[10000,25,1200000,0],
  gas:[21000,10,2,15], bits:[224,24], toy:[111974,1], cloud:[2,1,32,200],
  loop:[0,3,1,1], chmod:[444,1]
}
assert.deepEqual(Array.from(calcLessons, t=>t.id).sort(), Object.keys(defaults).sort())

const round = (n,d=8) => Number(n.toFixed(d))
const days = d => d<30 ? 0 : Math.min(90,d)
const majority = votes => votes.find(x=>votes.filter(y=>x===y).length>votes.length/2) ?? 'nil'
const wordList = 'angry badman cathy daddy flying highest ice jelly john mother mutual opposite payment quit rabbit zebra'.split(' ')

// Independent reference calculations. Keep inputs in the same order as the form controls.
const answers = {
  market(issued,locked,price) {
    const n = issued-locked
    return [n,n*price,n,Math.abs(n-n*price)]
  },
  arb(n,price,cost) {
    const gross = n*Math.abs(100-Math.round(100*price))/100
    return [price<1?'市场买入，再向窗口赎回':'窗口铸造，再到市场卖出', gross, gross>cost?'盈利':gross<cost?'亏损':'持平']
  },
  rebase(n,total,price,rate) {
    const diff = Math.round(price*100)-100, sign = Math.abs(diff)>5 ? Math.sign(diff) : 0
    return [Math.abs(diff),['收缩','不调整','扩张'][sign+1],n*(100+sign*rate)/100,100*n/total]
  },
  luna(n,old,now) { return [n,n/old,n/now,old/now] },
  byz(...sent) {
    const vector = x => `(1, 2, ${x}, 4)`, winner = majority(sent)
    return [...sent.map(vector),String(winner),'(2, 1, 2)',vector(winner)]
  },
  counter(a,b) {
    assert.notEqual(a,b)
    return [2,a,b,'照搬两轮法可能失去一致性']
  },
  seven(a,b,who,k) {
    const reports = Array.from({length:5},(_,i)=>i<k?a:b)
    const v = majority(reports)
    return [who<=3?a:b,4,String(v),String(majority([a,a,a,b,b,v]))]
  },
  threshold(n,m) { return [Math.ceil(n/3)-1,3*m+1,Math.max(0,3*m+1-n),1+m] },
  blind(m,r) {
    const blinded = m*r**3%33
    const inv = Array.from({length:32},(_,i)=>i+1).find(i=>i*r%33===1)
    assert(inv)
    return [blinded,blinded**7%33,inv,m**7%33,m]
  },
  age(a,x,b,y) { return [a*x+b*y,days(x),days(y),a*days(x)+b*days(y)] },
  halving(height,fee,minutes) {
    const k = Math.floor(height/210000), subsidy = 50/2**k
    return [k,subsidy,subsidy+fee,round(minutes*210000/525600,2)]
  },
  utxo(a,b,pay,fee) {
    const outputs = a+b-fee
    assert(outputs>=pay)
    return [a+b,outputs-pay,outputs,outputs-pay+2]
  },
  vault(deposit,transfer,request,gift) {
    const refund = request<=transfer ? request : 0
    return [0,deposit,deposit-transfer,refund,deposit-refund,deposit-refund+gift]
  },
  ratio(debt,price,min,move) {
    const start = debt*min/100, limit = debt*(100+move)/100
    return [start,start/price,limit*min/100,min*(100+move)/100,limit,Math.max(0,limit-debt)]
  },
  liquidation(n,debt,price) {
    const value = n*price, percent = Math.floor(100*value/debt), target = debt*11/10
    if (percent<120) return [value,percent,'可以清算',target,round(Math.min(n,target/price),5),Math.min(value,target)-debt]
    const boundary = debt*12/(10*n)
    return [value,percent,percent<150?'不能清算，也不能再借':'不能清算，现仓达到借款线',boundary,
      Math.max(0,1.5*debt-value),round(target/(boundary-1),5)]
  },
  nav(cash,old,invest,newPrice) {
    const left = cash*(100-invest)/100, current = cash*newPrice/old
    return [cash/old,left,current,cash/newPrice,current+cash,Math.max(0,current-left)]
  },
  redeem(n,request,lock,price) {
    const ticket = request*lock
    return [n-request,ticket,(n-request)*price+ticket,n-ticket,'队列 Queue',ticket]
  },
  fifo(a,b,budget,cash) {
    const transfer = x => budget<x ? '停在本票前' : cash<x ? '划款失败' : '暂时划款成功'
    const first = transfer(a), proceed = first==='暂时划款成功'
    const second = proceed ? transfer(a+b) : '未轮到这张票'
    const head = !proceed || second==='划款失败' ? 0 : second==='停在本票前' ? 1 : 2
    return [first,proceed?cash-a:cash,second,head,[0,a,a+b][head]]
  },
  units(pay,price,tiny) { return [pay*1e6,12,price*1e8,20,pay/price,Number(BigInt(tiny)/10n**12n)] },
  rent(total,held,cash,rate) {
    const net = cash*(100-rate)/100
    return [held*100/total,60000000*held/total,net,net*held/total,'按登记比例分本年净租金']
  },
  gas(used,base,priority,cap) {
    if (base>cap) return ['不能',0,base+priority,used*(base+priority)]
    const price = Math.min(cap,base+priority), fee = used*price
    return [price-base,used*base,fee-used*base,fee,fee/1e9,1+fee/1e9]
  },
  bits(entropy,words) { return [11,entropy/32,entropy*33/32,entropy*3/32,words/3,words*32/3] },
  toy(data,checksum) {
    const indices = [16,12,8,4,0].map(shift=>((data*4+checksum)>>shift)&15)
    return [4,5,indices[0],indices[1],indices[4],indices.map(i=>wordList[i]).join(' ')]
  },
  cloud(cores,n,gb,hours) {
    const space = gb*n
    return [cores*n,120/(cores*n),round(space*hours/720,2),10800/space,round(450/space,2)]
  },
  loop(start,limit,stride,line) {
    const count = Math.max(0,Math.ceil((limit-start)/stride))
    const out = Array.from({length:count},(_,i)=>start+(i+line-1)*stride)
    return [count?'会':'不会',String(out[0]??'无输出'),out.join('、')||'无输出',start+count*stride,count+1]
  },
  chmod(mode,group) {
    const digits = [...String(mode)].map(Number), value = digits[group-1]
    const rights = ['r','w','x'].map((letter,i)=>value&(4>>i) ? letter : '-').join('')
    digits[group-1] |= 1
    return [value,rights,value&1?'有':'没有',[...String(mode)].filter(x=>Number(x)%2).length,Number(digits.join(''))]
  }
}

function text(value) {
  assert(typeof value==='string' && value.trim(), 'Missing text')
  assert.doesNotMatch(value,/\b(?:undefined|NaN|Infinity)\b|\[object Object\]|\x24\{/)
}
function cell(value) {
  if (!Number.isFinite(value)) text(value)
}
function size(list,min,max) {
  assert(Array.isArray(list) && list.length>=min && list.length<=max, `Expected ${min}–${max} entries`)
}
function diagram(v) {
  if (v.caption!==undefined) text(v.caption)
  if (v.type==='table') {
    size(v.headers,2,6)
    v.headers.forEach(cell)
    assert(v.rows.length)
    for (const row of v.rows) {
      assert.equal(row.length,v.headers.length)
      row.forEach(cell)
    }
    if (v.focus!==undefined) assert(Number.isInteger(v.focus) && v.focus>=0 && v.focus<v.rows.length)
    return
  }
  if (v.type==='votes') {
    assert(v.items.length)
    for (const [label,ballots,result] of v.items) {
      cell(label)
      assert(ballots.length)
      ballots.forEach(cell)
      assert.equal(String(result),String(majority(ballots)))
    }
    return
  }
  assert(['bars','split','flow'].includes(v.type))
  size(v.items,2,v.type==='bars'?5:4)
  if (v.type==='flow') {
    assert.equal(v.edges.length,v.items.length-1)
    v.edges.forEach(cell)
  }
  for (const [label,value] of v.items) {
    cell(label)
    if (v.type==='flow') cell(value)
    else assert(Number.isFinite(value) && value>=0)
  }
}
function checkStep(s,expected) {
  for (const name of ['title','ask','hint','why','math']) text(s[name])
  assert.notEqual(s.hint,s.why)
  assert.notEqual(s.hint,s.math)
  assert.equal(s.answer,typeof expected==='number'?round(expected):expected)
  assert.equal(gradeStep(s,'   '),null)
  assert.equal(gradeStep(s,String(s.answer)),true)
  if (s.choices) {
    assert.equal(typeof s.answer,'string')
    assert(s.choices.length>=2 && s.choices.includes(s.answer))
    assert.equal(new Set(s.choices).size,s.choices.length)
    for (const option of s.choices) {
      text(option)
      assert.equal(gradeStep(s,option),option===s.answer)
    }
  } else {
    assert(Number.isFinite(s.answer))
    assert.equal(gradeStep(s,fmt(s.answer)),true)
    if (s.unit==='%') assert.equal(gradeStep(s,s.answer+'%'),true)
    assert.equal(gradeStep(s,s.answer+1),false)
    assert.equal(gradeStep(s,'12x'),null)
  }
  diagram(s.visual)
}

// Numeric entry accepts common keyboards and separators, but not malformed grouping or non-finite values.
const numeric = {answer:-1234.5}
for (const raw of ['−1,234.5','-1234.50','－１２３４．５','-1.2345e3']) assert.equal(gradeStep(numeric,raw),true)
for (const raw of [null,undefined,'','1,23','Infinity','NaN','1e999']) assert.equal(gradeStep(numeric,raw),null)
assert.equal(gradeStep({answer:1e-8},'0'),false)

let cases=0, steps=0, terms=0
for (const lesson of calcLessons) {
  const {id} = lesson
  for (const key of ['title','en','section','link','brief','trap']) text(lesson[key])
  assert.match(lesson.rank,/^P[0-3]$/)
  const section = 's'+lesson.section.replace('.','-')
  assert(anchors.has(section),id+' missing section')
  if (!anchors.has(lesson.link)) assert.equal(tutors.get(lesson.link),section,id+' missing diagram or anchor '+lesson.link)
  size(lesson.formulas,1,4)
  lesson.formulas.forEach(text)
  // Keep superscripted exponents separate from bases so rᵉ checks both r and e.
  const symbols=new Set((lesson.formulas.join(' ').match(/[A-Za-z]+|[ᵉᵈᵏ]/g)||[]).map(x=>x.normalize('NFKC')))
  const initial = buildProblem(lesson)
  assert.deepEqual(Array.from(initial.values),defaults[id],id)
  terms+=initial.glossary.length
  const {fields} = initial
  size(fields,2,4)
  assert.equal(new Set(fields.map(f=>f.label)).size,fields.length)
  for (const {label,options,value} of fields) {
    text(label)
    size(options,2,10)
    assert.equal(options[0],value)
    assert.equal(options.length,new Set(options).size)
    assert(options.every(Number.isFinite))
  }
  const combinations = fields.reduce((rows,f)=>rows.flatMap(row=>f.options.map(v=>row.concat(v))),[[]])
  const prompts = new Set()
  for (const values of combinations) {
    let step = 0
    try {
      const p = buildProblem(lesson,values)
      text(p.prompt)
      text(p.takeaway)
      text(p.intro)
      size(p.glossary,2,16)
      const termsSeen=new Set()
      for (const pair of p.glossary) {
        size(pair,2,2)
        const [label,meaning]=pair
        text(label)
        text(meaning)
        assert(!termsSeen.has(label),'Duplicate definition '+label)
        termsSeen.add(label)
      }
      const defined=new Set([...termsSeen].join(' ').match(/[A-Za-z]+/g)||[])
      for(const symbol of symbols)assert(defined.has(symbol),'Missing glossary entry for '+symbol)
      assert.equal(p.origins.length,p.steps.length,'One source explanation for each step')
      assert.equal(new Set(p.origins).size,p.steps.length,'Give step-specific sources')
      if (p.code!==undefined) text(p.code)
      const signature = JSON.stringify([p.prompt,p.code])
      assert(!prompts.has(signature),'Changing parameters must change the problem statement')
      prompts.add(signature)
      assert.deepEqual(Array.from(p.values),values)
      assert.equal(p.fields.length,fields.length)
      p.fields.forEach((f,i)=>{
        assert.equal(f.label,fields[i].label)
        assert.deepEqual(f.options,fields[i].options)
        assert.equal(f.value,values[i])
      })
      const expected = answers[id](...values)
      size(p.steps,2,7)
      assert.equal(p.steps.length,expected.length)
      for (const s of p.steps) {
        const origin=p.origins[step]
        text(origin)
        assert.notEqual(origin,s.math)
        assert.notEqual(origin,s.why)
        for(const [,n] of origin.matchAll(/第\s*(\d+)\s*步/g)) {
          assert(+n>0&&+n<=step,'Only link to completed steps in '+origin)
        }
        step++
        checkStep(s,expected[step-1])
      }
      const next = changeNumbers(lesson,p)
      assert(next.prompt!==p.prompt || next.code!==p.code)
      assert(next.values.some((v,i)=>v!==values[i]))
      assert(next.values.every((v,i)=>fields[i].options.includes(v)))
      steps+=p.steps.length
      cases++
    } catch (error) {
      console.error(`Failed ${id} [${values.join(', ')}], step ${step}`)
      throw error
    }
  }
}
console.log(`OK · ${calcLessons.length} calculation lessons / ${terms} default definitions / ${cases} parameter sets / ${steps} graded steps with explanations`)
