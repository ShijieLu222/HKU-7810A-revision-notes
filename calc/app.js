'use strict'
;(()=>{
const $=(selector,root=document)=>root.querySelector(selector)
const main=$('#content')
const reference=$('#reference')
const escape=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const display=x=>escape(typeof x==='number'?fmt(x):x)
const rankNames=['必须掌握','重点练习','会解释','看懂例子']
const ranks=rankNames.map((_,i)=>'P'+i)
const order='byz counter vault loop gas bits toy threshold market ratio liquidation cloud blind seven age utxo halving rebase luna units nav chmod arb rent redeem fifo'.split(' ')
const lessons=calcLessons.slice().sort((a,b)=>ranks.indexOf(a.rank)-ranks.indexOf(b.rank)||order.indexOf(a.id)-order.indexOf(b.id))
const topics=Object.fromEntries(lessons.map(t=>[t.id,t]))
const names=r=>rankNames[r.slice(1)]
const badge=r=>`<span class="tag ${r}">${r}</span>`
const stamps={
  grid:'M4 4h16v16H4zM4 10h16M10 4v16m4-2 2 2 5-6',
  users:'M12 5v4M5 18v-5h14v5M12 13v4M9 2h6v4H9zM3 18h4v4H3zM10 18h4v4h-4zM17 18h4v4h-4z',
  coin:'M19 7c0 2-3 4-7 4S5 9 5 7s3-4 7-4 7 2 7 4v10c0 2-3 4-7 4s-7-2-7-4V7m14 5c0 2-3 4-7 4s-7-2-7-4',
  math:'M4 3h16v18H4zM7 7h10M8 11h1m3 0h1m3 0h1m-9 4h1m3 0h1m3 0v3m-9 0h5',
  code:'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
  file:'M5 3h9l5 5v13H5zM13 3v6h6M8 13h8M8 17h5',
  scale:'M12 3v18m-5 0h10M3 6h18M5 7l-3 8h6L5 7zm14 0-3 8h6l-3-8z',
  cycle:'M4 7h15l-4-4m5 14H5l4 4M4 7v5m16 5v-5',
  trend:'M3 3v17h18M6 15l5-5 3 2 7-8m-6 0h6v5',
  graph:'M4 20V9h4v11zM10 20V4h4v16zM16 20v-7h4v7z',
  done:'M20 6 9 17l-5-5',arrow:'M5 12h14m-6-6 6 6-6 6',
  refresh:'M20 10a8 8 0 0 0-14-4L3 9m0-6v6h6m-5 5a8 8 0 0 0 14 4l3-3m0 6v-6h-6',
  glass:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5',
  sliders:'M4 7h8m5 0h3M4 17h3m5 0h8M17 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm-5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z'
}
const pictures={byz:'grid',counter:'users',seven:'users',threshold:'users',vault:'coin',age:'coin',loop:'code',gas:'math',bits:'grid',toy:'grid',market:'trend',liquidation:'trend',ratio:'scale',cloud:'graph',blind:'file',utxo:'coin',halving:'graph',rebase:'cycle',luna:'trend',units:'code',nav:'graph',chmod:'code',arb:'cycle',rent:'scale',redeem:'file',fifo:'grid'}
const icon=(name,w=18)=>`<svg class="ico" aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${stamps[name]||stamps.math}"/></svg>`
const key='hku7810a-calculations-v1'
let store={items:{}},persistent=true
try{const data=JSON.parse(localStorage.getItem(key));if(data?.items)store=data}catch{persistent=false}
const track=t=>store.items[t.id]
let topic,problem,state,search='',filter='all',chapterPos=0
let customOpen=false,err='',wrong='',review=false
let glossaryOpen=true
const searchable=new Map()
function matches(t,q){
  if(!q)return true
  if(!searchable.has(t)){
    const terms=buildProblem(t).glossary.map(([name])=>name)
    searchable.set(t,[t.section,t.title,t.en,t.brief,...t.formulas,...terms].join(' ').toLowerCase())
  }
  return searchable.get(t).includes(q)
}
const save=()=>{
  if(topic){store.last=topic.id;store.items[topic.id]=state}
  try{localStorage.setItem(key,JSON.stringify(store))}catch{persistent=false}
}
const progress=t=>track(t)?.mastered?'掌握':track(t)?.done?'再练':track(t)?.at>0||track(t)?.mode==='try'?'在练':''
const status=t=>progress(t)==='掌握'?`<span class="status win">${icon('done',14)}已掌握</span>`:progress(t)?`<span class="status">${progress(t)}</span>`:''
const pickGroup=r=>lessons.filter(t=>t.rank===r)
function hub(){
  topic=null;state=null
  document.title='计算题专项 · COMP7810A'
  $('#leftback').textContent='回讲义'
  $('#leftback').href='index.html'
  const solved=lessons.filter(t=>track(t)?.mastered).length
  const recent=topics[store.last]
  main.innerHTML=`<div class="hub">
   <section class="intro">
    <div><h1>计算题专项</h1>
    <p>先认符号，再看每一步的数字从哪来、为什么这样算。学完换一组数自己练。</p>
    <a class="start" href="#${recent?.id||'byz'}">${recent?'继续学习 · '+escape(recent.title):'从四人向量填表开始'} ${icon('arrow',16)}</a></div>
    <div class="meter"><svg width="106" height="106" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43" fill="none" stroke="#dce8ff" stroke-width="7"/><circle cx="50" cy="50" r="43" fill="none" stroke="#3b75f4" stroke-width="7" pathLength="100" stroke-dasharray="${100*solved/lessons.length} 100" transform="rotate(-90 50 50)"/></svg><div><b>${solved}</b> / ${lessons.length}<small>已掌握</small></div></div>
   </section>
   <div class="toolbar"><nav aria-label="按优先级筛选">${['all',...ranks,'retry'].map(k=>`<a href="#${k}" aria-current="${filter===k?'true':'false'}">${k==='all'?'全部':k==='retry'?'再练':k}</a>`).join('')}</nav>
    <label class="search">${icon('glass',16)}<input id="find" type="search" placeholder="搜题型、符号或公式" aria-label="搜题型、符号或公式" value="${escape(search)}"></label></div>
   <div id="groups"></div>
   <p class="sub endnote">在「自己练」里不查公式、不看提示或解法，每步一次答对，即记为已掌握。${persistent?'进度仅保存在本浏览器。':'当前浏览器未能保存进度。'}</p>
  </div>`
  list()
  $('#find').oninput=e=>{search=e.target.value;list()}
}
function list(){
 const q=search.trim().toLowerCase()
 $('#groups').innerHTML=ranks.map(r=>{
   if(!['all',r,'retry'].includes(filter))return ''
   const arr=pickGroup(r).filter(t=>(filter!=='retry'||(track(t)?.done&&!track(t)?.mastered))&&matches(t,q))
   if(!arr.length)return ''
   return `<section class="catalog ${r}"><h2>${badge(r)} ${names(r)} <small>${arr.length} 类</small></h2><div class="tiles">${arr.map(t=>`<a href="#${t.id}" class="tile"><span class="tile-ico">${icon(pictures[t.id],21)}</span><span class="desc"><span class="name">${escape(t.title)} ${status(t)}</span><span class="sub">${escape(t.brief)}</span></span><span class="section">${t.section}</span></a>`).join('')}</div></section>`
 }).join('')||`<p class="empty">${filter==='retry'&&!q?'暂时没有需要重练的题型。完成一轮后，使用过提示或答错的题型会出现在这里。':'本组没有匹配的题型，试试搜“余额”或“Gas”。'} <button data-act="clear">查看全部</button></p>`
}

function visual(v){
 const unit=v.unit?' '+escape(v.unit):''
 const segments=['#3971e7','#1b9e88','#e8a33a','#8369d9','#55a1ca']
 let body=''
 if(v.type==='flow'){
  body=`<div class="flow">${v.items.map(([label,value],i)=>`${i?`<div class="edge"><span>${display(v.edges[i-1])}</span>${icon('arrow',22)}</div>`:''}<div class="node"><small>${display(label)}</small><strong>${display(value)}</strong></div>`).join('')}</div>`
 } else if(v.type==='table'){
  body=`<div class="scrolltable" tabindex="0"><table><thead><tr>${v.headers.map(h=>`<th scope="col">${display(h)}</th>`).join('')}</tr></thead><tbody>${v.rows.map((row,i)=>`<tr class="${v.focus===i?'highlight':''}">${row.map((x,j)=>j?`<td>${display(x)}</td>`:`<th scope="row">${display(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`
 } else if(v.type==='votes'){
  body=`<div class="votes">${v.items.map(([label,votes,answer])=>`<div><small>${display(label)}</small><div class="ballots">${votes.map(n=>`<b class="${String(n)===String(answer)?'hit':''}">${display(n)}</b>`).join('')}</div>${icon('arrow',17)}<strong>${display(answer)}</strong></div>`).join('')}</div>`
 } else {
  const split=v.type==='split'
  const base=(split?v.items.reduce((s,x)=>s+x[1],0):Math.max(...v.items.map(x=>x[1])))||1
  const bar=(item,i)=>`<i style="width:${Math.max(0,item[1]*100/base)}%;--color:${segments[i%5]}"></i>`
  body=split?`<div class="split">${v.items.map(bar).join('')}</div><div class="key">${v.items.map(([label,n],i)=>`<span><i style="--color:${segments[i%5]}"></i>${display(label)} <b>${display(n)}${unit}</b></span>`).join('')}</div>`:
  `<div class="bars">${v.items.map((x,i)=>`<div><span>${display(x[0])}</span><strong>${display(x[1])}${unit}</strong><div>${bar(x,i)}</div></div>`).join('')}</div>`
 }
 return `<figure class="viz">${body}${v.caption?`<figcaption>${escape(v.caption)}</figcaption>`:''}</figure>`
}


const button=(action,text,cls='',props='')=>`<button type="button" class="btn ${cls}" data-act="${action}" ${props}>${text}</button>`
const numericAnswer=s=>display(s.answer)+(s.unit?' '+escape(s.unit):'')
function solution(s,linkEarlier=true){
 const at=problem.steps.indexOf(s)
 const origin=escape(problem.origins[at]).replace(/第\s*(\d+)\s*步/g,(label,n)=>
   linkEarlier&&n>0&&n<=at?button('earlier',label,'cite',`data-index="${n-1}" aria-haspopup="dialog" aria-label="回看${label}的推导"`):label)
 return `<div class="reasoning">
    <div><strong>数字从哪来</strong><p class="origin">${origin}</p></div>
    <div><strong>为什么这样算</strong><p class="why">${escape(s.why)}</p></div>
   </div>${visual(s.visual)}<div class="equation">${escape(s.math)}</div>`
}
const summary=()=>`<div class="checklist"><strong>算完怎么检查</strong><p>${escape(problem.takeaway)}</p><strong>易错点</strong><p>${escape(topic.trap)}</p></div>`
function init(t){
  topic=t
  const item=track(t)
  state=item?.values?item:{mode:'learn',at:0}
  problem=buildProblem(t,state.values)
  state.values=problem.values
  state.at=Math.max(0,Math.min(state.at||0,problem.steps.length-1))
  if(!state.exercise)resetExercise()
  customOpen=false;review=false;glossaryOpen=true;err=wrong=''
  save()
}
function resetExercise(){
  state.exercise={i:0,log:[],input:'',attempts:0,hint:false,tip:false,peek:false,started:false}
}
function replaceProblem(p,mode){
  problem=p;state.values=p.values;state.mode=mode;state.at=0
  resetExercise()
  err=wrong='';review=customOpen=false
  paint('prompt')
}
function navList(){
  return ranks.map(r=>`<div class="side-group"><h3>${badge(r)} ${names(r)}</h3>${pickGroup(r).map(t=>
    `<a href="#${t.id}" ${topic===t?'aria-current="page"':''}><small>${t.section}</small><span>${escape(t.title)}</span>${track(t)?.mastered?icon('done',15):''}</a>`).join('')}</div>`).join('')
}
function ribbon(){
  const x=state.exercise,learn=state.mode==='learn',at=learn?state.at:x.i
  const all=problem.steps.length
  return `<div class="ribbon"><div class="quick"><b>第 ${at+1} / ${all} 步</b>${button(learn?'lookup':'question',learn?'查符号与公式':'回看题干','consult','aria-haspopup="dialog"')}</div><div class="rail">${problem.steps.map((s,i)=>learn?
   `<button data-act="go" data-index="${i}" class="${i===at?'here':i<at?'past':''}" title="${escape(s.title)}" aria-label="第 ${i+1} 步，${escape(s.title)}" aria-current="${i===at?'step':'false'}">${i+1}</button>`:
   `<span class="${i===at?'here':x.log[i]?'past':''}">${i+1}</span>`).join('')}</div></div>`
}
function chapterLink(){
 return `<a class="source" href="index.html#${escape(topic.link)}">回看 ${topic.section} 图解 ↗</a>`
}
function params(){
 return `<div class="params" id="params" ${customOpen?'':'hidden'}><div class="fields">${problem.fields.map(({label,options,value},index)=>
   `<label>${escape(label)}<select data-field="${index}">${options.map((n,j)=>`<option value="${j}" ${value===n?'selected':''}>${display(n)}</option>`).join('')}</select></label>`).join('')}</div>
   <div class="paramactions">${button('default','恢复原例','flat')}${button('apply','用这组数重新开始','small')}</div>
   <small>确认后会从第 1 步重新开始，保留已掌握记录。</small></div>`
}
function formulas(){
 return `<div class="formulas">${topic.formulas.map(f=>`<div>${escape(f)}</div>`).join('')}</div>`
}
function glossary(){
 return `<dl class="definitions">${problem.glossary.map(([name,meaning])=>
   `<div><dt>${escape(name)}</dt><dd>${escape(meaning)}</dd></div>`).join('')}</dl>`
}
function rules(){
 return `<div class="rules"><b>公式与规则</b>${formulas()}</div>`
}
function question(){
 return `<p>${escape(problem.prompt)}</p>${problem.code?`<pre><code>${escape(problem.code)}</code></pre>`:''}`
}
function consult(action,index){
 let title,body
 if(action==='earlier'){
   const last=state.mode==='try'?state.exercise.i:review?problem.steps.length:state.at
   if(!Number.isInteger(index)||index<0||index>=last)return
   const step=problem.steps[index]
   title=`第 ${index+1} 步 · ${step.title}`
   body=`<p class="ask">${escape(step.ask)}</p>${solution(step,false)}`
 }else if(action==='lookup'&&state.mode==='learn'){
   title='符号与公式'
   body=glossary()+rules()
 }else{
   title='本题条件'
   body=question()
 }
 $('#reference-title').textContent=title
 $('#reference-body').innerHTML=body
 reference.showModal()
 reference.scrollTop=0
}
reference.addEventListener('close',()=>{$('#reference-body').replaceChildren()})
reference.addEventListener('click',e=>{
  const r=reference.getBoundingClientRect()
  if(e.target===reference&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))reference.close()
})
function promptBlock(){
  const learn=state.mode==='learn'
  return `<section class="prompt" id="prompt">
   <div class="line"><strong>${learn?'例题':'练习题'}</strong><div class="tools">
    ${button('params',icon('sliders',16)+'自己改数','flat','aria-controls="params" aria-expanded="'+customOpen+'"')}
    ${button('random',icon('refresh',16)+'换一组数','flat')}</div></div>
   ${params()}
   ${question()}
   ${learn?`<div class="approach"><strong>解题思路</strong>${escape(problem.intro)}</div>
     <div class="prep">
      <details id="primer" ${glossaryOpen?'open':''}><summary>符号与单位 <small>${problem.glossary.length} 项</small></summary>${glossary()}</details>
      ${button('jump',review?'看完整解法 ↓':`去第 ${state.at+1} 步 ↓`,'flat')}
     </div>${rules()}`:''}
  </section>`
}
function learnStep(){
 const s=problem.steps[state.at],last=state.at===problem.steps.length-1
 return `<section class="step" id="stage" aria-labelledby="stage-name">
    ${ribbon()}<h2 id="stage-name">${escape(s.title)}</h2><p class="ask">${escape(s.ask)}</p>
    ${solution(s)}${last?summary():''}
    <div class="buttons">${button('prev','← 上一步','',state.at?'':'disabled')}
    ${last?button('new-practice','换数自己练 →','primary'):button('next','下一步 →','primary')}</div>
   </section>`
}
function reviewBlock(){
 return `<section id="stage" class="step review"><div class="line"><h2>完整解法</h2>${button('review','返回分步','flat')}</div>
   ${problem.steps.map((s,i)=>`<section><h3>${i+1}. ${escape(s.title)}</h3><p class="ask">${escape(s.ask)}</p>${solution(s)}</section>`).join('')}
   ${summary()}<div class="buttons">${button('review','返回分步')}${button('new-practice','换数自己练 →','primary')}</div></section>`
}
function answerForm(s,x){
 const control=s.choices?`<fieldset><legend class="sr">选择答案</legend>${s.choices.map((v,i)=>`<label class="option"><input type="radio" name="choice" value="${i}" ${String(v)===x.input?'checked':''}><span>${display(v)}</span></label>`).join('')}</fieldset>`:
 `<div class="number"><input id="number" type="text" inputmode="decimal" aria-label="本步答案" placeholder="填入数值" autocomplete="off" value="${escape(x.input)}">${button('sign','±','','aria-label="切换正负号" title="切换正负号"')}${s.unit?`<span>${escape(s.unit)}</span>`:''}</div>`
 return `<form id="response">
    ${control}
    <div id="message" role="status">${err?`<p class="notice error">${escape(err)}</p>`:''}</div>
    <div class="assist">
     ${button('hint','看提示','flat')}${button('formula',x.expanded?'收起公式':'查符号与公式','flat',`aria-expanded="${!!x.expanded}"`)}${button('reveal','看本步解法','flat')}
    </div>
    ${x.hint?`<p class="notice">${escape(s.hint)}</p>`:''}
    ${x.expanded?`<div class="help-rules">${glossary()}${rules()}${button('resume-answer','收起并继续作答 ↑','small')}</div>`:''}
    <div class="buttons"><small>${x.hint||x.tip||x.attempts?'这一步可以反复试算':'答完再看这一步的推导'}</small><button type="submit" class="btn primary">检查答案</button></div>
 </form>`
}
function practiceStep(){
 const x=state.exercise, s=problem.steps[x.i], result=x.log[x.i], last=x.i===problem.steps.length-1
 const prior=problem.steps.slice(0,x.i)
 const memory=prior.length?`<details class="previous"><summary>上一步得到 ${numericAnswer(prior.at(-1))} · 查看已算步骤</summary>${prior.map((prev,i)=>`<p>${i+1}. ${escape(prev.title)}　${escape(prev.math)}</p>`).join('')}</details>`:''
 const solved=x.log.filter(a=>a==='clean').length
 const total=problem.steps.length
 const complete=solved===total&&!x.peek
 const missed=problem.steps.flatMap((s,i)=>x.log[i]==='clean'?[]:[`第 ${i+1} 步「${escape(s.title)}」`])
 const score=`<div class="report"><strong>独立答对 ${solved} / ${total} 步</strong>
    <p>${complete?'这次没有看提示，每步都一次答对了。这个题型已记为掌握。':(missed.length?'下次重点再算'+missed.join('、')+'。':'')+(x.peek?'这次看过同一组数字的例题。':'')+'换一组数字，试试全程独立完成。'}</p></div>`
 return `<section id="stage" class="step" aria-labelledby="stage-name">
    ${ribbon()}${memory}
    <h2 id="stage-name">${escape(s.title)}</h2><p class="ask test">${escape(s.ask)}</p>
    ${!result?answerForm(s,x):`<div class="notice ${result==='read'?'':'good'}" role="status">${result==='read'?'本步解法':result==='clean'?'答对了':'现在算对了'}　<strong>${numericAnswer(s)}</strong></div>
    ${solution(s)}${last?score+summary():''}
    <div class="buttons">${last?button('retry','原题重练')+button('new-practice','换数再练 →','primary'):button('advance','继续下一步 →','primary')}</div>`}
   </section>`
}
function paint(place){
 const learn=state.mode==='learn'
 save()
 const next=lessons[lessons.indexOf(topic)+1]
 const side=$('.sidebar'),pos=side?side.scrollTop:null
 const href=filter==='all'?'#all':'#'+filter
 const heading=`<div class="crumb"><div>${badge(topic.rank)} <span>${names(topic.rank)}　·　${topic.section}</span></div>${chapterLink()}</div>
  <div class="lesson-title"><div><h1>${escape(topic.title)}</h1><p class="sub">${escape(topic.en)}</p></div>
  <div class="switch" role="group" aria-label="学习方式">
    <button data-act="learn" aria-pressed="${learn}">跟着算</button><button data-act="try" aria-pressed="${!learn}">自己练</button>
  </div></div>`
 main.innerHTML=`<div class="layout">
  <aside class="sidebar"><a class="back" href="${href}">← 返回题型目录</a>${navList()}</aside>
  <article class="lesson ${topic.rank}"><a class="mobile-back back" href="${href}">← 返回题型目录</a>
  ${heading}${promptBlock()}
  ${learn?review?reviewBlock():learnStep():practiceStep()}
  <div class="after">${learn&&!review?button('review','查看完整解法','flat'):`<a href="${href}">返回目录</a>`}
    ${next?`<a class="next-link" href="#${next.id}">下一题型 · ${escape(next.title)} →</a>`:'<a href="#all">所有题型 →</a>'}</div>
  <p class="sub endnote">${learn?'点「自己练」可用本题数字逐步作答，也可换数重做。':'回看题干不影响成绩。不查公式、不看提示或解法，每步一次答对才记为掌握。'}${persistent?'':'当前浏览器不允许保存进度。'}</p>
  </article></div>`
 const current=$('.sidebar [aria-current]'),box=$('.sidebar')
 if(pos!==null)box.scrollTop=pos
 if(current.offsetTop<box.scrollTop+40||current.offsetTop+current.offsetHeight>box.scrollTop+box.clientHeight)box.scrollTop=Math.max(0,current.offsetTop-box.clientHeight*.4)
 if(place==='top')scrollTo(0,0)
 if(place==='step'||place==='prompt'){
   const dest=$(place==='step'?'#stage':'#prompt')
   const r=dest.getBoundingClientRect()
   if(r.top<63||r.bottom>innerHeight-7)dest.scrollIntoView({block:'start',behavior:'instant'})
 }
 if(place==='answer'){
   const note=$('#stage .notice')
   if(note)note.scrollIntoView({block:'nearest',behavior:'instant'})
 }
 document.title=topic.title+' · 计算题专项 · COMP7810A'
}
function commit(result){
 const x=state.exercise
 x.started=true
 x.log[x.i]=result
 if(x.i===problem.steps.length-1){
    state.done=true
    if(!x.peek&&x.log.length===problem.steps.length&&x.log.every(k=>k==='clean'))state.mastered=true
 }
 err=wrong=''
 paint('answer')
}
main.addEventListener('submit',event=>{
 event.preventDefault()
 if(event.target.id!=='response')return
 const x=state.exercise,s=problem.steps[x.i]
 if(x.log[x.i])return
 const verdict=gradeStep(s,x.input)
 if(verdict===true){
   commit(x.attempts||x.hint||x.tip||x.peek?'help':'clean')
   return
 }
 if(verdict===null){
   err=s.choices?'先选一项，再检查答案。':'请输入一个数，例如 12.5。单位不用填写。'
 }else{
   x.started=true;x.attempts++;x.hint=true
   wrong=x.input
   err=`你填了「${wrong}」，这一步还没算对。${x.attempts>1?'可以看本步解法，再独立练一遍。':'对照下面的提示再试一次。'}`
 }
 paint('answer')
 if(!s.choices)$('#number').select()
})
main.addEventListener('input',e=>{
 if(!topic||!e.target.closest('#response'))return
 const x=state.exercise, s=problem.steps[x.i]
 x.input=s.choices?String(s.choices[+e.target.value]):e.target.value
 x.started=true;err=''
 $('#message').textContent=''
 save()
})
main.addEventListener('click',event=>{
 const b=event.target.closest('[data-act]')
 if(!b)return
 const act=b.dataset.act
 if(act==='clear'){
   search=''
   if(location.hash==='#all'||!location.hash){filter='all';hub()}else location.hash='all'
   return
 }
 if(!topic)return
 const x=state.exercise
 if(['lookup','question','earlier'].includes(act)){consult(act,Number(b.dataset.index));return}
 if(act==='jump'){
   const stage=$('#stage')
   stage.tabIndex=-1
   stage.focus({preventScroll:true})
   stage.scrollIntoView({block:'start'})
   return
 }
 if(act==='sign'){
   const field=$('#number')
   const raw=field.value.normalize('NFKC').trim()
   field.value=/^[-−]/.test(raw)?raw.slice(1):'-'+raw.replace(/^\+/,'')
   field.dispatchEvent(new Event('input',{bubbles:true}))
   field.focus()
   field.setSelectionRange(field.value.length,field.value.length)
   return
 }
 if(act==='params'){
   customOpen=!customOpen;$('#params').hidden=!customOpen;b.setAttribute('aria-expanded',customOpen)
   return
 }
 if(act==='apply'){
   const values=[...main.querySelectorAll('[data-field]')].map((el,j)=>problem.fields[j].options[+el.value])
   replaceProblem(buildProblem(topic,values),state.mode);return
 }
 if(act==='default'){replaceProblem(buildProblem(topic),state.mode);return}
 if(act==='random'||act==='new-practice'){replaceProblem(changeNumbers(topic,problem),act==='random'?state.mode:'try');return}
 if(act==='learn'||act==='try'){
   if(state.mode===act)return
   if(act==='learn'&&x.log.length<problem.steps.length){state.at=x.i;x.peek=true}
   state.mode=act;review=false;customOpen=false;err=''
   paint('top');return
 }
 if(act==='resume-answer'){
   x.expanded=false
   paint('step')
   ;($('#number')||$('.option input:checked')||$('.option input'))?.focus({preventScroll:true})
   return
 }
 if(act==='hint'||act==='formula'){
   if(act==='hint')x.hint=true;else {x.tip=true;x.expanded=!x.expanded}
   x.started=true
   paint('answer')
   if(act==='formula'&&x.expanded)$('#response .assist').scrollIntoView({block:'start'})
   else if(act==='hint')$('#response > .notice')?.scrollIntoView({block:'nearest'})
   return
 }
 if(act==='reveal'){commit('read');return}
 if(act==='retry'){resetExercise();err='';paint('prompt');return}
 if(act==='advance'){
   if(!x.log[x.i]||x.i>=problem.steps.length-1)return
   x.i++;x.input='';x.attempts=0;x.hint=false;x.tip=false;x.expanded=false
 }else if(act==='review')review=!review
 else if(act==='next'||act==='prev'||act==='go'){
   const i=act==='go'?+b.dataset.index:state.at+(act==='next'?1:-1)
   state.at=Math.max(0,Math.min(problem.steps.length-1,i))
 }else return
 paint('step')
})
function route(){
 if(reference.open)reference.close()
 const hash=location.hash.slice(1)
 if(hash==='content'){main.focus();return}
 const t=Object.hasOwn(topics,hash)?topics[hash]:null
 const old=topic
 if(t){
   if(!old)chapterPos=scrollY
   init(t)
   $('#leftback').href='#'+filter
   $('#leftback').textContent='题型目录'
   paint('top')
 }else{
   const target=[...ranks,'retry'].includes(hash)?hash:'all'
   if(!old||target!==filter){chapterPos=0;if(target!==filter)search=''}
   filter=target
   hub()
   scrollTo(0,chapterPos)
 }
}
$('.skip').onclick=e=>{e.preventDefault();main.focus()}
main.addEventListener('toggle',e=>{
 if(e.target.id==='primer'&&e.target.isConnected)glossaryOpen=e.target.open
},true)
window.addEventListener('hashchange',route)
if('scrollRestoration' in history)history.scrollRestoration='manual'
route()
})()
