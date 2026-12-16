(()=>{
'use strict';
const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)],by=id=>document.getElementById(id);
const bd=document.body, doc=document.documentElement, mobile=matchMedia('(max-width:960px)'),toc=by('toc');

function read(k){try{return localStorage.getItem('hku7810a-reader-'+k)}catch{}}
function save(k,v){try{localStorage.setItem('hku7810a-reader-'+k,v)}catch{}}
const navlinks=$$('.navlink'),navmap=Object.fromEntries(navlinks.map(a=>[a.hash.slice(1),a])),groups=$$('.branch');
let active='',frame,lock=0;
$$('[data-show]').forEach(btn=>btn.addEventListener('click',()=>{
 for(const b of $$('[data-show]')){
   b.setAttribute('aria-pressed',b===btn);
   by(b.getAttribute('aria-controls')).hidden=b!==btn;
 }
}));
function prefs(yes){by('prefs').hidden=!yes;by('aa').setAttribute('aria-expanded',yes)}
function drawer(visible){
 const m=mobile.matches;
 bd.classList.toggle('drawer-show',m&&visible);bd.classList.toggle('nonav',!m&&!visible);
 by('drawer').setAttribute('aria-expanded',visible);by('veil').hidden=!(m&&visible);
 if(m&&visible){by('mobileclose').focus({preventScroll:true});follow()}
}
function toggleNav(){keepPlace(()=>{drawer(by('drawer').getAttribute('aria-expanded')!=='true');applyReader()});follow()}
by('drawer').onclick=toggleNav;by('veil').onclick=by('mobileclose').onclick=()=>drawer(false)
mobile.addEventListener('change',()=>{drawer(!mobile.matches);applyReader()});drawer(!mobile.matches);
function expand(group,yes){
 if(!group)return;
 const button=$('.twist',group);button.setAttribute('aria-expanded',yes);$('.sub',group).hidden=!yes;
 group.querySelector('.parent').classList.toggle('selected',!yes&&group.classList.contains('has-current'));
}
function updateExpand(){
 const all=groups.every(g=>!$('.sub',g).hidden);
 const b=by('unfold');b.setAttribute('aria-expanded',all);b.title=all?'折叠全部章节':'展开全部章节';b.setAttribute('aria-label',b.title)
}
function follow(){
 if(!active||!navmap[active]||!by('navpanel').clientWidth)return;
 let item=navmap[active];if(!item.offsetHeight)item=item.closest('.branch')?.querySelector('.parent');
 if(!item)return;const b=item.getBoundingClientRect(),c=toc.getBoundingClientRect();
 if(b.top<c.top+2||b.bottom>c.bottom-2)toc.scrollTop+=b.top-c.top-.34*c.height;
 if(active==='home')toc.scrollTop=0;
}
if(innerHeight<910||mobile.matches)expand(groups[1],false);
if(innerHeight<705)expand(groups[0],false);
groups.forEach(group=>$('.twist',group).onclick=()=>{expand(group,$('.sub',group).hidden);updateExpand()})
by('unfold').onclick=()=>{let want=by('unfold').getAttribute('aria-expanded')!=='true';groups.forEach(g=>expand(g,want));updateExpand();follow()}
updateExpand()
function select(id){
 if(!navmap[id])id='home';
 if(id===active)return;
 if(active){navmap[active]?.classList.remove('current');navmap[active]?.removeAttribute('aria-current')}
 active=id;
 let item=navmap[active];
 item.classList.add('current');item.setAttribute('aria-current','location');
 groups.forEach(g=>{g.classList.remove('has-current');$('.parent',g).classList.remove('selected')})
 let group=item.closest('.branch');if(group){group.classList.add('has-current');expand(group,true);updateExpand()}
 if(performance.now()>lock)follow();
}
const sections=$$('article>section');
function sync(){
 frame=null;const y=window.scrollY, total=doc.scrollHeight-innerHeight;
 let p=Math.max(0,Math.min(100,Math.round(y/Math.max(total,1)*100)));
 doc.style.setProperty('--prog',p+'%');by('percent').value=p+'%';by('toTop').hidden=y<670;
 let id='home';
 for(let i=sections.length-1;i>=0;i--){let v=sections[i];if(v.getBoundingClientRect().top<=by('drawer').parentElement.offsetHeight+58){id=v.id;break}}
 if(total-y<4)id=sections[sections.length-1].id;select(id)
}
function schedule(){if(!frame)frame=requestAnimationFrame(sync)}
document.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule)
new ResizeObserver(schedule).observe($('article'));
function here(t){
 const tag=t.closest('section');return tag?tag.id:'home'
}
function reveal(t){
 if(!t)return;
 for(let a=t;a;a=a.parentElement)if(a.tagName==='DETAILS')a.open=true;
}
function jump(t,push=true){
 if(!t)return;
 if(mobile.matches)drawer(false);
 prefs(false);
 showDeep(t.closest(".longread"),true);
 if(t.closest('.woptional')&&bd.classList.contains('examonly'))showDeep(t.closest('section').querySelector('.longread'),true);
 reveal(t);
 if(t.closest('.switch-row')&&by('routes').classList.contains('covered'))by('coverRoute').click();
 if(push&&location.hash!=='#'+t.id)try{history.pushState(null,'','#'+t.id)}catch{location.hash=t.id}
 if(t.id==='home')scrollTo(0,0);else t.scrollIntoView({block:'start',behavior:'instant'});
 const panel=t.closest('.tablebox');
 if(panel&&t.clientWidth<=panel.clientWidth){const rect=t.getBoundingClientRect(),br=panel.getBoundingClientRect();if(rect.right>br.right||rect.left<br.left)panel.scrollLeft+=rect.left-br.left-10}
 select(here(t));schedule()
}
function hashGo(){if(location.hash==="#added"){history.replaceState(null,"","#practice");training.enter("added",false);return} if(location.hash==="#practice"){training.enter("hub",false);return} training.dismiss(false);if(location.hash)jump(by(location.hash.slice(1)),false);else schedule()}
document.addEventListener('click',ev=>{
 const a=ev.target.closest('a[href^="#"]');
 if(!a||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
 const t=by(a.getAttribute('href').slice(1));if(!t)return;
 ev.preventDefault();a.closest('dialog')?.close();
 if(a.closest('nav'))lock=performance.now()+220;
 jump(t)
})
window.addEventListener('hashchange',hashGo);window.addEventListener('pageshow',schedule);
document.addEventListener('click',ev=>{if(!ev.target.closest('.opt'))prefs(false)})
by('aa').onclick=()=>prefs(by('prefs').hidden)
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,Math.round(v)));
const readerDefault={font:15,nav:236,margin:null,wide:false};
const savedMargin=read('margin');
let settings={
 font:clamp(Number(read('font'))||readerDefault.font,8,32),
 nav:clamp(Number(read('nav'))||readerDefault.nav,160,420),
 margin:savedMargin && Number.isFinite(+savedMargin)?+savedMargin:null,
 wide:read('wide')==='true'
};
let gutter,navSize,minMargin,maxMargin,maxNav;
const pt=by('pt'),wide=by('wide'),grips=$$('.grip'),measure=by('measure');
function keepPlace(fn){
 const s=by(active)||by('home');
 const focus=[...s.children].find(node=>node.getBoundingClientRect().bottom>=95) || s;
 const before=focus.getBoundingClientRect().top,scrolled=window.scrollY>10;
 fn();
 if(scrolled)window.scrollBy(0,focus.getBoundingClientRect().top-before)
}
function paintRange(id,value,min,max){
 const el=by(id);
 el.min=min;el.max=max;el.value=value;
 el.setAttribute('aria-valuetext',value+' 像素');
 el.style.setProperty('--pos',100*(value-min)/Math.max(1,max-min)+'%')
}
function applyReader(){
 const w=doc.clientWidth,small=mobile.matches;
 maxNav=small?clamp(w-32,160,420):420;
 navSize=clamp(settings.nav,160,maxNav);
 const area=w-(small||bd.classList.contains('nonav')?0:navSize);
 minMargin=small?8:16;
 maxMargin=Math.max(minMargin,Math.floor((area-(small?Math.min(440,Math.max(278,area*.66)):480))/2));
 const target=w>=1640?980:920;
 const auto=small?Math.round(area*.05):Math.max(40,Math.round((area-target)/2));
 gutter=clamp(settings.margin??(settings.wide?minMargin:auto),minMargin,maxMargin);
 doc.style.setProperty('--nav',navSize+'px');
 doc.style.setProperty('--gutter',gutter+'px');
 doc.style.setProperty('--size',settings.font+'px');
 if(pt.valueAsNumber!==settings.font)pt.value=settings.font;
 by('smaller').disabled=settings.font<=8;by('larger').disabled=settings.font>=32;
 wide.checked=settings.wide;
 paintRange('fontRange',settings.font,8,32);
 paintRange('navRange',navSize,160,maxNav);
 paintRange('marginRange',gutter,minMargin,maxMargin);
 by('navValue').value=navSize+' px';by('marginValue').value=gutter+' px';
 by('autoMargin').setAttribute('aria-pressed',settings.margin===null&&!settings.wide);
 for(const grip of grips){
  const nav=grip.id==='navGrip';
  grip.setAttribute('aria-valuemin',nav?160:minMargin);
  grip.setAttribute('aria-valuemax',nav?maxNav:maxMargin);
  grip.setAttribute('aria-valuenow',nav?navSize:gutter);
  grip.setAttribute('aria-valuetext',(nav?navSize:gutter)+' 像素')
 }
 schedule()
}
function persist(){
 for(const [k,v] of Object.entries(settings))save(k,v??'auto')
}
function adjust(changes,commit=true){
 keepPlace(()=>{Object.assign(settings,changes);applyReader()});
 if(commit)persist();
 follow()
}
applyReader();
window.addEventListener('resize',applyReader);
by('larger').onclick=()=>adjust({font:clamp(settings.font+1,8,32)});
by('smaller').onclick=()=>adjust({font:clamp(settings.font-1,8,32)});
by('fontRange').oninput=e=>adjust({font:+e.target.value});
by('navRange').oninput=e=>adjust({nav:+e.target.value});
by('marginRange').oninput=e=>adjust({margin:+e.target.value,wide:false});
by('autoMargin').onclick=()=>adjust({margin:null,wide:false});
wide.onchange=()=>adjust({wide:wide.checked,margin:null});
by('resetReader').onclick=()=>adjust(readerDefault);
pt.onfocus=()=>pt.select();
pt.oninput=()=>{const n=pt.valueAsNumber;if(Number.isInteger(n)&&n>=8&&n<=32&&n!==settings.font)adjust({font:n})};
pt.onblur=()=>{const n=pt.valueAsNumber;const font=Number.isFinite(n)?clamp(n,8,32):settings.font;if(font!==settings.font)adjust({font});pt.value=font};
pt.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();pt.blur()}};
for(const grip of grips){
 const nav=grip.id==='navGrip',direction=grip.id==='rightGrip'?-1:1;
 const current=()=>nav?navSize:gutter;
 const reset=()=>adjust(nav?{nav:readerDefault.nav}:{margin:null,wide:false});
 const resize=(value,commit)=>adjust(nav?{nav:clamp(value,160,maxNav)}:{margin:clamp(value,minMargin,maxMargin),wide:false},commit);
 let drag=null,raf=0;
 function update(){
  raf=0;if(!drag)return;
  const delta=direction*(drag.x-drag.start);
  if(!delta&&!drag.changed)return;
  drag.changed=true;
  if(drag.initial+delta!==current())resize(drag.initial+delta,false);
  measure.textContent=(nav?'目录 ':'边距 ')+current()+' px';measure.hidden=false;
  measure.style.left=clamp(drag.x+16,8,innerWidth-110)+'px';
  measure.style.top=clamp(drag.y-42,62,innerHeight-42)+'px'
 }
 grip.onpointerdown=e=>{
  if(drag||e.button!==0||!e.isPrimary)return;
  e.preventDefault();prefs(false);
  drag={id:e.pointerId,start:e.clientX,x:e.clientX,y:e.clientY,initial:current(),original:{...settings}};
  grip.setPointerCapture(e.pointerId);
  grip.classList.add('moving');bd.classList.add('adjusting')
 };
 grip.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  drag.x=e.clientX;drag.y=e.clientY;
  if(!raf)raf=requestAnimationFrame(update)
 };
 function end(e){
  if(!drag||e.pointerId!==drag.id)return;
  cancelAnimationFrame(raf);raf=0;
  if(e.type==='pointercancel')adjust(drag.original,false);
  else{if(e.type==='pointerup')drag.x=e.clientX;update();if(drag.changed)persist()}
  drag=null;measure.hidden=true;grip.classList.remove('moving');bd.classList.remove('adjusting')
 }
 grip.onpointerup=grip.onpointercancel=grip.onlostpointercapture=end;
 grip.ondblclick=reset;
 grip.onkeydown=e=>{
  if(e.key==='Enter'){reset();return}
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const step=direction*(e.shiftKey?20:4)*(e.key==='ArrowRight'?1:-1);
  resize(e.key==='Home'?0:e.key==='End'?innerWidth:current()+step,true)
 }
}
by('print').onclick=()=>{prefs(false);print()}
const recalls=$$('.recall'),recallAll=by('recall-all');
function recallLabel(){
 const count=recalls.filter(d=>d.open).length;
 recallAll.textContent=count===recalls.length?'收起全部答案':'展开全部答案';
 by('tally').textContent='已展开 '+count+' / '+recalls.length
}
recallAll.onclick=()=>{const state=recalls.some(d=>!d.open);for(const item of recalls)item.open=state;recallLabel()};
recalls.forEach(d=>d.addEventListener('toggle',recallLabel));
const cover=by('coverRoute');
cover.onclick=()=>{
 const hiding=by('routes').classList.toggle('covered');
 cover.setAttribute('aria-pressed',hiding);cover.textContent=hiding?'显示退出条件':'遮住退出条件'
};

let prevPrint=[];
window.addEventListener('beforeprint',()=>{prevPrint=$$('.references:not([open]),.wsrc:not([open]),.recall:not([open])');prevPrint.forEach(el=>el.open=true)});
window.addEventListener('afterprint',()=>prevPrint.forEach(el=>el.open=false));
const answers=$$('.question details'),all=by('answers-all');
function answerLabel(){all.textContent=answers.every(d=>d.open)?'收起全部解法':'展开全部解法'}
all.onclick=()=>{const v=answers.some(d=>!d.open);answers.forEach(d=>d.open=v);answerLabel()}
answers.forEach(d=>d.addEventListener('toggle',answerLabel))
$$('.copy').forEach(btn=>btn.onclick=async()=>{
 const text=$('pre code',btn.closest('.sample')).textContent;
 let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch{
 let tmp=document.createElement('textarea');tmp.value=text;tmp.style.cssText='position:fixed;top:0;left:0;opacity:0';bd.appendChild(tmp);tmp.select();
 try{ok=document.execCommand('copy')}catch{}tmp.remove()
 }
 const label=$('span',btn);label.textContent=ok?'已复制':'请手动复制';setTimeout(()=>label.textContent='复制',1700)
})
const dialogs=$$('dialog')
function open(d){prefs(false);if(mobile.matches)drawer(false);dialogs.forEach(o=>o.open&&o.close());d.showModal()}
dialogs.forEach(d=>{
 $('.dismiss',d).onclick=()=>d.close()
 d.addEventListener('click',ev=>{const b=d.getBoundingClientRect();if(ev.target===d&&(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom))d.close()})
})
by('figs').onclick=()=>open(by('gallery'))
// The same vector drawing moves between the chapter and the enlarged view.
const mapHost=by('mm-inline'), mapSvg=$('.mm-svg',mapHost),atlas=by('atlas'),plane=by('mm-plane'),mapScroll=by('mm-scroll');
const mapBranches=$$('.mm-topic',mapSvg), coverMap=by('mm-cover');
const notes=[
 '同样的助记词、口令和派生路径能找回同一账户。钱包恢复了钥匙，余额一直记在链上。',
 '签名证明授权，共识排顺序，合约检查余额。实际用 60,000 Gas，单价 20 gwei，就付 0.0012 ETH。',
 '只选 4 和 9 两笔输出，付 11，手续费 0.1，找零 1.9。另一笔未选的 6 仍可花。共同输入不足以证明同一人持有。',
 '用户给额度，管理员给角色。Forge 测试中，prank 只管下一次调用，expectRevert 要核对失败原因。18 + 8 − 6 = 20 是换算精度差。',
 '假设能按每枚 1 美元赎回，1,000 枚的毛差额为 40 美元。若总成本是 45 美元，就净亏 5 美元，折价可能持续。',
 'Lab 1 平价库看谁持币。Bob 没有存款也能兑。直接捐入的 20 mUSDC 只增加储备，不增加 sUSD 供应。',
 'Lab 1 抵押库看谁欠债。1 mWETH 跌至 1,056 美元，清算人付 960 sUSD，按 10% 奖励可得 960 × 1.1 ÷ 1,056 = 1 mWETH。',
 'Lab 2 只有 300 份按 1.25 锁价。未烧的 800 份按 1.40 算是 1,120，实际承诺为 700 + 375 = 1,075。若仅有原存款 960，缺口就是 115。'
];
let mapZoom=1,mapFit=1,focusIndex=-1,dragMap=null,ignoreMapClick=false;
function maskLabel(){
 const hidden=mapSvg.classList.contains('mm-covered');
 coverMap.setAttribute('aria-pressed',hidden);
 coverMap.textContent=hidden?'显示细节':'遮住细节';
 $('.mm-wide',by('mindmap')).textContent=hidden?'先看关键词复述。点击被遮住的知识点揭晓，再点可回看原文。':'左边看账本如何更新，右边看钱如何兑回。点击分支可跳转到讲解。'
}
coverMap.onclick=()=>{
 mapSvg.classList.toggle('mm-covered');
 $$('.known',mapSvg).forEach(t=>t.classList.remove('known'));
 maskLabel()
};
function mapHint(n){
 focusIndex=n;
 mapBranches.forEach((g,i)=>g.classList.toggle('mm-focus',i===n));
 by('mm-topic').textContent=n<0?'从中间的 960 出发':(n+1)+' / 8　'+$('.mm-parent text',mapBranches[n]).textContent;
 by('mm-tip').textContent=n<0?'从左到右看八条分支，点知识点可回到讲解。放大后可拖动浏览。':notes[n]
}
function sizeMap(factor,x=.5,y=.5){
 const w=mapScroll.clientWidth,h=mapScroll.clientHeight;
 if(!w||!h)return;
 mapFit=Math.min(w/1260,h/808);
 mapZoom=Math.min(4,Math.max(mapFit,factor||mapFit));
 mapSvg.style.width=(1260*mapZoom)+'px';mapSvg.style.height=(808*mapZoom)+'px';
 mapScroll.scrollLeft=mapScroll.scrollWidth*x-w/2;
 mapScroll.scrollTop=mapScroll.scrollHeight*y-h/2;
 mapScroll.classList.toggle('movable',mapZoom>mapFit+.001);
 by('mm-percent').value=Math.round(mapZoom*100)+'%';
 by('mm-minus').disabled=mapZoom<=mapFit+.001;
 by('mm-plus').disabled=mapZoom>=3.99
}
function fitMap(){mapHint(-1);sizeMap(0)}
function focusOn(n){
 n=(n+8)%8;mapHint(n);
 const z=Math.min(mapScroll.clientWidth/505,mapScroll.clientHeight/224,1.87);
 sizeMap(z,n<4?250/1260:1010/1260,(110+(n%4)*196)/808)
}
function scaleMap(f){
 const x=(mapScroll.scrollLeft+mapScroll.clientWidth/2)/mapScroll.scrollWidth,y=(mapScroll.scrollTop+mapScroll.clientHeight/2)/mapScroll.scrollHeight;
 if(mapZoom*f<=mapFit+.001)fitMap();else sizeMap(mapZoom*f,x,y)
}
function showMap(index=-1){
 if(!atlas.open){plane.append(mapSvg);open(atlas)}
 index<0?fitMap():focusOn(index)
}
function restoreMap(){
 if(atlas.open)return;
 mapHost.append(mapSvg);mapSvg.style.removeProperty('width');mapSvg.style.removeProperty('height');
 mapHint(-1);dragMap=null;ignoreMapClick=false;mapScroll.classList.remove('moving')
}
atlas.addEventListener('close',restoreMap)
by('mm-open').onclick=()=>showMap(mapHost.clientWidth<701?0:-1);
by('mm-plus').onclick=()=>scaleMap(1.25);
by('mm-minus').onclick=()=>scaleMap(.8);
by('mm-fit').onclick=fitMap;
by('mm-back').onclick=()=>focusOn(focusIndex<0?7:focusIndex-1);
by('mm-next').onclick=()=>focusOn(focusIndex+1);
atlas.addEventListener('keydown',ev=>{
 if(ev.metaKey||ev.ctrlKey||ev.altKey)return;
 if(ev.key==='ArrowLeft')by('mm-back').click();
 else if(ev.key==='ArrowRight')by('mm-next').click();
 else if(ev.key==='+'||ev.key==='=')scaleMap(1.25);
 else if(ev.key==='-')scaleMap(.8);
 else if(ev.key==='0')fitMap();
 else return;
 ev.preventDefault()
})
window.addEventListener('resize',()=>{if(atlas.open)focusIndex>=0?focusOn(focusIndex):fitMap()})
window.addEventListener('beforeprint',()=>{if(atlas.open){atlas.close();restoreMap()}})
mapSvg.addEventListener('click',ev=>{
 if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
 const hit=ev.target.closest('.mm-link'),topic=ev.target.closest('.mm-topic');
 const stop=()=>{ev.preventDefault();ev.stopPropagation()};
 if(ignoreMapClick&&ev.detail){ignoreMapClick=false;stop();return}
 if(!atlas.open&&(!hit||(mapHost.clientWidth<701&&ev.detail))){
   stop();showMap(topic?+topic.dataset.topic-1:-1);return
 }
 if(atlas.open&&mapZoom<.56&&hit&&ev.detail){
   stop();if(topic)focusOn(+topic.dataset.topic-1);
   else sizeMap(Math.max(.94,mapScroll.clientWidth/310),.5,hit.classList.contains('mm-audit')?.84:hit.classList.contains('mm-rights')?.14:.5);
   return
 }
 if(mapSvg.classList.contains('mm-covered')&&hit?.classList.contains('mm-leaf')&&!hit.classList.contains('known')){
   stop();hit.classList.add('known');
   if(!$('.mm-leaf:not(.known)',mapSvg)){mapSvg.classList.remove('mm-covered');maskLabel()}
 }
})
mapSvg.addEventListener('dragstart',ev=>ev.preventDefault())
mapScroll.addEventListener('pointerdown',ev=>{
 if(ev.pointerType!=='mouse'||ev.button!==0)return;
 ignoreMapClick=false;
 if(mapZoom<=mapFit+.001)return;
 dragMap={x:ev.clientX,y:ev.clientY,l:mapScroll.scrollLeft,t:mapScroll.scrollTop,id:ev.pointerId}
})
mapScroll.addEventListener('pointermove',ev=>{
 if(!dragMap||dragMap.id!==ev.pointerId)return;
 const dx=ev.clientX-dragMap.x,dy=ev.clientY-dragMap.y;
 if(!dragMap.panning&&Math.hypot(dx,dy)<5)return;
 if(!dragMap.panning){
  mapScroll.setPointerCapture(ev.pointerId);dragMap.panning=true;ignoreMapClick=true;mapScroll.classList.add('moving')
 }
 mapScroll.scrollLeft=dragMap.l-dx;mapScroll.scrollTop=dragMap.t-dy
})
function endMapPan(){dragMap=null;mapScroll.classList.remove('moving')}
for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,endMapPan)


const view=by('viewer'),port=by('viewport')
$('.right-tools',view).appendChild(by('zoomtools').content.cloneNode(true))
let zoom=1;
function scale(n){
 const mx=(port.scrollLeft+port.clientWidth/2)/Math.max(1,port.scrollWidth),my=(port.scrollTop+port.clientHeight/2)/Math.max(1,port.scrollHeight);
 const svg=$('svg',port);if(!svg)return;
 zoom=Math.max(.5,Math.min(3,n));
 svg.style.width=Math.round(zoom*100)+'%';svg.style.minWidth=innerWidth<=760?Math.min(690*zoom,Math.max(0,port.clientWidth-16)*zoom*2.8)+'px':'';
 if(zoom===.5 &&innerWidth<=760)svg.style.minWidth='100%';
 by('ratio').textContent=Math.round(zoom*100)+'%';by('out').disabled=zoom<=.5;by('in').disabled=zoom>=3
 port.scrollLeft=mx*port.scrollWidth-port.clientWidth/2;port.scrollTop=my*port.scrollHeight-port.clientHeight/2;
}
by('out').onclick=()=>scale(zoom-.25);by('in').onclick=()=>scale(zoom+.25);by('ratio').onclick=()=>scale(1);
$$('.diagram').forEach(fig=>{
 const show=()=>{
  $('.dtop b',view).textContent=$('strong',fig).textContent;
  const clone=$('.artboard svg',fig).cloneNode(true);port.replaceChildren(clone);
  open(view);scale(1);port.scrollTo(0,0)
 }
 $('.magnify',fig).onclick=show;
 $('.artboard',fig).onclick=()=>{if(!window.getSelection().toString())show()}
 $('.artboard',fig).onkeydown=e=>{if(e.key==='Enter')show()}
})

function showDeep(box,on){
 if(!box)return;
 box.classList.toggle('unfolded',on);
 const btn=$('.unroll',box.parentNode);
 btn.setAttribute('aria-expanded',on);
 btn.textContent=on?'收起讲义':btn.dataset.label;
}
function guideMode(key){
 bd.classList.toggle('examonly',key==='1');
 for(const b of $$('[data-guide]'))b.setAttribute('aria-pressed',b.dataset.guide===key);
 save('read-mode3',key)
}
// Only exam-first stays collapsed. Both previous reading modes now show all notes.
guideMode(read('read-mode3')==='1'?'1':'0');
$$('[data-guide]').forEach(btn=>btn.onclick=()=>{
 if(btn.getAttribute('aria-pressed')==='true'){
  if(mobile.matches)drawer(false);
  return
 }
 const section=by(active);
 const tag=section?.getBoundingClientRect();
 const anchor=section&&tag.top<0&&tag.bottom>90;
 keepPlace(()=>{guideMode(btn.dataset.guide);tutorials.changeMode(btn.dataset.guide)});
 if(anchor&&section.getBoundingClientRect().bottom<95)jump(section,false);
 if(mobile.matches)drawer(false);schedule()
})
$$('.unroll').forEach(btn=>btn.onclick=()=>{
 const box=by(btn.getAttribute('aria-controls'));
 showDeep(box,!box.classList.contains('unfolded'))
});
for(const line of $$('.keyline')){
 const b=$('.coverWords',line),words=$$('.word',line);
 function update(){
  const covered=words.some(w=>w.getAttribute('aria-pressed')==='true');
  b.setAttribute('aria-pressed',covered);b.textContent=covered?'显示中文':'遮住中文'
 }
 for(const w of words)w.onclick=()=>{w.setAttribute('aria-pressed',w.getAttribute('aria-pressed')!=='true');update()};
 b.onclick=()=>{for(const w of words)w.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');update()}
}
(()=>{
 const root=document.getElementById('m-threshold');
 const q=s=>root.querySelector(s),out=k=>q('[data-mt-live="'+k+'"]');
 const nBox=q('[data-mt-num=n]'),fBox=q('[data-mt-num=f]'),me=q('[data-mt-me]'),jBox=q('[data-mt-j]');
 function compute(){
  const n=nBox.valueAsNumber,f=fBox.valueAsNumber;
  const nOK=nBox.validity.valid&&Number.isInteger(n),fOK=fBox.validity.valid&&Number.isInteger(f);
  const min=3*f+1,max=Math.floor((n-1)/3);
  out('n').textContent=nOK?'最多容忍 ⌊('+n+' − 1) ÷ 3⌋ = '+max+' 人':'填入 1 至 999999 的整数。';
  out('f').textContent=fOK?'至少需要 3 × '+f+' + 1 = '+min+' 人':'填入 0 至 999999 的整数。';
  const target=out('decision');
  target.className='mt-result'+(nOK&&fOK&&n>=min?'':' mt-caution');
  if(!nOK||!fOK){target.textContent='检查上面的整数，再比较人数。';return}
  target.textContent=(n>=min?n+' ≥ '+min+'，满足人数门槛。':n+' < '+min+'，还差 '+(min-n)+' 人。')+'按 f = '+f+' 设计，口信算法用 '+(f+1)+' 轮（f + 1）。'+(f>0?'讲义另列网络连通度至少 '+(2*f+1)+'（2f + 1）。':'');
 }
 [nBox,fBox].forEach(i=>i.addEventListener('input',compute));
 const honest=[1,2,3,4,5],all=[...honest,6];
 let variant=0;
 const first=[0,1,1,1,2,2,2];
 const say=(j,k)=>j===6?[[0,1,2,1,2,1],[0,2,1,2,1,2]][variant][k]:first[j];
 const maj=arr=>arr.find(x=>arr.filter(v=>v===x).length>arr.length/2)??'nil';
 const row=(j,r)=>[r,...all.filter(k=>k!==j&&k!==r)].map(k=>[k,k===6?3-first[j]:say(j,k)]);
 const tally=vs=>vs.filter(v=>v===1).length+' 票为 1，'+vs.filter(v=>v===2).length+' 票为 2';
 const tile=(h,v,hot)=>'<div class="mt-tile'+(hot?' mt-pick':'')+'"><small>'+h+'</small><b>'+v+'</b></div>';
 function setup(){
  const old=+jBox.value||6;
  jBox.innerHTML=all.filter(j=>j!==+me.value).map(j=>'<option value="'+j+'">'+j+' 号</option>').join('');
  jBox.value=String(old===+me.value?6:old);
  draw()
 }
 function draw(){
  const r=+me.value,j=+jBox.value;
  const ballot=row(j,r),values=ballot.map(x=>x[1]),k=ballot[1][0];
  const front=all.map(i=>i===r?first[r]:maj(row(i,r).map(el=>el[1])));
  out('path').innerHTML=[['轮 0','7 → '+j,'原主发给中间人'],['轮 1','7 → '+j+' → '+k,'中间人告诉旁人'],['轮 2','7 → '+j+' → '+k+' → '+r,'旁人转述给我']].map(([a,b,c])=>'<div>'+a+'<b>'+b+'</b>'+c+'</div>').join('');
  out('reports').innerHTML='轮 0，7 号对 1 至 6 号依次报 <b>1、1、1、2、2、2</b>。轮 1，6 号却对 1 至 5 号分别说自己听到 <b>'+honest.map(i=>say(6,i)).join('、')+'</b>。轮 2，6 号转述其他人时故意把 1 和 2 对调。';
  out('inner').innerHTML='我在轮 1 直接听 '+j+' 号报 '+values[0]+'。轮 2 转述这句话的人不能再是原主 7、中间人 '+j+' 或我自己 '+r+'，剩下 '+ballot.slice(1).map(x=>x[0]).join('、')+' 号各转述一次。<div class="mt-strip">'+ballot.map(([k,x],idx)=>tile(idx===0?'我直听':k+' 转述',x,idx===0)).join('')+'</div><div class="mt-result">'+tally(values)+'。至少 3 票才过半，'+j+' 号这条分支记 '+maj(values)+'。</div>';
  out('outer').innerHTML='下面每个格子对应一位直接听过 7 号报数的人。我的格子用轮 0 直收值，其他五格各做一次上面的五票计算。浅黄格是刚核对的分支。<div class="mt-strip mt-six">'+front.map((v,i)=>tile(i+1===r?'我直收':(i+1)+' 号',v,i+1===j)).join('')+'</div><div class="mt-result'+(variant?' mt-caution':'')+'">'+tally(front)+'。六票中至少 4 票才过半，故第 7 列填 '+maj(front)+'。</div><div class="mt-mini">换个诚实接收人再看，直听的票可能改变，最终第 7 列仍相同。再切换 6 号的说法，观察第六格如何改变结论。</div>';
 }
 me.addEventListener('change',setup);jBox.addEventListener('change',draw);
 const variants=[...root.querySelectorAll('[data-mt-variant]')];
 variants.forEach(btn=>btn.addEventListener('click',()=>{variant=+btn.dataset.mtVariant;variants.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));draw()}));
 compute();setup()
})();

const emNames={"P0":"必须掌握","P1":"重点练习","P2":"会解释","P3":"看懂例子","P4":"了解即可","P5":"细节选读"},emOrder=Object.keys(emNames);
const emBadge=g=>'<span class="em-badge" data-rank="'+g+'"><i>'+g+'</i>'+emNames[g]+'</span>';
const training=(()=>{
 const bank=revisionQuestions, chapters=["账本与课程约定","稳定币与价格锚定","代币化、CBDC 与监管","智能合约、Gas 与比特币","共识与隐私","钱包与 Solidity","实验工具与 Shell","稳定币金库","国债代币化","闭卷自测","考前串讲"],sources={"1-48":["香港金管局 · 2026 年 4 月 10 日发牌说明","https://www.hkma.gov.hk/eng/news-and-media/insight/2026/04/20260410/"],"1-30":["香港金管局 · 稳定币发行人制度","https://www.hkma.gov.hk/eng/key-functions/international-financial-centre/stablecoin-issuers/"],"1-40":["中国证监会 · 关于进一步防范和处置虚拟货币等相关风险的通知","https://www.csrc.gov.cn/csrc/c100028/c7614318/content.shtml"],"1-41":["中国证监会 · 关于进一步防范和处置虚拟货币等相关风险的通知","https://www.csrc.gov.cn/csrc/c100028/c7614318/content.shtml"]};
 const table=Object.fromEntries(bank.map(q=>[q.id,q])),panel=document.createElement('dialog');
 panel.id='practice';panel.setAttribute('aria-label','Moodle 模拟做题');bd.append(panel);
 const label=n=>n===1?'卷一':'卷二', spot=q=>label(q.n)+' · 第 '+q.i+' 题', sect=s=>s.slice(1).replace('-','.');
 const abc=n=>'ABCDE'[n],esc=str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const rich=str=>esc(str).split(/\n+/).map((x,i)=>i?' <span class="part">'+x.replace(/^- /,'')+'</span>':x).join('');
 const icons={
 back:'M19 12H5m6 6-6-6 6-6',mark:'M5 21V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0',check:'m4 12 5 5L20 6',down:'m6 9 6 6 6-6',
 mix:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
 paper:'M5 3h10l4 4v14H5ZM14 3v5h5M9 12h6m-6 4h4',wrong:'M3 6q5-3 9 0 4-3 9 0v14q-5-3-9 0-4-3-9 0ZM12 6v14',clock:'M12 3a9 9 0 1 1-9 9 9 9 0 0 1 9-9Zm0 4v5l3 2',
 card:'M3 4h7v6H3ZM14 4h7v6h-7ZM3 14h7v6H3ZM14 14h7v6h-7Z',redo:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
 };
 const ico=(name,w=17)=>`<svg class="ico" viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
 const btn=(act,cap,theme='',opt='')=>`<button type="button" class="qp-btn ${theme}" data-do="${act}" ${opt}>${cap}</button>`;
 let memory={runs:{},wrong:[],seq:0,mode:'learn',last:''},localOK=true;
 try{
  const raw=JSON.parse(read('moodle-v2')||'null');
  if(raw&&raw.runs&&Array.isArray(raw.wrong))memory=raw;
  localStorage.setItem('hku7810a-reader-moodle-check','1');localStorage.removeItem('hku7810a-reader-moodle-check')
 }catch{localOK=false}
 const runs=memory.runs;
 let run=null,screen='hub',mode=memory.mode,lang=false,from='',readerY=0,cardOpen=false,confirming=false,reviewBack=false,chapterChoice='c1';
 let timer,enteredAt=0;
 const remain=st=>st.list.filter(id=>!Number.isInteger(st.choice[id]));
 const finished=st=>st.list.filter(id=>st.done||st.locked[id]||(st.mode==='exam'&&Number.isInteger(st.choice[id]))).length;
 const score=st=>st.list.filter(id=>st.choice[id]===table[id].a).length;
 const sessionName=st=>st.mode==='exam'?'模拟测验':'逐题练习';
 const clock=sec=>[Math.floor(sec/60),sec%60].map(x=>String(x).padStart(2,'0')).join(':');
 function now(){return run?run.elapsed+(enteredAt?Math.floor((Date.now()-enteredAt)/1000):0):0}
 function pause(){if(enteredAt&&run)run.elapsed=now();enteredAt=0;clearInterval(timer)}
 function remember(){
  if(enteredAt&&run){const ms=Date.now()-enteredAt;const s=Math.floor(ms/1000);enteredAt+=s*1000;run.elapsed+=s}
  if(run)memory.last=run.key;
  memory.mode=mode;
  try{localStorage.setItem('hku7810a-reader-moodle-v2',JSON.stringify(memory))}catch{localOK=false}
  try{sessionStorage.setItem('hku7810a-training-view',JSON.stringify({key:run?.key,screen,lang,from,readerY,readId,deskIndex}))}catch{}
 }
 function startTimer(){
  clearInterval(timer);
  if(run&&!run.done&&panel.open&&screen==='task'&&!document.hidden){
   if(!enteredAt)enteredAt=Date.now();
   timer=setInterval(()=>{const cm=$('[data-time]',panel);if(cm)cm.textContent=clock(now())},1000);
  }
 }
 window.addEventListener('pagehide',()=>{pause();if(panel.open)remember()});
 document.addEventListener('visibilitychange',()=>{if(!panel.open)return;if(document.hidden){pause();remember()}else startTimer()})
 const signals=[
  ['aim','primary / primarily','问首要目的或主要用途。先想它解决什么问题，再看附带好处。',/\b(primary|primarily)\b/i],
  ['neg','NOT / incorrect','先圈出否定词。它是在问哪项不成立，还是只否定句子的一部分？',/\b(not|incorrect)\b/i],
  ['only','only / must / all','先找这几个词修饰的对象，再试着举反例。出现绝对词也有可能答对。',/\b(only|must|all)\b/i],
  ['can','can / possible / may / potential','问是否有这种可能。能提高隐私，未必能保证匿名。',/\b(can|possible|may|potential)\b/i],
  ['roman','I / II / III 组合题','遮住选项，先判断每句话，再看题干要求找正确还是错误陈述。',/\bIII\./]
 ];
 const emQuestions=Object.fromEntries(bank.map(q=>[q.id,q.rank]));
 const emGroups={focus:['P0','P1'],explain:['P2'],support:['P3'],skim:['P4']};
 const emLabels={focus:'先练 · P0 和 P1',explain:'P2 · 会解释',support:'P3 · 看懂例子',skim:'P4 · 了解即可'};
 // Refresh old session titles without resetting saved answers or the error log.
 for(const st of Object.values(runs))if(Object.hasOwn(emLabels,st.scope))st.name=emLabels[st.scope];
 const emIn=(id,key)=>emGroups[key]?.includes(emQuestions[id][0]);
 const emScope=key=>bank.filter(q=>emIn(q.id,key)).sort((a,b)=>emOrder.indexOf(emQuestions[a.id][0])-emOrder.indexOf(emQuestions[b.id][0])).map(q=>q.id);
 function emFilters(){
  return '<div class="em-quiet">按优先级练题，先做 P0 和 P1。向量填表、读代码和实验复述还要练「课堂重点」的前 3 项。</div><div class="em-filters">'+
   Object.entries(emGroups).map(([key,grades])=>{
    const n=emScope(key).length, st=runs[mode+'-'+key];
    return '<button type="button" data-do="start" data-key="'+key+'">'+grades.map(g=>emBadge(g)).join('')+'<small>'+(st&&!st.done?'继续 '+finished(st)+' / '+n:n+' 题')+' →</small></button>';
   }).join('')+'</div>'
 }
 const emHow={P0:'练老师明确会考的能力',P1:'对应期末提示的主题',P2:'课堂强调或关联应用',P3:'帮助理解的配套练习',P4:'背景知识，先认得即可'};
 function emQuestion(q,after){
   const [g,p,task,note]=emQuestions[q.id];
   if(!after)return '<div class="em-bar">'+emBadge(g)+'<span>'+emHow[g]+'</span></div>';
   const context=note||({P0:'老师明确说要理解语句。这里用本题练这项能力。',P1:'课堂有相关出题提示，练习时再换一个条件。',P2:'这题练课堂概念的应用。试着给出理由或反例。',P3:'配套练习，优先看懂思路。',P4:'作为课程背景复习即可。'})[g];
   return '<div class="em-review">'+emBadge(g)+'<span>'+esc(task)+'</span><small>'+esc(context)+'</small>'+pdfLink(p).replace('class="ev-pdf"','class="em-source ev-pdf"').replace('课堂摘要 · 第','相关摘要 · 第')+'</div>';
 }
 const additions=bank.filter(q=>q.added).map(q=>q.id);
 const forScope=(key)=>key==='added'?additions:emGroups[key]?emScope(key):bank.filter(q=>signals.find(s=>s[0]===key)?.[3].test(q.q)||key==='p'+q.n||key===q.s||key==='c'+q.s[1]).map(q=>q.id);
 const title=(key)=>key==='added'?'新增 6 题':emLabels[key]||signals.find(s=>s[0]===key)?.[1]||(key==='p1'?'卷一 · 稳定币与区块链':key==='p2'?'卷二 · 合约、共识与工具':key==='mix'?'随机 10 题':key==='wrong'?'错题本':key==='retry'?'本轮错题与漏题':key[0]==='c'?'第 '+key[1]+' 章 · '+chapters[+key[1]]:sect(key)+' '+table[forScope(key)[0]].t);
 function shuffled(){
  const ids=bank.map(q=>q.id);
  for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
  return ids.slice(0,10)
 }
 function begin(scope,kind=mode,custom=null,fresh=false){
  pause();
  const key=kind+'-'+scope+(scope==='retry'?'-'+(memory.seq+1):'');
  let prev=runs[key];
  if(prev&&!prev.done&&!fresh&&!custom){resume(key);return}
  const list=custom||(scope==='mix'?shuffled():scope==='wrong'?[...memory.wrong]:forScope(scope));
  if(!list.length){hub();return}
  run={key,scope,mode:kind,name:title(scope),list,choice:{},locked:{},flags:{},i:0,elapsed:0,done:false,seq:++memory.seq};
  runs[key]=run;lang=false;task()
 }
 function resume(key){
  pause();run=runs[key];if(!run)return hub();run.seq=++memory.seq;lang=false;
  if(run.done)result();else task()
 }
 function top(s){
  return `<div class="qt-bar"><div>${btn('reader',ico('back')+'返回讲义','link')}
  <i></i><strong>${s}</strong>${screen==='hub'?'<span class="qt-spacer">COMP7810A</span>':btn('hub','做题首页','link qt-spacer')}</div></div>`
 }
 function show(html,keep=false){
  const scroll=$('.qt-body',panel)?.scrollTop||0;
  panel.innerHTML=html;
  if(!panel.open)open(panel);
  const area=$('.qt-body',panel);
  if(keep)area.scrollTop=scroll;else area.scrollTop=0;
  area.focus({preventScroll:true});
  remember();startTimer()
 }
 function jumpEntry(active){
  reviewBack=active;
  $('#openQuiz span').textContent=active?'返回做题':'模拟做题';
 }
 function hub(keep=false){
  backTo=null;pause();run=null;screen='hub';confirming=false;cardOpen=false;
  const sessions=Object.values(runs).sort((a,b)=>b.seq-a.seq);
  const incomplete=sessions.filter(x=>!x.done);
  const lastDone=sessions.filter(x=>x.done);
  const sess=st=>`<div class="qt-session"><div><b>${esc(st.name)}</b><small>${sessionName(st)} · ${st.done?'答对 '+score(st):'已完成 '+finished(st)} / ${st.list.length}　${clock(st.elapsed)}</small></div>${btn('resume',st.done?'查看结果':'继续做题',st.done?'':'primary','data-key="'+st.key+'"')}</div>`;
  const more=(entries,desc)=>entries.length?`<details class="qt-details"><summary>${desc}（${entries.length}）</summary>${entries.map(sess).join('')}</details>`:'';
  const modeBtn=(key,txt,detail)=>`<button data-do="mode" data-key="${key}" aria-pressed="${mode===key}"><strong>${txt}</strong><span>${detail}</span></button>`;
  const pick=(scope,icon,head,detail,size)=>{const st=runs[mode+'-'+scope];const continuing=st&&!st.done;
   return `<button data-do="start" data-key="${scope}" class="qt-pick" ${!size&&!continuing?'disabled':''}>
   <span class="qt-symbol ${scope}">${ico(icon,22)}</span><span><strong>${head}</strong><small>${detail}</small></span>
   <span class="pickEnd">${continuing?'继续 · '+finished(st)+' / '+st.list.length:size+' 题'} <span>→</span></span></button>`};
  const options=[1,2,3,4,5,6,0].map(n=>`<option value="c${n}" ${chapterChoice==='c'+n?'selected':''}>${n}　${chapters[n]}（${forScope('c'+n).length} 题）</option>`).join('');
  show(top('模拟做题')+`<div class="qt-body" tabindex="-1"><div class="qt-home">
   <h1>两份 Moodle 测验</h1>
   <p class="qt-note">119 道原题 · 57 道单选，62 道判断。选「逐题练习」，每题确认后就能看选项辨析、图解和一道变式。</p>${practiceShortcuts()}
   ${incomplete.length?'<div class="qt-resume">'+sess(incomplete[0])+more(incomplete.slice(1),'其他未完成练习')+'</div>':''}
   <h2>选择答题方式</h2><div class="qt-modes">${modeBtn('learn','逐题练习','确认一题，看一题解析')}${modeBtn('exam','模拟测验','先答完整卷，交卷后看解析')}</div>
   <h2>选择题目范围</h2>
   <div class="qt-additions">${pick('added','check','只练新增 6 题','卷一 16、59　卷二 29、58–60',additions.length)}</div>
   ${emFilters()}
   <div class="qt-choose"><div class="qt-select"><label for="qt-ch">按章练习</label><select id="qt-ch">${options}</select></div>${btn('chapter','开始答题 →','primary')}</div>
   <div class="qt-picks">
   ${pick('p1','paper','卷一','稳定币、代币化与区块链基础',forScope('p1').length)}
   ${pick('p2','paper','卷二','智能合约、共识与实验工具',forScope('p2').length)}
   ${pick('mix','mix','随机 10 题','从两卷中随机抽取，题目不重复',10)}
   ${pick('wrong','wrong','错题本',memory.wrong.length?'答对后自动移出，可反复练习':'答错的题会收在这里',memory.wrong.length)}
   </div>
   <details class="qt-details signalbank"><summary>英文题干容易读错？按关键词练</summary>
   <p>按英文题干筛选，同一题可能练到多个词。这里沿用上方选择的答题方式。</p>
   ${signals.map(([id,title,how])=>`<div class="qt-mistakes"><div><b lang="en">${title}</b><small>${how}</small></div>${btn('start','练 '+forScope(id).length+' 题','','data-key="'+id+'"')}</div>`).join('')}</details>
   ${more(lastDone,'最近成绩 · 每种练习保留最近一份')}
   <div class="qt-source"><b>题目与评分</b><p>题目按补全后的 Quiz 1、Quiz 2 整理，保留原卷编号和选项顺序。录音整理稿引用的试卷编号有差异，按题干匹配。每题下面的「换个条件」与 20 项闭卷练习均为自编，不计入原题成绩。卷一第 59 题的截图只显示 A 到 C，按可见选项练习。中文翻译供理解。</p>
   <p>按测验整理稿的建议答案计分，每题 1 分，未答计 0 分。遇到题干歧义会解释其他有依据的读法，实际判分以教师为准。争议题在解析中注明。计时仅供参考，模拟成绩不代表 Moodle 官方成绩。</p>
   <p>${localOK?'答题进度和错题仅存于当前浏览器。换手机、换浏览器或清除网站数据后，进度不会同步。':'浏览器不允许本地存储，关闭本页后进度可能丢失。'}</p></div>
  </div></div>`,keep)
 }
 function card(){
  const ids=run.list,done=run.done;
  const cards=ids.map((id,i)=>{
   const active=i===run.i,checked=done||run.locked[id],picked=run.choice[id]!=null;
   const cls=checked?(picked?(run.choice[id]===table[id].a?'right':'miss'):'blank'):picked?'filled':'';
   const state=({right:'答对',miss:'答错',blank:'未答',filled:'已选'})[cls]||'未答';
   const tip=`第 ${i+1} 题，${spot(table[id])}，${state}${run.flags[id]?'，已标记':''}`;
   return `<button data-do="goto" data-i="${i}" title="${tip}" aria-label="${tip}" class="${cls} ${run.flags[id]?'flagged':''}" ${active?'aria-current="step"':''}>${i+1}</button>`
  }).join('');
  const n=finished(run);
  return `<div class="qt-side ${cardOpen?'spread':''}"><div class="qt-side-title"><b>答题卡</b> <span>${done?'已交卷':(run.mode==='exam'?'已选 ':'已确认 ')+n+' / '+ids.length}</span></div>
   <div class="qt-track"><div style="width:${n/ids.length*100}%"></div></div>
   <div class="qt-grid">${cards}</div>
   <div class="qt-hint">${done||run.mode==='learn'?'<span class="g">答对</span><span class="r">答错</span>':''}${done?'<span>漏答</span>':'<span class="b">已选</span><span>未答</span>'}<span class="y">标记</span></div>
   <div class="qt-footnote">方格按本轮顺序编号，原卷题号见题干上方。</div>
   ${btn(done?'results':'submit',done?'查看成绩':'交卷评分','block')}
   </div>`
 }

 const evidence={topics:revisionTopics,names:figureNames,notes:Object.fromEntries(bank.map(q=>[q.id,q.notes])),paths:Object.fromEntries(bank.map(q=>[q.id,q.path]))};
 const questionNotes=evidence.notes, paths=evidence.paths, themes=evidence.topics;
 const pdfLink=page=>`<a class="ev-pdf" href="materials/focus.html#page-${page}" target="_blank" rel="noopener">课堂摘要 · 第 ${page} 页 ↗</a>`;
 const mapName=key=>evidence.names[key]||'图解';
 const refButtons=(sid,graph,name)=>`<div class="ev-links">${btn('review','知识点 · '+sect(sid)+' '+esc(name),'ev-ref','data-key="'+sid+'"')}${btn('review','图解 · '+esc(mapName(graph))+' ↗','ev-ref fig','data-key="'+graph+'"')}</div>`;
 const rankLabel=i=>emBadge(i<3?'P0':i<15?'P1':'P2');
 const statements={
 '1-51':['成立＊','不成立','成立'],'1-52':['不成立','不成立＊','不成立'],'1-53':['分定义＊','不成立','不成立'],
 '1-54':['不成立','不成立','不成立'],'1-55':['不成立','不成立','不成立'],'1-58':['不成立','不成立','不成立']
 };
 const special={'1-51':'第 I 句只按教学意图成立','1-52':'关键看 require 是否表示必要条件','1-53':'第 I 句的匿名定义会改变答案','2-32':'取决于 smart contract 的范围','2-36':'逻辑循环与单次执行上限要分开','2-40':'课件案例与题干字面有出入','1-26':'选项 C 与 E 重复'};
 function explain(q,picked,reading=false){
  const ok=picked===q.a,source=sources[q.id],flag=special[q.id],id=q.id;
  const [clue,hint,reasons,test,answer]=questionNotes[id], [graph,topic]=paths[id], ref=themes[topic-1];
  const tag=reading?'原题精读':picked==null?'这题未答':ok?'答对了':flag?'与整理稿不同':'再看一下';
  const isTrue=q.o.length===2;
  const rows=reasons.map((why,j)=>{
   const correct=j===q.a,selected=j===picked,alt=(id==='1-53'&&j===0)||(id==='2-40'&&j===1)||(id==='2-32'&&j===0);
   const status=correct?(flag?'计分项':'应选'):alt?'另一读法':'排除';
   const text=isTrue?(j===0?'True · 正确':'False · 错误'):q.zo[j];
   return `<div class="ev-choice ${correct?'ev-good':alt?'ev-alt':selected?'ev-miss':''}">
   <div class="ev-letter">${abc(j)}</div><div><div class="ev-label"><strong>${esc(text)}</strong><span>${selected?'你选的 · ':''}${status}</span></div><div>${esc(why)}</div></div></div>`
  }).join('');
  const bonus={'1-51':['m-privacy','m-trial'],'1-52':['m-dlt','t-tea'],'1-53':['m-keys'],'1-54':['m-privacy','m-eoa'],'1-55':['t-hash'],'1-58':['m-privacy','m-eoa'],'2-46':['m-threshold'],'2-49':['w-byz']}[id];
  const more=bonus?'<div class="ev-others"><span>一并对照</span>'+bonus.map(key=>btn('review',esc(mapName(key))+' ↗','link','data-key="'+key+'"')).join('')+'</div>':'';
  const judgement=statements[id]?`<div class="ev-roman"><b>先判三句</b>${statements[id].map((s,i)=>`<span>${['I','II','III'][i]}　${s}</span>`).join('')}<small>${id==='1-53'?'题干问哪几句不成立。':id==='1-51'||id==='1-52'?'＊ 见下方的口径说明。':'再与选项组合对照。'}</small></div>`:'';
  const supplement=ref?`<div class="ev-related">${btn('topic','延伸练习 · '+esc(ref[0])+' →','link','data-i="'+(topic-1)+'"')}${pdfLink(ref[1])}</div>`:'';
  return `<div class="qt-explain ${ok?'yes':'no'}" aria-label="逐项解析">
   <div class="ev-verdict" role="status"><b class="${ok||reading?'win':flag?'care':''}">${tag}</b><strong>${flag?'整理稿计分':'建议答案'}　${abc(q.a)} · ${esc(q.zo[q.a])}</strong></div>
   <div class="ev-clue"><b>看题眼</b><mark lang="en">${esc(clue)}</mark> ${esc(hint)}</div>
   ${judgement}<div class="ev-core"><strong>怎么判断</strong>　${esc(q.why)}</div>
   ${q.caution?`<div class="ev-caution"><b>${flag?'注意口径 · '+esc(flag):'容易混淆'}</b>　${esc(q.caution)}${id==='1-53'||id==='1-52'?' '+pdfLink(26):''}</div>`:''}
   ${refButtons(q.s,graph,q.t)}${more}
   <div class="ev-head">${isTrue?'为什么这样判断':'逐项排查'}<small>${isTrue?'对照两种读法':q.o.length+' 个选项'}</small></div>
   <div class="ev-choices">${rows}</div>
   <div class="ev-change"><b>换个条件</b>　${esc(test)}
    <details><summary>看变式答案</summary><div>${esc(answer)}</div></details></div>
   ${supplement}
   ${source?`<p><a class="ev-pdf" href="${source[1]}" target="_blank" rel="noopener">${source[0]} ↗</a></p>`:''}
   </div>`
 }
 const practiceShortcuts=()=>`<div class="ev-home">
  <button data-do="desk" type="button"><span>课堂重点 · 20 项闭卷练习</span><small>从拜占庭填表、读代码、讲实验开始</small></button>
  <button data-do="lookup" type="button"><span>按原题号查解析</span><small>两卷共 119 题 · 逐项辨析与变式</small></button><a href="calc.html" class="ev-calc"><span>计算题专项 · 26 类</span><small>学公式、看图解，换数字一步步算</small></a></div>`;
 let readId='1-1',deskIndex=0,backTo=null,backPos=0;
 function openReview(id){
  if(!table[id])return;
  pause();run=null;screen='lookup';readId=id;confirming=false;
  const q=table[id],i=bank.indexOf(q);
  const select=bank.filter(row=>row.n===q.n).map(row=>`<option value="${row.id}" ${id===row.id?'selected':''}>第 ${row.i} 题 · ${emQuestions[row.id][0]} ${esc(row.t)}</option>`).join('');
  show(top('查题解析')+`<div class="qt-body" tabindex="-1"><div class="qt-home ev-read">
   <div class="ev-lnav"><div>${[1,2].map(n=>btn('read',label(n),'','data-key="'+n+'-1" aria-pressed="'+(n===q.n)+'"')).join('')}</div>
   <select aria-label="按原卷题号查找" id="ev-select">${select}</select></div>
   <div class="ev-light">卷一第 1–59 题，卷二第 1–60 题。查阅解析不计分，也不影响错题本。</div>
   <div class="ev-sheet"><div class="ev-light">${spot(q)}　·　${q.o.length===2?'判断':'单选'}</div>
   ${emQuestion(q,true)}<h2 class="qt-q" lang="en">${rich(q.q)}</h2>
   <div class="qt-translation">${rich(q.zh)}</div>
   <ol class="ev-eng" type="A">${q.o.map((o,j)=>`<li lang="en">${esc(o)}<span lang="zh-CN">${esc(q.zo[j])}</span></li>`).join('')}</ol>
   ${explain(q,null,true)}
   <div class="qt-row ev-space">${btn('read','← 上一题','',i?'data-key="'+bank[i-1].id+'"':'disabled')}${btn('read','下一题 →','primary',i<bank.length-1?'data-key="'+bank[i+1].id+'"':'disabled')}</div></div>
   </div></div>`);
 }
 function desk(){
  pause();run=null;screen='desk';confirming=false;backTo=null;
  const count=themes.filter((_,i)=>memory.self?.[i]).length;
  const group=(a,b,name)=>`<h2>${name}</h2><div class="ev-dlist">${themes.slice(a,b).map(([title,,s,,,q],j)=>{
    const k=j+a,done=memory.self?.[k];
    return `<button type="button" data-do="topic" data-i="${k}" class="${done?'ev-pass':''}"><span>${String(k+1).padStart(2,'0')}</span><b>${esc(title)}</b><i>${done?'✓':'→'}</i></button>`
  }).join('')}</div>`;
  show(top('课堂重点')+`<div class="qt-body" tabindex="-1"><div class="qt-home">
  <h1>20 项闭卷练习</h1>
  <p class="qt-note">先自己写，再对答案，最后用一句英语讲清原因。练习按课堂整理稿第 21–22 页编排，题目为自编变式，独立记录掌握情况。</p>
  <div class="ev-progress"><span>能独立复述　${count} / 20</span>${pdfLink(21)}</div>
  ${group(0,3,'P0　必须掌握 · 三项明确考查的能力')}
  ${group(3,15,'P1　重点练习 · 有考试提示')}
  ${group(15,20,'P2　会解释 · 课堂强调')}
  <div class="qt-source"><b>怎样理解这些标记</b><p>P0 是课堂明确强调的能力，几项能力可能出现在同一道题里。P1 要重点练习，P2 要能讲出原因。优先级仅供复习参考，未取得官方试题和评分细则。</p>
  <p>先练读程序和解释操作，不用照写整段程序，也不用写正式不可能性证明。仍要能解释短片段、手算步骤和六人反例。助记词先练 Q1、Q2，理解 Q5，Q3、Q4 的深入派生留到最后。${pdfLink(24)}</p>
  <p>整理稿引用的是另一套编号，个别题号与这里不一致。本页按题干和概念对应。页码对应录音整理稿，点击可查阅本站的课堂重点摘要。未独立核验原始录音。</p></div>
  </div></div>`)
 }
 function openTopic(k){
  const item=themes[k];if(!item)return;
  if(screen==='task'||screen==='lookup'){
   backTo={screen,y:$('.qt-body',panel).scrollTop,id:readId,expanded:!!$('.ev-change details[open]',panel)};
  }
  pause();deskIndex=k;screen='topic';confirming=false;
  const [name,page,sid,graph,tips,question,steps,en]=item;
  const done=!!memory.self?.[k];
  const blurb=k===0?'10 月 8 日开场和反例讲解均提到这一题型。数字和故障者编号可以变化。':k===1?'10 月 5 日明确强调理解概念和语句。要能逐行解释。':k===2?'10 月 8 日强调如何完成实验。以下用假设表达，不替你声称做过某次部署。':k===5?'六人反例与七人设计用于练习，三轮设计见 10 月 6 日的 AI 纪要。':k===14?'这一处录音用语不完整，只按课堂假设练习换算。':k===18?'这项来自实验的计算和反例，未见单独保证考 NAV 的原话。':'';
  const side=backTo?btn('backQ','← 回到刚才那题','link'):'';
  const label=by(sid).dataset.title.split(' ').slice(1).join(' ');
  show(top('闭卷练习')+`<div class="qt-body" tabindex="-1"><div class="qt-home ev-essay">
   <div class="qt-row ev-space">${side}${btn('desk','全部 20 项','link')}<span class="ev-light">第 ${k+1} / 20 项</span></div>
   <div class="ev-sheet"><div class="ev-progress"><span>${rankLabel(k)}</span>${pdfLink(page)}</div>
    <h1>${esc(name)}</h1><p class="qt-note">${esc(tips)}</p>
    <div class="ev-question">${esc(question)}</div>
    <details class="ev-sol"><summary>我想好了，展开分步答案</summary>
    <ol>${steps.split('/').map(row=>`<li>${esc(row)}</li>`).join('')}</ol>
    <div class="ev-say"><b>试着用英文说</b><div lang="en">${esc(en)}</div></div>
    ${blurb?`<p class="ev-light">${esc(blurb)}</p>`:''}
    ${btn('understand',done?'✓ 已能独立复述':'我能独立复述了','ev-tick','aria-pressed="'+done+'"')}
    </details>
    ${refButtons(sid,graph,label)}
    <div class="qt-controls">${btn('topic','上一项','',k?'data-i="'+(k-1)+'"':'disabled')}<span class="qt-spacer"></span>${k<19?btn('topic','下一项 →','primary','data-i="'+(k+1)+'"'):btn('desk','查看进度','primary')}</div>
    </div></div></div>`);
 }
 function previousQ(){
  const old=backTo;backTo=null;
  if(!old)return desk();
  if(old.screen==='task'&&run)task();else openReview(old.id);
  if(old.expanded&&$('.ev-change details',panel))$('.ev-change details',panel).open=true;
  $('.qt-body',panel).scrollTop=old.y;
 }

 function task(keep=false){
  screen='task';confirming=false;if(!keep)cardOpen=false;
  const {i,list,choice,flags,locked,done}=run;
  const id=list[i],q=table[id],picked=choice[id],checked=done||locked[id],coach=run.mode==='learn',last=i===list.length-1;
  const options=q.o.map((o,x)=>{
   const is=picked===x,correct=checked&&x===q.a,miss=checked&&is&&!correct;
   return `<button data-do="pick" data-i="${x}" class="qt-option ${correct?'correct':miss?'mistake':is?'selected':''}" aria-pressed="${is}" ${checked?'disabled':''}>
   <span class="qt-letter">${abc(x)}</span><span class="qt-opttext"><span lang="en">${esc(o)}</span>${lang?`<span class="optzh">${esc(q.zo[x])}</span>`:''}</span>
   <span class="qt-tail">${correct?(is?'选对':'答案'):miss?'你选':is?ico('check',18):''}</span></button>`
  }).join('');
  const prev=btn('prev','上一题','',!i?'disabled':'');
  const next=last?btn(done?'results':'submit',done?'查看成绩':'交卷评分','primary'):btn('next','下一题 →','primary');
  const canCheck=coach&&!checked;
  const nav=`<div class="qt-controls">${prev}<div class="qt-spacer"></div>
   ${canCheck?(last?btn('submit','交卷','link'):btn('next','跳过','link'))+btn('check','确认答案','primary',picked==null?'disabled':''):next}</div>`;
  const panelHead=`<div class="qt-ribbon"><div><b>${esc(run.name)}</b><span>${done?'查看解析':sessionName(run)}</span></div><div class="qt-clock">${ico('clock',16)}<span data-time>${clock(now())}</span></div></div>`;
  const tag=`<span class="qt-which">${i+1} <small>/ ${list.length}</small></span> <span>${spot(q)}</span> <span>${q.o.length===2?'判断':'单选'}</span>`;
  show(top(done?'试卷解析':sessionName(run))+`<div class="qt-body" tabindex="-1"><div class="qt-shell">
   ${panelHead}
   <div class="qt-mobile-nav">${btn('card',ico('card')+(cardOpen?'收起答题卡':'答题卡 '+finished(run)+' / '+list.length),'link')}${btn(done?'results':'submit',done?'查看成绩':'交卷评分','link')}</div>
   <div class="qt-layout">${card()}
   <div class="qt-task">
    <div class="qt-info">${tag}<span class="qt-spacer"></span>${btn('flag',ico('mark',15)+(flags[id]?'已标记':'标记'),'link flag','aria-pressed="'+!!flags[id]+'"')}</div>
    ${coach||checked?emQuestion(q,!!checked):''}
    <h2 class="qt-q" lang="en">${rich(q.q)}</h2>
    <div class="qt-translation">${btn('lang',(lang?'收起中文':'显示中文')+ico('down',14),'link','aria-pressed="'+lang+'"')}${lang?`<div>${rich(q.zh)}</div>`:''}</div>
    <div class="qt-options" role="group" aria-label="选项">${options}</div>
    ${checked?explain(q,picked):''}${nav}
    <div class="qt-guidance">${done?'解析依据整理稿的建议答案。':coach?'选好后点「确认答案」看解析，确认后本题锁定。':'交卷前可以修改选项。交卷后统一显示答案与解析。'}</div>
   </div>
   </div>
  </div></div>`,keep)
 }
 function selectOption(n){
  const q=table[run.list[run.i]];
  if(run.done||run.locked[q.id]||n<0||n>=q.o.length)return;
  run.choice[q.id]=n;task(true);
  $('.qt-option.selected',panel)?.focus({preventScroll:true})
 }
 function credit(id){
  const wrong=new Set(memory.wrong);
  if(run.choice[id]===table[id].a)wrong.delete(id);
  else if(run.choice[id]!=null)wrong.add(id);
  memory.wrong=Array.from(wrong);
 }
 function check(){
  const id=run.list[run.i];
  if(run.done||run.locked[id]||run.choice[id]==null||run.mode!=='learn')return;
  run.locked[id]=true;credit(id);task(true);
  const target=$('.qt-explain',panel);
  if(target.getBoundingClientRect().bottom>innerHeight-36)target.scrollIntoView({block:'start',behavior:'instant'});
 }
 function ask(){
  const empty=remain(run),flagged=run.list.filter(id=>run.flags[id]),unchecked=run.list.filter(id=>run.choice[id]!=null&&!run.locked[id]);
  const back=(ids,text)=>ids.length?btn('goto',text+'（'+ids.length+'）','','data-i="'+run.list.indexOf(ids[0])+'"'):'';
  confirming=true;screen='submit';
  show(top('交卷前检查')+`<div class="qt-body" tabindex="-1"><div class="qt-home smallPage">
  <h1>确认交卷吗？</h1><p class="qt-note">${esc(run.name)} · 共 ${run.list.length} 题</p>
  <div class="qt-verify"><b>已选 ${run.list.length-empty.length} 题　未答 ${empty.length} 题　标记 ${flagged.length} 题</b>
  <p>交卷后不能改答案。${empty.length?'未作答的题按 0 分计算，可以在成绩页重练。':'所有题目均已选择。'}${run.mode==='learn'&&unchecked.length?'已选未确认的题按当前选项评分。':''}</p>
  <div class="qt-row">${back(empty,'去第一道未答题')}${back(flagged,'检查标记题')}</div></div>
  <div class="qt-row">${btn('cancel','继续答题')}${btn('end','确认交卷','primary')}</div></div></div>`)
 }
 function finish(){
  if(!confirming||run.done)return;
  pause();for(const id of run.list)if(!run.locked[id])credit(id);
  run.done=true;run.seq=++memory.seq;if(run.scope==='retry'){for(const s of Object.values(runs))if(s.scope==='retry'&&s.done&&s.key!==run.key)delete runs[s.key]}result()
 }
 const misses=st=>st.list.filter(id=>st.choice[id]!==table[id].a);
 function result(){
  pause();screen='result';confirming=false;
  const cnt=score(run),all=run.list.length,empty=remain(run).length,miss=misses(run),percent=Math.round(100*cnt/all);
  const topics={};
  for(const [i,id] of run.list.entries()){
   const q=table[id],o=topics[q.s]??={name:q.t,err:[],amt:0};
   o.amt++;if(miss.includes(id))o.err.push(i);
  }
  const ordered=Object.entries(topics).filter(([k,t])=>t.err.length).sort((a,b)=>b[1].err.length-a[1].err.length);
  const lines=ordered.map(([k,t])=>`<div class="qt-mistakes"><div><b>${sect(k)}　${esc(t.name)}</b><small>本轮 ${t.amt} 题，答错或漏答 ${t.err.length} 题</small></div><div class="qt-row">
   ${btn('goto','看解析','link','data-i="'+t.err[0]+'"')}${btn('review','回看讲义','link','data-key="'+k+'"')}</div></div>`).join('');
  const flagged=run.list.findIndex(id=>run.flags[id]);
  show(top('本轮成绩')+`<div class="qt-body" tabindex="-1"><div class="qt-home">
   <h1>${esc(run.name)}</h1><p class="qt-note">${sessionName(run)} · 按整理稿建议答案计分</p>
   <div class="qt-score"><strong>${cnt} <small>/ ${all}</small></strong><div><b>正确率 ${percent}%</b><span>答错 ${miss.length-empty}　漏答 ${empty}　用时 ${clock(run.elapsed)}</span></div></div>
   <div class="qt-row">${miss.length?btn('retry','重练错题和漏题 · '+miss.length,'primary'):''}${btn('goto','逐题解析',miss.length?'':'primary','data-i="0"')}${flagged>=0?btn('goto','查看标记','','data-i="'+flagged+'"'):''}${btn('again','再做一遍')}</div>
   <h2>${miss.length?'接下来先复习这些考点':'这轮全部答对了'}</h2>
   ${miss.length?lines:'<p class="qt-note">试着用自己的话解释每个答案，或换一卷继续练习。</p>'}
   <div class="qt-row qt-bottom">${btn('hub','回到做题首页')}${btn('reader','返回讲义','link')}</div>
  </div></div>`)
 }
 function enter(key='hub',push=true){
  if(panel.open)return;
  const direct=location.hash==='#practice';
  if(!direct){from=location.hash||'#home';readerY=window.scrollY}
  if(push&&!direct){try{history.pushState(null,'','#practice')}catch{}}
  if(key==='hub'&&reviewBack&&panel.children.length){
   jumpEntry(false);open(panel);const area=$('.qt-body',panel);area.scrollTop=backPos;area.focus({preventScroll:true});remember();startTimer();return
  }
  jumpEntry(false);
  if(key.startsWith('item-')){backTo=null;run=null;screen='desk';openTopic(+key.slice(5)-1);return}
  if(key.startsWith('read-')){backTo=null;openReview(key.slice(5));return}
  if(key==='desk'){desk();return}
  if(key==='lookup'){openReview(readId);return}
  if(key!=='hub'){begin(key,'learn');return}
  if(direct&&!push){
   try{
    const view=JSON.parse(sessionStorage.getItem('hku7810a-training-view')||'null');
    if(view?.from){from=view.from;readerY=view.readerY||0}else{from='#home';readerY=0}
    if(view?.screen==='lookup'&&table[view.readId]){openReview(view.readId);return}
    if(view?.screen==='desk'){desk();return}
    if(view?.screen==='topic'){run=null;backTo=null;openTopic(view.deskIndex);return}
    if(view?.key&&runs[view.key]){
     run=runs[view.key];lang=!!view.lang;
     if(run.done&&view.screen==='result')result();else task();return
    }
   }catch{}
  }
  hub()
 }
 function dismiss(restore=true,review=''){
  if(!panel.open)return;
  backPos=$('.qt-body',panel)?.scrollTop||0;pause();remember();panel.close();jumpEntry(!!review);
  if(restore&&location.hash==='#practice')try{history.replaceState(null,'',review?'#'+review:from||'#home')}catch{}
  if(review)jump(by(review),false);else if(restore)scrollTo({top:readerY,behavior:'instant'});
 }
 panel.addEventListener('cancel',ev=>{ev.preventDefault();if(confirming)task();else dismiss()});
 panel.addEventListener('change',ev=>{if(ev.target.id==='qt-ch')chapterChoice=ev.target.value;else if(ev.target.id==='ev-select')openReview(ev.target.value)});
 panel.addEventListener('click',ev=>{
  const el=ev.target.closest('button[data-do]');if(!el||el.disabled)return;
  const {do:action,key,i}=el.dataset,id=run?.list[run.i];
  switch(action){
   case 'reader':dismiss();break;
   case 'lookup':openReview(readId);break;
   case 'read':openReview(key);break;
   case 'desk':desk();break;
   case 'topic':openTopic(+i);break;
   case 'backQ':previousQ();break;
   case 'understand':{
    memory.self=memory.self||{};const yes=memory.self[deskIndex]=!memory.self[deskIndex];
    el.setAttribute('aria-pressed',yes);el.textContent=yes?'✓ 已能独立复述':'我能独立复述了';remember();break
   }
   case 'hub':hub();break;
   case 'mode':mode=key;hub(true);break;
   case 'resume':resume(key);break;
   case 'start':begin(key);break;
   case 'chapter':begin(by('qt-ch').value);break;
   case 'card':cardOpen=!cardOpen;task(true);break;
   case 'lang':lang=!lang;task(true);break;
   case 'flag':run.flags[id]=!run.flags[id];task(true);break;
   case 'pick':selectOption(+i);break;
   case 'check':check();break;
   case 'next':if(run.i<run.list.length-1){run.i++;task()}break;
   case 'prev':if(run.i){run.i--;task()}break;
   case 'goto':run.i=+i;task();break;
   case 'submit':ask();break;
   case 'cancel':task();break;
   case 'end':finish();break;
   case 'review':dismiss(true,key);break;
   case 'results':result();break;
   case 'retry':begin('retry','learn',misses(run),true);break;
   case 'again':begin(run.scope,run.mode,run.list.slice(),true);break;
  }
 });
 $$('[data-bank]').forEach(b=>b.onclick=()=>enter(b.dataset.bank));
 $$('[data-em-q]').forEach(b=>b.onclick=()=>enter('read-'+b.dataset.emQ));
 return {enter,dismiss,showing:()=>panel.open}
})();



// 本地小实验，仅改变图中的示例数字
(()=>{
const d=(id)=>document.getElementById(id), all=(r,q)=>Array.from(r.querySelectorAll(q))
const num=x=>x.toLocaleString('en-US',{maximumFractionDigits:6})
const btn=(a,x,cls='',props='')=>`<button type="button" class="wbtn ${cls}" data-pick="${a}" ${props}>${x}</button>`
const drawings={
 alice:'<path d="M8 48v-4c0-10 7-16 20-16s20 6 20 16v4" fill="#6994ff"/><path d="M15 26V17a13 13 0 0 1 26 0v9" fill="#394c88"/><rect x="18" y="9" width="20" height="23" rx="10" fill="#ffe0bd"/><path d="M16 17Q22 15 27 9q4 6 12 7L36 9Q27-1 18 10Z" fill="#394c88"/><path d="M22 35l6 5 6-5M25 23q3 3 6 0" fill="none"/>',
 bob:'<path d="M8 48v-5q0-14 20-14t20 14v5" fill="#55c8b0"/><rect x="17" y="7" width="22" height="25" rx="10" fill="#ffdeba"/><path d="M16 15l-1-6q4-7 11-4 15-5 14 10l-6-4q-7 6-18 4" fill="#64518c"/><path d="M23 34l5 7 5-7M25 24q3 3 6 0" fill="none"/>',
 vault:'<rect x="7" y="6" width="42" height="42" rx="7" fill="#729bfa"/><rect x="12" y="11" width="32" height="31" rx="4" fill="#ebf3ff"/><path d="M13 18h-3m3 15h-3M14 48v3m28-3v3M30 19v14m-7-7h14"/><circle cx="30" cy="26" r="8" fill="none"/><circle cx="30" cy="26" r="3" fill="#ffcc60"/>',
 ticket:'<g transform="rotate(-10 28 27)"><path d="M5 12h46v10a6 6 0 0 0 0 12v9H5v-9a6 6 0 0 0 0-12Z" fill="#ffdb80"/><path d="M37 12v31" stroke-dasharray="3 4"/><path d="M15 22h15m-15 6h12m-12 6h8"/></g>',
 envelope:'<rect x="6" y="13" width="44" height="32" rx="4" fill="#dce9ff"/><path d="M8 43l16-15m24 15L32 28"/><path d="M7 15l21 17 21-17" fill="#81a5ff"/><circle cx="28" cy="31" r="6" fill="#ffd671"/>',
 stamp:'<path d="M20 32l3-10c0-4-5-4-5-10 0-12 20-12 20 0 0 6-5 6-5 10l3 10Z" fill="#8eaaff"/><rect x="9" y="31" width="38" height="10" rx="4" fill="#576da5"/><path d="M13 42h30v4H13Z" fill="#ffd66a"/><path d="M16 51h24" stroke="#e38334"/>',
 verify:'<path d="M8 7h31v40H8Z" fill="#fff"/><path d="M14 15h19m-19 6h12m-12 6h8"/><circle cx="35" cy="34" r="15" fill="#5edbbb"/><path d="m27 34 5 5 11-11" fill="none"/>',
 queue:'<rect x="8" y="5" width="31" height="40" rx="4" fill="#a89af5"/><rect x="15" y="11" width="31" height="40" rx="4" fill="#eae6ff"/><path d="M22 31h17m-17 7h13m-13 7h8"/><path d="M22 19h8v6h-8Z" fill="#ffca74"/>',
 coin:'<ellipse cx="23" cy="39" rx="18" ry="6" fill="#f5b54a"/><path d="M5 23v14c0 9 36 9 36 0V23" fill="#ffcb62"/><ellipse cx="23" cy="24" rx="18" ry="7" fill="#ffebac"/><path d="M5 31c0 9 36 9 36 0" fill="none"/><circle cx="37" cy="18" r="13" fill="#ffda79"/><path d="M41 13h-6a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6h-6m4-15v17" fill="none"/>',
 nav:'<rect x="7" y="8" width="42" height="39" rx="6" fill="#e6f1ff"/><path d="M15 16v23h26" fill="none"/><path d="m19 31 7-8 6 4 10-11m-6 0h6v6" fill="none" stroke="#167d68" stroke-width="3"/>'
}
const icon=(key)=>`<svg viewBox="0 0 56 56" width="49" height="49" stroke="#294a7b" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true">${drawings[key]}</svg>`
const node=(key,name,v)=>`<div class="wnode">${icon(key)}<b>${name}</b><span>${v}</span></div>`
function edge(t){return `<div class="wedge"><b>${t}</b><svg width="100%" height="14" aria-hidden="true"><path d="M0 7h2000" stroke="currentColor" stroke-width="1.6"/></svg></div>`}
function flow(a,e,b){return `<div class="wflow">${node(...a)}${edge(e)}${node(...b)}</div>`}
function click(root,cb){root.addEventListener('click',ev=>{const b=ev.target.closest('[data-pick]');if(b&&!b.disabled)cb(b.dataset.pick,b)})}
function menu(names,cur,kind='wmenu'){return `<div class="${kind}">${names.map((n,i)=>btn(i,n,'',`aria-pressed="${i===cur}"`)).join('')}</div>`}
function steps(names,cur){return menu(names.map((n,i)=>`<em>${i+1}</em>${n}`),cur,'wsteps')}
function foot(i,n){
 return `<div class="wfoot">${btn('prev','上一步','',!i?'disabled':'')}<span>${i+1} / ${n}</span>${btn(i===n-1?'reset':'next',i===n-1?'从头再看':'下一步 →','wb-blue')}</div>`
}
function advance(v,i,n){return v==='prev'?Math.max(0,i-1):v==='next'?Math.min(n-1,i+1):v==='reset'?0:Number(v)}
function stable(root,render){
 const focused=document.activeElement;
 const local=focused?.closest('[data-pick]'),key=local?.dataset.pick;
 const y=local?.getBoundingClientRect().top;
 const nav=local?.closest('.wfoot')!==null&&local?.closest('.wfoot');
 const back=local?.closest('.wsteps');
 render();
 let target=all(root,'button[data-pick]').find(e=>e.dataset.pick===key&&!e.disabled);
 if(!target&&nav)target=root.querySelector('.wfoot .wb-blue');
 if(target){
  target.focus({preventScroll:true});
  if(nav||back){
   const rect=target.getBoundingClientRect();
   const rail=root.querySelector('.wsteps');
   if(nav&&rail&&rail.getBoundingClientRect().top<50&&rect.bottom-rail.getBoundingClientRect().top>innerHeight-56)rail.scrollIntoView({block:'start',behavior:'instant'});
   else if(nav&&rect.top!==y&&root.getBoundingClientRect().top<90)window.scrollBy(0,rect.top-y)
  }
 }
}
// 盲签名
const rsa=d('w-rsa'), rsabox=rsa.querySelector('.wstage');
let ri=0;
const beads=`<div class="wbeads" aria-label="33 个蓝点组成一整组，剩 7 个黄点"><div>${'<i></i>'.repeat(33)}</div><b>＋</b><div>${'<i></i>'.repeat(7)}</div></div>`
const rScenes=[
 [ ['ticket','学生的原券','券号 m = 5'],'乘 2³，再除以 33 取余',['envelope','老师拿到的信封','盲化值 7'],
 '学生先把 5 藏起来','选一个只有自己知道的数 r = 2。老师的公开指数 e = 3，意思是把 2 连乘三次。','2³ = 2 × 2 × 2 = 8<br>5 × 8 = 40 = 33 × 1 ＋ <mark>7</mark>',beads+'蓝色的 33 个正好装满一组，黄色的 7 个剩下。<b>40 mod 33 = 7</b>。学生把 7 交给老师，原券 5 和随机数 2 都留在自己手里。'],
 [['envelope','老师收到','盲化值 7'],'用老师的私钥盖章',['stamp','交还给学生','盲签结果 28'],
 '老师为什么算出 28？','私钥指数 d = 7，所以要算 7 的七次方。每次乘完都能先扔掉整组 33，只留下余数。下面把 7 次拆成 4 + 2 + 1 次。','7² = 49 = 33 ＋ <mark>16</mark><br>7⁴ ≡ 16² = 256 = 7 × 33 ＋ <mark>25</mark><br>7⁷ ≡ 25 × 16 × 7 = 2,800 = 84 × 33 ＋ <mark>28</mark>','这里的 ≡ 表示“除以 33 的余数相同”。如果直接算，7⁷ = 823,543 = 24,955 × 33 + 28，结果一样。'],
 [['stamp','盖了章的信封','盲签结果 28'],'学生去掉随机遮挡',['ticket','带签名的原券','签名 s = 14'],
 '为什么要乘 17？','去盲要抵消开头的 2。找一个整数，乘 2 再除以 33 后余 1。先试 33 + 1 = 34，正好能被 2 整除。','34 ÷ 2 = 17，所以 2 × 17 mod 33 = <mark>1</mark><br>28 × 17 = 476 = 14 × 33 ＋ <mark>14</mark>','17 就是 2 在模 33 下的逆元，写作 2⁻¹。验算一下，签名 14 再乘回 2 就得到盲签的 28。<b>14 是签名，5 才是券号。</b>'],
 [['ticket','学生出示','券号 5 与签名 14'],'验票人用公钥核对',['verify','验票通过','算回券号 5'],
 '怎样知道这个章有效？','任何拿到公钥的人都可以用 e = 3 来验签。算 14 的三次方，再看余数是否等于券上的数字。','14³ = 14 × 14 × 14 = 2,744<br>2,744 = 83 × 33 ＋ <mark>5</mark>','余数与出示的券号 5 一致，验签通过。如果有人把券号改成 6 却仍交出 14，验票人算出 5，就会拒绝。签发时老师只接触了 7，验票时才需要看原文。']
];
function renderRSA(){
 const [a,e,b,title,how,eq,last]=rScenes[ri];
 rsabox.innerHTML=steps(['盲化','盲签','去盲','验签'],ri)+flow(a,e,b)+`<div class="wwork" aria-live="polite"><strong>${title}</strong><p>${how}</p><div class="weq">${eq}</div><div class="wlast">${last}</div></div>`+foot(ri,4)
}
click(rsabox,v=>{ri=advance(v,ri,4);stable(rsabox,renderRSA)});renderRSA();
// 纸笔练习
all(document,'.wtry').forEach(form=>{
 const out=form.querySelector('output'),answer=form.dataset.answer;
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const field=form.querySelector('input'),v=field.value.trim();
  const yes=/^\d+$/.test(v)&&Number(v)===Number(answer);
  out.className=yes?'ok':'oops';
  out.textContent=yes?'答对了。'+form.dataset.math:!v?'先填一个余数。':'再试一下。'+form.dataset.hint;
 });
 form.querySelector('[type=button]').onclick=()=>{out.className='';out.textContent=form.dataset.math};
 form.querySelector('input').oninput=()=>{out.textContent=''};
});
// 拜占庭将军
const byz=d('w-byz'), honest=[1,2,4], values=[1,2,3,4], bgraph=byz.querySelector('.bgraph'), board=byz.querySelector('.bboard'), opts=byz.querySelector('.bopts');
let vals=[2,4,2],viewer=1,col=3;
const vec=(who)=>who===3?[4,1,3,1]:[1,2,vals[honest.indexOf(who)],4];
const choices=(name,sel,add=false)=>`<select aria-label="${name}">${(add?['?',1,2,3,4,'nil']:values).map(v=>`<option ${sel===v?'selected':''}>${v}</option>`).join('')}</select>`;
function broadcast(){
 const draw=honest.map((who,i)=>{
  const x=60+155*i;
  return `<path d="M215 53 Q215 77 ${x} 126" fill="none" stroke="#527de3" stroke-width="2.1" marker-end="url(#bArr)"/><rect x="${x-43}" y="134" width="86" height="36" rx="10" fill="#e5f5f1" stroke="#86ccbb"/><text x="${x}" y="157" fill="#146959">${who} 号</text>`
 }).join('');
 const chips=vals.map((x,i)=>`<g><rect x="${[102,188,274][i]}" y="77" width="54" height="29" rx="8" fill="#fff" stroke="#9dbaf6"/><text x="${[129,215,301][i]}" y="97" fill="#2455bf">报 ${x}</text></g>`).join('');
 bgraph.innerHTML=`<svg viewBox="0 0 430 180" role="img" aria-label="3 号对 1、2、4 号分别报 ${vals.join('、')}"><defs><marker id="bArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 0 10Z" fill="#527de3"/></marker></defs><g text-anchor="middle" font-size="16" font-weight="600"><rect x="142" y="9" width="146" height="43" rx="12" fill="#fff1d9" stroke="#e7b461"/><text x="215" y="36" fill="#905406">3 号 · 故障者</text>${draw+chips}</g></svg>`
}
function options(){
 opts.innerHTML=`<div class="bchoose">${['x 给 1 号','y 给 2 号','z 给 4 号'].map((t,i)=>`<label>${t} ${choices(t,vals[i])}</label>`).join('')}</div><div class="bset">${btn('a','例 1 · 两票相同')}${btn('b','例 2 · 三票不同')}</div>`;
}
const byMajority=(v)=>v.find(t=>v.filter(k=>t===k).length>=2)??'nil';
function judge(){
 const sources=values.filter(x=>x!==col), votes=sources.map(who=>vec(who)[col-1]);
 const result=viewer===col?viewer:byMajority(votes);
 const head=values.map(c=>`<th class="${c===col?'shine':''}" scope="col"><button data-pick="c${c}" aria-pressed="${c===col}">第 ${c} 列</button></th>`).join('');
 const rows=[viewer,...values.filter(v=>v!==viewer)].map(w=>{
  const used=viewer===col?w===viewer:w!==col;
  const cells=vec(w).map((v,j)=>`<td class="${j+1===col?used?'v-count':'v-skip':''}">${v}</td>`).join('');
  return `<tr><th scope="row">${w===viewer?'我记下的':w+' 号转述'}</th>${cells}</tr>`
 }).join('');
 const notes=viewer===col?`这是你自己的格，直接保留 ${viewer}。不用对自己的值投票。`:`第 ${col} 列只回答“${col} 号报了多少”。划掉 ${col} 号在第 1 轮转述自己的那一格。<b>${[viewer,...values.filter(v=>v!==viewer&&v!==col)].map(w=>vec(w)[col-1]).join('、')} → ${result}</b>。${result==='nil'?'三种数各一票，无多数，填 nil。':'有至少两票相同，填 '+result+'。'}`;
 board.innerHTML=`<div class="bperson">我站在 ${honest.map(w=>btn('p'+w,w+' 号','',`aria-pressed="${w===viewer}"`)).join('')} 的位置</div><table aria-label="转述矩阵"><thead><tr><th scope="col">消息来自</th>${head}</tr></thead><tbody>${rows}</tbody></table>
 <div class="wsmall">点列名换列。蓝色计票，划线不计。3 号在本例假装转述了 (4, 1, 3, 1)，看它能否改变结论。</div><p class="bcalc" aria-live="polite">${notes}</p>
 <div class="bvector">${viewer} 号的最终名单　(1, 2, <b>${byMajority(vals)}</b>, 4)</div>`
}
function blanks(){
 const tbody=byz.querySelector('.bfill tbody');
 tbody.innerHTML=honest.map((w,i)=>`<tr><th scope="row">${w} 号</th><td>1</td><td>2</td><td>${choices(w+' 号收到的第 3 格','?',true)}</td><td>4</td></tr>`).join('');
 byz.querySelector('.bres').textContent='';
}
function refreshB(){broadcast();blanks();judge()}
opts.onchange=()=>{vals=all(opts,'select').map(s=>Number(s.value));refreshB()};
byz.querySelector('.bfill').onchange=e=>{e.target.className='';byz.querySelector('.bres').textContent=''};
click(byz,(v,b)=>{
 if(v==='a'||v==='b'){vals=v==='a'?[2,4,2]:[1,2,4];viewer=1;col=3;options();refreshB();return}
 if(v==='test'||v==='show'||v==='again'){
  if(v==='again')return blanks();
  const issues=[];
  all(byz,'.bfill select').forEach((s,i)=>{
   if(v==='show')s.value=String(vals[i]);
   const good=Number(s.value)===vals[i];s.className=good?'isok':'isbad';
   if(!good)issues.push(honest[i]+' 号')
  });
  const feedback=byz.querySelector('.bres');
  feedback.textContent=issues.length?'再看图里指向 '+issues.join('、')+' 的箭头。这一轮只抄自己收到的数，不投票。':'三行依次收到 '+vals.join('、')+'。第 0 轮只记录消息。接下来才比较每个人的说法。';
  feedback.className='bres '+(issues.length?'oops':'ok');return;
 }
 if(v[0]==='c')col=+v[1];if(v[0]==='p')viewer=+v[1];
 judge()
});
options();refreshB();



// 继续练习在同一张表里独立做最终投票
const challenge=byz.querySelector('.bchallenge');
let alt=0;
const puzzles=[[4,4,1],[3,1,4]];
function deal(){
 const [x,y,z]=puzzles[alt];
 challenge.innerHTML=`<b>独立试一题　把最终一行填完</b>
 <p>现在你是 2 号。3 号分别向 1、2、4 号报 ${x}、${y}、${z}。下面是你收到的记录。每列排除报数者对自己的重复表态，自己的第 2 格直接保留。最后一行应该填什么？</p>
 <table aria-label="第 1 轮完整练习"><thead><tr><th>谁说的</th>${values.map(j=>`<th>第 ${j} 格</th>`).join('')}</tr></thead>
 <tbody><tr><th>我的记录</th><td>1</td><td>2</td><td>${y}</td><td>4</td></tr>
 <tr><th>1 号转述</th><td>1</td><td>2</td><td>${x}</td><td>4</td></tr>
 <tr><th>3 号转述</th><td>4</td><td>1</td><td>3</td><td>1</td></tr>
 <tr><th>4 号转述</th><td>1</td><td>2</td><td>${z}</td><td>4</td></tr>
 <tr><th>最后一行</th>${values.map(j=>`<td>${choices('最后一行第 '+j+' 格','?',true)}</td>`).join('')}</tr></tbody></table>
 <div class="bset">${btn('judge','核对四格','wb-blue')}${btn('solve','看拆解')}${btn('alt','换一题')}</div><output aria-live="polite"></output>`;
}
challenge.onchange=e=>{e.target.className='';challenge.querySelector('output').textContent=''};
click(challenge,(a)=>{
 if(a==='alt'){alt=1-alt;deal();return}
 const [x,y,z]=puzzles[alt],expected=[1,2,byMajority([x,y,z]),4],out=challenge.querySelector('output');
 const reasons=['第 1 格看自己、3 号和 4 号的记录，1、4、1 中两个 1。','第 2 格是你自己的原值 2，直接保留。',`第 3 格看自己、1 号和 4 号的记录，${y}、${x}、${z} ${expected[2]==='nil'?'各一票，填 nil。':'中两个 '+expected[2]+'。'}`,'第 4 格看自己、1 号和 3 号的记录，4、4、1 中两个 4。'];
 const bad=[];
 all(challenge,'select').forEach((t,j)=>{
  if(a==='solve')t.value=String(expected[j]);
  const ok=t.value===String(expected[j]);t.className=ok?'isok':'isbad';if(!ok)bad.push(j);
 });
 out.className=bad.length?'oops':'ok';out.textContent=bad.length?`还有 ${bad.length} 格需要改。先看这里。${reasons[bad[0]]}`:`最终名单是 (${expected.join(', ')})。${a==='solve'?reasons.join(' '):reasons[2]}`;
});
deal();



// 金库与赎回队列
function ledger(headers,groups,now,old){
 let cursor=0;
 const rows=groups.map(([name,...names])=>{
 const cells=names.map((label,i)=>{
  const pos=cursor++,a=now[pos],b=old[pos],v=a-b;
  return `<div class="wcell ${v?'wchg':''}"><span>${label}</span><strong>${num(a)}</strong>${v?`<small>${num(b)} → ${num(a)}</small>`:'<small>未变</small>'}</div>`
 }).join('');
 return `<div class="waccount"><div>${name}</div>${cells}</div>`
 }).join('');
 return `<div class="waccounts">${rows}</div><div class="wsmall">${headers} · 蓝色数字表示这一步有变化。</div>`
}
function vaultScenes(x){
 const left=1000-x;
 return [
  [['alice','Alice 的钱包','1,000 mUSDC'],'准备存款，钱还没动',['vault','平价金库','储备 0'],'先看两种东西','把 mUSDC 当作交给食堂的钱，把 sUSD 当作可以退的饭票。此时 Alice 只有 1,000 枚模拟现金，一张券都没有。Bob 是她的同学。','管理员已给金库铸造、销毁 sUSD 的权限。', [1000,0,0,0,0,0]],
  [['alice','Alice','同意最多扣 1,000'],'只给权限',['vault','金库','还没收到钱'],'同意扣款，钱还在原处','Alice 在 mUSDC 合约里给金库 1,000 额度，就像在银行开通一次代扣。只有额度变了，下面六个余额都没动。','approve(Vault, 1000)　允许代扣', [1000,0,0,0,0,0]],
  [['alice','Alice','得到 1,000 券'],'交出 1,000 现金',['vault','金库','储备增加 1,000'],'交钱领券，一次完成','金库用完额度把现金收进来，再让 sUSD 合约给 Alice 新增 1,000 张券。这叫铸造（mint）。现金放在金库，券记在 Alice 名下。','deposit(1000)　收款 → 铸币',[0,1000,1000,1000,0,0]],
  [['alice','Alice','还剩 '+left+' 券'],'转出 '+x+' 券',['bob','Bob','收到 '+x+' 券'],'换了持有人，券总数没变',`Alice 送给 Bob ${x} 张券。两个人手里的券加起来仍有 ${left} + ${x} = 1,000。金库没有收到或付出现金。现在 Bob 从没存过钱，他能退款吗？`,`transfer(Bob, ${x})　只转 sUSD`,[0,left,1000,1000,0,x]],
  [['vault','金库','储备剩 '+left],'付出 '+x+' 现金',['bob','Bob','交回 '+x+' 券'],'Bob 能取钱，因为他手里有券',`Bob 向金库交回 ${x} 张券。金库先让 sUSD 合约销毁他的券，再退 ${x} 枚 mUSDC。销毁（burn）让这些券不能再花，总供应减少至 ${left}。`,`redeem(${x})　先销毁，再付款`,[0,left,left,left,x,0]],
  [['vault','金库','储备归零'],'付出 '+left+' 现金',['alice','Alice','交回 '+left+' 券'],'最后对一遍账',`Alice 交回剩余 ${left} 张券，拿回 ${left} 枚现金。两人手里共有 ${left} + ${x} = 1,000 枚现金，金库储备和券总量都归零。Alice 不能凭过去存过 1,000 再取一次。`,`redeem(${left})　核对储备与供应`,[left,0,0,0,x,0]]
 ]
}
function queScenes(x){
 const left=1000-x;
 return [
  [['alice','Alice','付出 1,000 USDC'],'按每份 1 元申购',['vault','基金金库','收到 1,000 USDC'],'申购后，手里有份额','假设名单和授权都已办好，金库暂时没有把钱投出去。Alice 付出 1,000 USDC，按 1 元一份换得 1,000 份 tBILL。赎回队列现在还没收到任何东西。','subscribe(1000)　申购', [1000,0,1000,1000,0,0,0,0,0]],
  [['alice','Alice','手里剩 '+left+' 份'],'交回 '+x+' 份',['queue','赎回队列','开出 0 号票'],'入队时锁价，现金还在金库',`队列暂存 ${x} 份。此时每份 1 元，票上写死 ${x} × 1 = ${x} USDC。它记录“将来要付多少”，钱还没转入队列。份额没有销毁，所以总份额仍是 1,000。`,`enqueue(${x})　已授权队列扣除份额`,[left,x,1000,1000,0,0,x,0,x]],
  [['nav','新净值','每份 1.25 元'],'仅重估手中份额',['ticket','0 号票','依然是 '+x+' 元'],'涨价了，原来的票不改',`手里 ${left} 份现在值 ${left} × 1.25 = ${left*1.25}。已排队的那笔仍只应收 ${x}，两项合计 ${left*1.25+x}。更新报价并没有给金库增加现金。`,'NAV　每份净值从 1 变为 1.25',[left,x,1000,1000,0,0,x,0,x]],
  [['vault','基金金库','现金剩 '+left],'转 '+x+' 现金',['queue','赎回队列','替 Alice 备好钱'],'结算后可以领，尚未到账',`结算员给足预算。队列从金库调入 ${x} USDC，销毁暂存的 ${x} 份，把票记成已结算。待结算减少，可领款增加。仔细看“钱包实收”，它仍为 0。`,`settle(${x})　备款、销毁份额、登记可领`,[left,0,left,left,x,0,0,x,x]],
  [['queue','赎回队列','可领余额清零'],'付出 '+x+' 现金',['alice','Alice 的钱包','实收 '+x+' USDC'],'点过领取，才算拿到钱',`Alice 领取全部可领款 ${x} USDC。钱从队列转入钱包，可领余额归零。她仍有 ${left} 份没赎回。0 号票保留历史记录，不能重复领款。`,'claim()　用户领取',[left,0,left,left,0,x,0,0,x]]
 ]
}
function runLed(isQ){
 const root=d(isQ?'w-queue':'w-vault'), stage=root.querySelector('.wstage'), amount=root.querySelector('select');
 const names=isQ?['申购','入队','涨价','结算','领取']:['起点','授权','存入','转账','Bob 赎回','Alice 赎回'];
 const groups=isQ?[['份额 · tBILL','Alice 手中','队列暂存','总份额'],['现金 · USDC','金库现金','队列现金','钱包实收'],['0 号票 · USDC','待结算','现在可领','锁定票面额']]:[['Alice','现金 mUSDC','券 sUSD'],['金库与全网','金库储备','券总供应'],['Bob','现金 mUSDC','券 sUSD']];
 let i=0;
 function render(){
  const x=Number(amount.value), scenes=isQ?queScenes(x):vaultScenes(x);
  if(!isQ&&x===1000)scenes[5]=[['alice','Alice','剩 0 券'],'没有券可交回',['vault','金库','已全部付清'],'Alice 这一步不用再赎回','1,000 张券已由 Bob 全部交回。Alice 已没有券，再提交零金额的赎回也会被拒绝。','不发起交易　余额不变',scenes[4][6]];
  const [a,e,b,title,note,fn,now]=scenes[i];
  const old=i?scenes[i-1][6]:isQ?[0,0,0,0,0,0,0,0,0]:now;
  if(!isQ)names[5]=x===1000?'对账':'Alice 赎回';
  const sum=isQ?`<div class="wscale"><b>1,000 枚现金在哪里？</b> <div>${['金库','队列','钱包'].map((t,j)=>now[j+3]?`<span class="part${j}" style="width:${now[j+3]/10}%">${t} ${now[j+3]}</span>`:'').join('')}</div></div>`:`<div class="wsmall wcheck">${i===1?'代扣额度为 1,000，余额未变。':`核对现金　Alice ${num(now[0])} + 金库 ${num(now[2])} + Bob ${num(now[4])} = 1,000`}　券总数 ${num(now[1]+now[5])}</div>`;
  stage.innerHTML=steps(names,i)+flow(a,e,b)+`<div class="wwork" aria-live="polite"><div class="wtitle"><strong>${title}</strong><span>${fn}</span></div><p>${note}</p></div>${ledger(isQ?'钱包实收只统计这次赎回收到的钱':'现金和券分开看，不要相加',groups,now,old)}${sum}`+foot(i,names.length);
 }
 click(stage,(v)=>{i=advance(v,i,names.length);stable(stage,render)});
 amount.onchange=()=>{if(i<(isQ?1:3))i=isQ?1:3;render()};
 root.jumpTo=(j)=>{amount.selectedIndex=0;i=j;render()};
 render()
}
runLed(false);runLed(true);
all(document,'[data-ledger]').forEach(a=>a.addEventListener('click',()=>d(a.getAttribute('href').slice(1)).jumpTo(+a.dataset.ledger)));
const loan=d('w-loan');
function price(x){
 const rate=x/10, payable=Math.min(1,1100/x),y=loan.querySelector('.wloanout');
 loan.querySelector('input').value=x;
 all(loan,'[data-pick]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pick===x));
 const verdict=x>=1500?'达到 150% 线':x>=1200?'还不能清算':'可以清算';
 const story=x>=1500?`此时能承受的总债务最多约 ${num(Math.floor(x*1e6/1.5)/1e6)} sUSD。再借或取抵押物后，比例仍须至少 150%。`:
 x>=1200?`低于 150%，不能再借或取抵押物。${rate===120?'恰好 120%，仍没低于清算线。':'尚未低于 120% 的清算线。'}`:
 `Bob 若拿自己的 1,000 sUSD 替 Alice 全额还款，按 10% 奖励应拿价值 1,100 的抵押物。1,100 ÷ ${num(x)} ≈ ${num(1100/x)}，最多拿走 1 枚，实际约 ${num(payable)} mWETH。${x<1000?'若他真这样做，还会损失本金 '+(1000-x)+'。':''}`;
 y.innerHTML=`<div class="wtitle"><b>${num(x)} ÷ 1,000 × 100% = ${rate}%</b><strong>${verdict}</strong></div><p>${story}</p>`;
 loan.querySelector('output').textContent=num(x)+' 美元';
}
loan.querySelector('input').oninput=e=>price(+e.target.value);
click(loan,v=>price(+v));price(1200);
const fifo=d('w-fifo');
function settle(){
 const [budget,cash]=all(fifo,'select').map(q=>Number(q.value));
 let head=0,spent=0,revert=false,lines=[];
 for(const [i,x] of [1000,100].entries()){
  if(budget-spent<x){lines.push(`${i} 号票需 ${num(x)}，预算只剩 ${num(budget-spent)}，停在这里。${i===0?'即使够付后面的小票，也不能插队。':'余下预算不会累积到下一次。'}`);break}
  if(cash-spent<x){lines.push(`${i} 号票的预算够，但金库只剩 ${num(cash-spent)}，拿不出 ${num(x)}。整个结算交易回滚，${head?'刚才对 0 号票的处理也被撤销。':'没有任何一张票结算。'}`);head=0;spent=0;revert=true;break}
  lines.push(`${i} 号票需要 ${num(x)}，预算和现金都够，划入队列 ${num(x)}。`);head++;spent+=x;
 }
 fifo.querySelector('.fresult').innerHTML=`<div class="ftickets">${[1000,100].map((amt,i)=>`<div class="${head>i?'fready':''}">${icon('ticket')}<div><strong>${i} 号票 · ${num(amt)} 元</strong><span>${head>i?'已结算，待领取':head===i?'排在队首':'等待前一张'}</span></div></div>`).join('')}</div>
 <p>${lines.join(' ')}</p><div class="weq">${revert?'整笔回滚，无返回值':'本次结算 '+num(spent)}　·　head = ${head}　·　钱包实收 0</div>`;
}
fifo.onchange=settle;settle();
all(document,'.wquiz').forEach(field=>{
 const out=field.querySelector('output');
 click(field,(v,b)=>{
  const yes=v==='yes';
  all(field,'button').forEach(x=>{x.classList.remove('wp-good','wp-bad');x.setAttribute('aria-pressed',x===b)});
  b.classList.add(yes?'wp-good':'wp-bad');
  out.className=yes?'ok':'oops';
  out.textContent=(yes?'对。':'再想想。')+b.dataset.hint;
 })
});
})();



/* 可离线使用的分步例题 */
const tutorials=(()=>{
 const lessons=[],indexRows=[],add=s=>lessons.push(s);
 const encode=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const money=n=>n.toLocaleString('en-US',{maximumFractionDigits:9});
 const drawings={
 alice:'<path d="M8 48v-4c0-10 7-16 20-16s20 6 20 16v4" fill="#6994ff"/><path d="M15 26V17a13 13 0 0 1 26 0v9" fill="#394c88"/><rect x="18" y="9" width="20" height="23" rx="10" fill="#ffe0bd"/><path d="M16 17Q22 15 27 9q4 6 12 7L36 9Q27-1 18 10Z" fill="#394c88"/><path d="M22 35l6 5 6-5M25 23q3 3 6 0" fill="none"/>',
 bob:'<path d="M8 48v-5q0-14 20-14t20 14v5" fill="#55c8b0"/><rect x="17" y="7" width="22" height="25" rx="10" fill="#ffdeba"/><path d="M16 15l-1-6q4-7 11-4 15-5 14 10l-6-4q-7 6-18 4" fill="#64518c"/><path d="M23 34l5 7 5-7M25 24q3 3 6 0" fill="none"/>',
 vault:'<rect x="7" y="6" width="42" height="42" rx="7" fill="#729bfa"/><rect x="12" y="11" width="32" height="31" rx="4" fill="#ebf3ff"/><path d="M13 18h-3m3 15h-3M14 48v3m28-3v3M30 19v14m-7-7h14"/><circle cx="30" cy="26" r="8" fill="none"/><circle cx="30" cy="26" r="3" fill="#ffcc60"/>',
 ticket:'<g transform="rotate(-10 28 27)"><path d="M5 12h46v10a6 6 0 0 0 0 12v9H5v-9a6 6 0 0 0 0-12Z" fill="#ffdb80"/><path d="M37 12v31" stroke-dasharray="3 4"/><path d="M15 22h15m-15 6h12m-12 6h8"/></g>',
 envelope:'<rect x="6" y="13" width="44" height="32" rx="4" fill="#dce9ff"/><path d="M8 43l16-15m24 15L32 28"/><path d="M7 15l21 17 21-17" fill="#81a5ff"/><circle cx="28" cy="31" r="6" fill="#ffd671"/>',
 stamp:'<path d="M20 32l3-10c0-4-5-4-5-10 0-12 20-12 20 0 0 6-5 6-5 10l3 10Z" fill="#8eaaff"/><rect x="9" y="31" width="38" height="10" rx="4" fill="#576da5"/><path d="M13 42h30v4H13Z" fill="#ffd66a"/><path d="M16 51h24" stroke="#e38334"/>',
 verify:'<path d="M8 7h31v40H8Z" fill="#fff"/><path d="M14 15h19m-19 6h12m-12 6h8"/><circle cx="35" cy="34" r="15" fill="#5edbbb"/><path d="m27 34 5 5 11-11" fill="none"/>',
 queue:'<rect x="8" y="5" width="31" height="40" rx="4" fill="#a89af5"/><rect x="15" y="11" width="31" height="40" rx="4" fill="#eae6ff"/><path d="M22 31h17m-17 7h13m-13 7h8"/><path d="M22 19h8v6h-8Z" fill="#ffca74"/>',
 coin:'<ellipse cx="23" cy="39" rx="18" ry="6" fill="#f5b54a"/><path d="M5 23v14c0 9 36 9 36 0V23" fill="#ffcb62"/><ellipse cx="23" cy="24" rx="18" ry="7" fill="#ffebac"/><path d="M5 31c0 9 36 9 36 0" fill="none"/><circle cx="37" cy="18" r="13" fill="#ffda79"/><path d="M41 13h-6a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6h-6m4-15v17" fill="none"/>',
 nav:'<rect x="7" y="8" width="42" height="39" rx="6" fill="#e6f1ff"/><path d="M15 16v23h26" fill="none"/><path d="m19 31 7-8 6 4 10-11m-6 0h6v6" fill="none" stroke="#167d68" stroke-width="3"/>'
}

 Object.assign(drawings,{
 wallet:'<path d="M9 18L38 5l5 13" fill="#ffd170"/><rect x="5" y="15" width="45" height="33" rx="7" fill="#91b8ff"/><path d="M7 23h38" stroke="#f2f7ff"/><rect x="32" y="27" width="20" height="13" rx="4" fill="#eef5ff"/><circle cx="38" cy="33.5" r="2" fill="#325492"/>',
 key:'<g transform="rotate(-42 28 28)"><circle cx="16" cy="28" r="12" fill="#ffe29a"/><circle cx="13" cy="28" r="4" fill="#fff"/><path d="M27 24h24v13h-6v-5h-4v6h-6v-6h-8" fill="#ffd26c"/></g>',
 lock:'<path d="M16 25V17a12 12 0 0 1 24 0v8" stroke-width="5" fill="none"/><rect x="9" y="20" width="38" height="30" rx="6" fill="#ffdb84"/><circle cx="28" cy="33" r="3.6" fill="#3f5477"/><path d="M28 35v5" stroke-width="4"/>',
 book:'<path d="M7 12q12-6 21 1 11-7 21-1v35q-11-5-21 0-11-5-21 0Z" fill="#83a4ff"/><path d="M6 8q11-6 22 2 11-8 22-2v34q-11-5-22 2-9-7-22-2Z" fill="#f4f9ff"/><path d="M28 10v34M12 17h9m-9 7h9m-9 7h5m17-14h9m-9 7h9m-9 7h6"/>',
 screen:'<rect x="5" y="7" width="46" height="34" rx="5" fill="#c9e0ff"/><path d="M5 33h46M28 41v7m-11 1h22"/><path d="m18 21 7 6 12-13" stroke="#087d6a" stroke-width="3" fill="none"/>',
 terminal:'<rect x="4" y="7" width="48" height="42" rx="6" fill="#38567e"/><path d="M5 17h46M12 12h1m5 0h1m5 0h1" stroke="#bdd7ff" stroke-width="2.3"/><path d="m13 25 7 6-7 6m12 0h13" fill="none" stroke="#a0f5dd" stroke-width="2.5"/>',
 gear:'<g fill="#a1c4ff"><circle cx="28" cy="28" r="19"/><path d="M23 10V4h10v6m-10 36v6h10v-6m13-23h6v10h-6m-36 0H4V23h6"/><path d="m37 12 5-5 7 7-5 5m0 18 5 5-7 7-5-5m-18 0-5 5-7-7 5-5m0-18-5-5 7-7 5 5"/></g><circle cx="28" cy="28" r="8" fill="white"/>',
 file:'<path d="M10 5h24l12 12v34H10Z" fill="#e0eaff"/><path d="M34 5v12h12M18 24h20M18 31h20M18 38h11" fill="none"/>',
 code:'<rect x="4" y="7" width="48" height="42" rx="6" fill="#e3edff"/><path d="M5 17h46M12 12h1m5 0h1m5 0h1M18 26l-7 7 7 7m20-14 7 7-7 7m-14 1 8-17" stroke-width="2.4" fill="none"/>',
 blocks:'<g fill="#d5e3ff" stroke-width="1.8"><path d="M4 30l12-6 12 6v14l-12 7-12-7ZM28 30l12-6 12 6v14l-12 7-12-7Z"/><path d="M4 30l12 7 12-7 12 7 12-7M16 37v14m24-14v14" fill="none"/><path d="M16 11l12-6 12 6v13l-12 7-12-7Z" fill="#8eb5ff"/><path d="M16 11l12 7 12-7M28 18v13" fill="none"/></g>',
 calc:'<rect x="9" y="4" width="38" height="48" rx="6" fill="#aac7ff"/><rect x="15" y="10" width="26" height="11" rx="2" fill="#fff"/><path d="M17 29h2m8 0h2m8 0h2m-22 7h2m8 0h2m8 0h2m-22 7h2m8 0h12" stroke-width="3"/>',
 seed:'<path d="M28 44Q28 18 13 13m15 18q6-16 15-16" fill="none" stroke-width="2.6"/><path d="M27 25Q2 29 6 6q21 0 21 19Z" fill="#80d4b7"/><path d="M31 25Q29 7 50 7q0 20-19 18Z" fill="#5abfa3"/><path d="M6 49q20-19 44 0Z" fill="#ffe1a4"/>',
 bank:'<path d="M4 18 28 4l24 14v3H4Z" fill="#a8c2ff"/><circle cx="28" cy="14" r="3.5" fill="#ffdb86"/><path d="M8 22h7v22H8zm16 0h8v22h-8zm17 0h7v22h-7z" fill="#e2eaff"/><path d="M5 44h46v6H5Z" fill="#a8c2ff"/>',
 house:'<path d="M9 25v24h38V25L28 8Z" fill="#e6efff"/><path d="M3 24 28 4l25 20-4 5L28 12 7 29Z" fill="#6d9bff"/><path d="M31 49V31h10v18" fill="#ffcf72"/><path d="M15 28h10v10H15Z" fill="#94d2fd"/>',
 cup:'<path d="M34 19l7-16h6" stroke-width="4" fill="none"/><path d="M10 18h36l-5 32H15Z" fill="#fff1d2"/><path d="M12 26h32l-3 24H15Z" fill="#edbf8f"/><rect x="8" y="13" width="40" height="6" rx="3" fill="#ffd269"/><path d="M21 43h.1m7 1h.1m7-1h.1m-10-6h.1m7-1h.1" stroke-width="5"/>',
 factory:'<path d="M34 33 37 6h8l2 27" fill="#94b5ff"/><path d="M5 50V27l14-10v10l14-10v10h18v23Z" fill="#d5e4ff"/><path d="M12 35h6v7h-6zm13 0h6v7h-6zm13 0h6v7h-6z" fill="#ffdd86"/>',
 leaf:'<path d="M9 42Q2 24 22 15L49 5q3 29-11 38-17 9-29-1Z" fill="#84debb"/><path d="M5 51q17-22 34-33M16 39l15-2m-7-7-1-8m6 4 10-1" fill="none"/>',
 store:'<path d="M8 18h40v32H8Z" fill="#ecf2ff"/><path d="M10 6h36l6 16a6 6 0 0 1-12 0 6 6 0 0 1-12 0 6 6 0 0 1-12 0 6 6 0 0 1-12 0Z" fill="#ffc879"/><path d="M16 22l3-16m9 16V6m12 16L37 6M15 34h10v16H15zm17 0h10v9H32z" fill="#a4c5fc"/>',
 exchange:'<circle cx="28" cy="28" r="22" fill="#d9eeff"/><path d="M14 21h27l-7-7m7 21H14l7 7" fill="none" stroke-width="3.3" stroke="#2967d3"/>'
 });
 Object.assign(drawings,{person:drawings.alice,receipt:drawings.file,chart:drawings.nav,check:drawings.verify});
 const pic=key=>`<svg class="t-icon" width="50" height="50" viewBox="0 0 56 56" stroke="#2a4a7a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[key]??drawings.book}</svg>`;
 const path3=(nodes,arrows,active=-1)=>`<div class="t-path">${nodes.map(([key,n,v],i)=>`${i?`<div class="t-arrow"><span>${arrows[i-1]||''}</span><i></i></div>`:''}<div class="t-place ${active===i?'t-hot':''}">${pic(key)}<b>${n}</b><small>${v}</small></div>`).join('')}</div>`;
 const bars=(items,max=Math.max(...items.map(t=>t[1])))=>`<div class="t-bars">${items.map(([label,value,txt],i)=>`<div style="--p:${Math.max(0,Math.min(100,100*value/(max||1)))}%"><span>${label}</span><i></i><b>${txt??money(value)}</b></div>`).join('')}</div>`;
 const chips=(upper,lower,active)=>`<div class="t-pairs">${upper.map((u,i)=>`<div class="${i===active?'t-lit':''}"><b>${u}</b><i>↓</i><span>${lower[i]??''}</span></div>`).join('')}</div>`;
 const codeView=(lines,active,caption)=>`<div class="t-code">${lines.map((line,i)=>`<div class="${(Array.isArray(active)?active.includes(i):active===i)?'t-line':''}"><span>${i+1}</span><samp>${encode(line).replace(/([.(,])/g,'$1<wbr>')}</samp></div>`).join('')}${caption?`<div class="t-cmd">${caption}</div>`:''}</div>`;
 const tTag=(txt,cls='')=>`<span class="t-tag ${cls}">${txt}</span>`;

const firstWords={
pay:['signature · 签名','用私钥对这一笔指令作出授权，别人可以核对。','balance · 余额','账本记在这个地址下、目前还剩的数量。'],
hash:['hash · 哈希','给一份数据算出的短指纹。改了输入，指纹通常也会改变。','consensus · 共识','让各节点按共同规则认可交易顺序和账本历史。'],
kind:['peg · 锚定','希望价格跟着某个参照物走，例如每枚接近 1 美元。','backing · 支撑','用来支持兑现的资产。先问有什么、在谁手里。'],
arb:['mint · 铸造','按规则交钱或交资产，系统新发一枚币给你。','redeem · 赎回','把币交回发行窗口，按约定换回资产。'],
rebase:['supply · 供应量','把全网所有人持有的币加起来，你的也算在内。','rebase · 数量调整','按规则把各账户的代币数同时按比例放大或缩小。'],
ratio:['collateral · 抵押品','为借钱先押进去的资产，本题中是 3 枚币。','debt · 债务','还欠着、将来要还的金额，本题中是 100 美元。'],
spiral:['burn · 销毁','把交回的代币从总供应中扣掉。','mint · 铸造','增加另一种代币的供应，用新发的币支付兑换款。'],
tea:['payment · 支付','把约定的价值从买家交给卖家的过程。','issuer · 发行人','提供这笔货币或代币的主体，可能和钱包服务商不同。'],
rent:['token · 代币','链上可计数的单位，具体代表什么权利要看约定。','net rent · 净租金','总租金扣除约定费用后可供分配的部分。'],
carbon:['allowance · 排放配额','按制度允许排放的额度。这里的 allowance 与代币代扣授权含义不同。','retire · 注销','把用于抵销的碳信用标为已用，不能再拿同一份重复使用。'],
bridge:['authentication · 身份核验','检查眼前这个人是不是本人。','authorization · 授权','检查这次操作是否属于本人同意的范围。'],
gas:['Gas · 工作量','记录一次操作消耗多少计算资源的单位。','gwei · 金额单位','ETH 的小单位。十亿 gwei 合起来才是 1 ETH。'],
allow:['approve · 授权','告诉代币合约，指定的代扣人最多能转走多少。','allowance · 剩余额度','这个代扣人还能从你的账户代转多少。它不属于余额的一部分。'],
utxo:['input · 输入','本次花掉的旧票，可以选用多张。','output · 输出','这次新生成的票，分别指定以后谁能花。'],
age:['coin age · 币龄','这道题把持币数量和持有时间合在一起计量。','coin-day · 币天','1 枚币放 1 天，原始值就是 1 币天。'],
bits:['bit · 位','一个写 0 或 1 的位置。连续 4 位可以区分 16 个编号。','checksum · 校验位','由原始数据算出的少量附加信息，用来帮助发现抄写错误。'],
keytree:['seed · 种子','由助记词和附加口令生成的起点，同一起点能派生多个账户。','path · 派生路径','从同一个起点依次选哪几个分支，决定最后到哪个账户。'],
storage:['variable · 变量','有名字的存储格。写入新数，会替换这个格子中的旧值。','function · 函数','一段可以按名字调用的操作，括号里放它的输入。'],
caller:['msg.sender · 直接调用者','当前这层代码是被谁直接叫起来的。向上只看一层。','address(this) · 当前地址','正在执行这段代码的合约自己的地址。'],
foundry:['deploy · 部署','把程序放到指定的链上，得到一个合约地址。','call · 调用','告诉合约要运行哪个函数。这里用 cast call 读结果。'],
trace:['revert · 回滚','当前操作遇到错误，撤销本次调用造成的状态变化。','expectRevert · 预期回滚','提前告诉测试工具，下一次调用本来就应该失败。'],
loop:['while · 循环','每一轮先查条件。条件为真才继续做。','echo · 输出','把当前内容写在终端里，后面变量变了也不会改掉已写的字。'],
digits:['decimals · 小数位数','把账本中的整数换回常见单位时，小数点需要向左移动几位。','reserve · 储备','金库实际收到、可用于兑现的资产。'],
pause:['pause · 暂停','本实验里，暂停后改变 sUSD 余额的操作会被拒绝。','role · 角色','合约分给某个地址的一组权限，例如可以铸造或销毁。'],
holdings:['share · 基金份额','你持有多少份基金，用 tBILL 记录。','NAV · 每份净值','题目里每一份按报告值多少钱，乘以份数才得到总估值。'],
admit:['role · 角色','调用这项管理操作的人有没有权限。','whitelist · 白名单','哪些地址符合持有或接收这类基金份额的条件。'],
invar:['invariant · 不变量','在限定场景中，每次操作结束都应该成立的条件。','claimable · 可领取','已经办好结算、等待领取的金额，尚未进入用户钱包。'],
english:['settle · 结算','队列已经为这张赎回票备好钱，等待领取。','claim · 领取','把准备好的钱从队列转给用户。成功后才算到账。'],
audit:['enqueue · 入队','交回份额，按当时的净值登记将来应付的金额。','totalClaimValue · 函数名','按当前报告净值给全部未销毁份额计价，含排队中还没销毁的份额。']
};
function glossary(id){
 const [a,b,c,d]=firstWords[id];
 return `<details class="t-gloss"><summary>先认两个词 <span>${a.split(' ·')[0]}　${c.split(' ·')[0]}</span></summary><div><b>${a}</b>　${b}</div><div><b>${c}</b>　${d}</div></details>`
}


(()=>{

const slip=(paid,who,caption)=>`<div class="own-tickets">
<div>${pic('alice')}<b>你 · ${100-paid}</b></div>
<div class="own-stack"><div>${Array.from({length:10},(_,i)=>`<i class="${i>=(100-paid)/10?'moved':''}"></i>`).join('')}</div><span>${caption}</span></div>
<div>${pic('bob')}<b>${who} · ${paid}</b></div></div>`;
add({sid:'s0-1',id:'pay',name:'转账与双花',title:'100 元饭票，能先付 30 再付 80 吗？',
 intro:'你有 100 元，同学有 0 元。下面每格代表 10 元，蓝色归你，绿色归同学。忽略手续费，按顺序处理两次付款。',
 options:['第二次付 80','第二次付 50'],labels:['看余额','签名','记一笔','再检查'],
 frames:v=>{
  const second=v?50:80;
  return [
   [slip(0,'同学','10 格都归你'),'先找谁有钱','账本上，你的地址对应 100 元。钱包可以查这条记录，也可以用私钥签名。换设备打开同一个钱包，余额不会翻倍。','10 格 × 10 元 = 100 元'],
   [path3([['wallet','你的钱包','余额 100'],['stamp','签名','同意付 30'],['book','账本','等待核对']],['提出付款','送去核对'],1),'签好名，钱还没动','像签了一张付款单。节点用公钥检查这张单是否经过授权，再查这笔钱是否够花。还要按共同认可的交易顺序记账。','此刻余额仍是 100 和 0'],
   [slip(30,'同学','3 格转到同学名下'),'第一笔生效，双方一起变','账本扣你 30，同时给同学加 30。再看一眼，总格数没变。第二张付款单要从现在的余额开始算。','你 100 − 30 = 70　同学 0 + 30 = 30'],
   [slip(v?80:30,'同学',v?'再转 5 格，剩 2 格':'只剩 7 格，付不出 8 格'),v?'这次付得出':'就算签名正确，也付不出 80',v?'付款 50 后，你剩 20，同学有 80。两笔付款没有把同一笔钱重复花掉。':'第二笔付款没有生效。若两张单都按最初的 100 放行，重叠的 10 元就会被花两遍，这就是双花问题。切换到「第二次付 50」比较。',v?'70 − 50 = 20　30 + 50 = 80':'70 < 80　余额保留为 70 和 30']
  ]},
 quiz:['改成先付 80 再付 30，都签好了。忽略手续费，最后你还剩多少？',['−10 元','20 元','70 元'],1,['付款前要检查余额，第二笔付不出去。','第一笔花掉 80，第二笔要 30，但账上只剩 20。','这次顺序换了，先扣的是 80。']]});

function chain(t){
 const vals=[['第 1 块','起点','余额 100','A2'],['第 2 块','A2',t?'转出 90':'转出 30',t?'X9':'B7'],['第 3 块',t>=2?'X9':'B7','另一笔交易',t>=2?'Y3':'C4']];
 return `<div class="own-chain">${vals.map(([n,p,r,h],i)=>`${i?`<i class="${t===1&&i===2?'wrong':''}">${t===1&&i===2?'×':'→'}</i>`:''}<div><b>${n}</b><small class="${t===1&&i===2?'wrong':i?'same':''}">${i?'上块 '+p:p}</small><span>${r}</span><small class="${t===1&&i===1?'wrong':i===2?'':'same'}">本块 ${h}</small></div>`).join('')}</div>`
}
add({sid:'s0-2',id:'hash',name:'区块的指纹',title:'改掉中间的一笔账，后面怎么发现？',
 intro:'把 3 个区块看成 3 页账。每页有自己的内容指纹，也就是哈希值（hash）。这里用 A2、B7 这样的短标签代替真实哈希。',
 labels:['连三页','改金额','补指纹','对副本'],
 frames:()=>[
 [chain(0),'从右往左对一对','第 3 块写着「上块 B7」，就去查第 2 块的「本块」。两处一样，再用同样的办法查第 2 块与第 1 块。','第 3 块引用 B7 = 第 2 块的指纹 B7'],
 [chain(1),'试着把 30 改成 90','改动交易会影响这个区块的指纹。现在第 2 块算出来是 X9，第 3 块仍指向旧的 B7，红叉就出现在它们之间。','原来 B7　重新计算 X9　两者不匹配'],
 [chain(2),'改掉引用，下一页也要跟着变','把第 3 块引用的 B7 换成 X9，第 3 块自身的内容随之改变，指纹也变成 Y3。后面如果还有第 4 块，问题会继续往后传。','本地链尾 C4 → Y3'],
 [path3([['book','你的副本','末尾 Y3'],['verify','网络规则','逐项验证'],['blocks','已认可记录','末尾 C4']],['提交','对照'],1),'自己重新算过，别人会接受吗？','本地前后能对上，只能说明引用关系一致。网络还要检查交易签名、余额和共识规则等。你不能靠改一份副本替全网改账。','哈希帮助发现变化，共识决定认可哪段历史']
 ],quiz:['有人把假的仓库库存第一次就写入链上，之后哈希始终匹配。这能证明什么？',['库存真实','记录与原指纹相符','肯定有仓库担保'],1,['指纹对应输入，没去清点库存。','链上核对记录，链下真实性还要查仓单、审计等证据。','担保关系要查协议，哈希不写担保条款。']]});

const priceBar=(cap,tip)=>`<div class="own-fee"><div>每单位 Gas 的价格 · gwei</div><div class="own-cost"><b>基础费 10</b><i>${tip||''}</i></div><div class="own-cap" style="width:${cap/15*100}%">你的上限 ${cap}</div><div>${tip?'绿色部分是实际小费 '+tip:'上限连基础费都不够'}</div></div>`;
add({sid:'s3-2',id:'gas',name:'Gas 费用',title:'转给同学 1 ETH，自己为什么多付了 0.000252 ETH？',
 intro:'把 Gas 当成用电量，gwei 当成标单价的小单位。你愿意用最多 50,000 单位 Gas，普通转账实际只需 21,000。每单位基础费 10 gwei，小费最多 2 gwei。',
 options:['单价上限 15','上限降到 11','上限只有 9'],labels:['看上限','算单价','分费用','换单位','对余额'],
 frames:v=>{
  const cap=[15,11,9][v],tip=[2,1,0][v],fee=21000*(10+tip),eth=fee/1e9,blocked=v===2;
  return [
  [bars([['允许用量',50000,'50,000 Gas'],['预计用量',21000,'21,000 Gas']],50000),'先分开两种上限','50,000 管的是最多能用多少 Gas。这一轮选的 '+cap+' 管的是每一单位最多肯付多少 gwei。像限制用电量和限制每度电的价格。','Gas limit 管数量　max fee per gas 管单价'],
  [priceBar(cap,tip),blocked?'报价过低，本区块不能收录':'先留出基础费，再看能给多少小费',blocked?'基础费已经是 10，你最多只给 9。交易需要继续等待或重新定价。不能把负数当作小费。':'用单价上限减去基础费，还能付 '+(cap-10)+'。但你只愿给最多 2 的小费，取两者中较小的那个。',blocked?'9 < 10，停止计费计算':`小费 = min(2, ${cap} − 10) = ${tip}　实际单价 = 10 + ${tip} = ${10+tip}`],
  blocked?[path3([['wallet','钱包','提交报价 9'],['blocks','本区块','要求至少 10'],['book','这笔转账','未收录']],['广播','暂缓'],1),'这一轮没有实际消耗','这笔交易没有进入本区块，没有执行，也就没有这次的基础费和小费。','本区块未收录 → 本次收费 0']:
  [bars([['基础费销毁',210000,'210,000 gwei'],['提议者小费',21000*tip,money(21000*tip)+' gwei']],fee),'按实际用量乘，钱分成两部分','假设已成功执行。基础费对应的部分被销毁，小费给区块提议者。把两部分加起来，等于实际用量乘实际单价。',`21,000 × ${10+tip} = ${money(fee)} gwei`],
  blocked?[chips(['未收录','已收录但执行回滚'],['仍在等待','可能已经消耗 Gas'],0),'两种“没转成”要分开','未收录就没执行。如果已经被收录，合约执行时又因条件不满足而回滚，已用掉的 Gas 仍要付费。','先判断有没有进区块，再谈执行结果']:
  [chips([money(fee)+' gwei','÷ 1,000,000,000'],['小单位',money(eth)+' ETH'],1),'用小单位换成大单位','1 ETH 等于十亿 gwei。把 gwei 数字的小数点往左移动九位，前面不够的地方补零。',`${money(fee)} ÷ 10⁹ = ${money(eth)} ETH`],
  [path3([['alice','你少了',blocked?'0 ETH':money(1+eth)+' ETH'],['calc','其中手续费',blocked?'0 ETH':money(eth)+' ETH'],['bob','同学收到',blocked?'0 ETH':'1 ETH']],['核对','核对'],2),blocked?'本区块里，双方余额没变':'最后再加上本金',blocked?'本题假设交易尚未被任何区块收录。现在把条件换到 11，看看报价只比基础费高 1 时会发生什么。':'收到的是约定的 1 ETH。发送人额外承担手续费。计算转账总支出时才把两笔相加。',blocked?'未执行 → 尚未转出，也未支付手续费':`1 + ${money(eth)} = ${money(1+eth)} ETH`]
 ]},
 quiz:['新题，实际用量 60,000，基础费 18、小费上限 3、单价上限 20（均为 gwei）。已收录，只算手续费，填多少 ETH？',[],0,[]],
 numeric:[.0012,'ETH','上限只留出 20 − 18 = 2 给小费。60,000 × 20 = 1,200,000 gwei，除以十亿得 0.0012 ETH。','先算小费能否给足 3，再把总费用除以十亿，不加转账本金。']});

add({sid:'s3-4',id:'allow',name:'授权与余额',title:'同意金库最多扣 60，为什么余额还是 100？',
 intro:'把金库（Vault）当成能按约定扣款的窗口。蓝条是 Alice 的钱，绿条是金库的钱，橙条是金库还能代扣多少。这里仅演示 ERC-20 代扣，忽略手续费。',
 options:['最后再扣 20','最后再扣 10'],labels:['先授权','扣 25','改额度','再代扣'],
 frames:v=>{
  const ledger=(cash,left)=>bars([['Alice 余额',cash],['金库余额',100-cash],['剩余额度',left]],100);
  return [
   [ledger(100,60),'approve 先写下一条许可','Alice 告诉代币合约，允许金库最多从她的账户转走 60 枚。她暂时一枚也没付。','approve(Vault, 60)　余额不动，额度变 60'],
   [ledger(75,35),'transferFrom 才真的转钱','金库向代币合约申请从 Alice 处转入 25。余额和额度都够。两人的钱一减一加，代扣额度也用掉 25。','余额 100 − 25 = 75　额度 60 − 25 = 35'],
   [ledger(75,10),'同一人重新授权给同一金库','Alice 又调用 approve，把额度设置为 10。这个操作直接写入一个新数值，不把 10 加到原来的 35 上。','approve(Vault, 10)　35 → 10'],
   [ledger(v?65:75,v?0:10),v?'刚好够，全部用完':'有足够的余额，权限仍然不够',v?'金库代扣 10。Alice 还有 65，金库合计收到 35。再想代扣，就要重新取得足够的授权。':'Alice 有 75，但只允许金库再转 10。金库尝试扣 20 会失败，本例三行都保持原样。',v?'65 + 35 = 100　剩余额度 10 − 10 = 0':'20 ≤ 75 但 20 > 10']
  ]},quiz:['换个账户。余额 90，授权 40，成功代扣 15。还允许同一金库代扣多少？',['25','40','75'],0,['有限额度 40 − 15 = 25。余额另算，为 75。','已经用掉 15，要从额度中扣掉。','75 是余额，额度从 40 开始算。']]});


})();
(()=>{
{
  // 第 1 章。把两种渠道画在同一把价格尺上。
  function priceRuler(premium) {
    const x = premium ? 263 : 57, price = premium ? '1.03' : '0.97';
    return `<div class="bas-picture"><svg class="t-graphic" viewBox="0 0 320 130" role="img" aria-label="市场价每枚 ${price} 美元。目标价、发行窗口铸造和赎回价均为 1 美元。">
      <g font-size="12.5" text-anchor="middle" font-weight="560">
        <rect x="97" y="4" width="126" height="29" fill="#dceaff" rx="7"/>
        <text x="160" y="23" fill="#204f9c">目标价 $1.00</text>
        <path d="M160 33V95" stroke="#3374ce" stroke-dasharray="3 3"/>
        <path d="M23 63H297" stroke="#95aacc" stroke-width="2"/>
        ${Array.from({length:7},(_,i)=>`<path d="M${57+i*103/3} 57v12" stroke="#95aacc" stroke-width="1.5"/>`).join('')}
        <path d="M${x} 63H160" stroke="#e6912f" stroke-width="3"/>
        <circle cx="160" cy="63" r="5" fill="#2061c7" stroke="white" stroke-width="2"/>
        <circle cx="${x}" cy="63" r="5" fill="#dc7e13" stroke="white" stroke-width="2"/>
        <text x="${x}" y="49" fill="#9a4c0e">市价 $${price}</text>
        <text x="${(x+160)/2}" y="86" fill="#985319">相差 $0.03</text>
        <rect x="75" y="95" width="170" height="29" fill="#d9f5ed" rx="7"/>
        <text x="160" y="114" fill="#146756">铸造和赎回价 $1.00</text>
      </g></svg></div>`
  }
  add({
    sid:'s1-3', id:'arb', name:'价差与双向套利',
    title:'同样是 100 枚币，为什么有时先买，有时先铸？',
    intro:'发行窗口允许你用 1 美元换 1 枚新币，也允许把 1 枚币退回换 1 美元。市场上则由买卖双方议价。假设每笔都能成交。',
    options:['折价 $0.97','溢价 $1.03','折价但成本高'],
    labels:['比价格','换到币','换回钱','算净额'],
    frames:v=>{
      const high=v===1, fee=v===2?4:1, buy=high?100:97, sell=high?103:100;
      const a=['wallet','钱包',buy+' 美元'], b=high?['bank','发行窗口','铸 100 枚']:['exchange','市场','买 100 枚'], c=high?['exchange','市场','卖得 103 美元']:['bank','发行窗口','退得 100 美元'];
      return [
        [priceRuler(high),'先找价格低的一边',high?'市场价比目标价高，叫溢价。窗口铸一枚只需 1 美元，市场上有人愿意出 1.03 美元。':'市场价比目标价低，叫折价。窗口给出的赎回价仍是 1 美元，两处报价可以不同。','100 枚的毛差额 = 100 × 0.03 = 3 美元'],
        [path3([a,b,['ticket','手中余额','100 枚']],[high?'付款':'买入',high?'新发':'收到'],1),high?'去发行窗口铸造':'向市场上的人买入',high?'你交出 100 美元，窗口新发 100 枚币。全网的币增加了。':'你向其他持有人买入现有的币。币换了主人，全网总数还没变。',high?'100 × 1 = 100 美元':'100 × 0.97 = 97 美元'],
        [path3([['ticket','你的币','100 枚'],c,['wallet','收回现金',sell+' 美元']],[high?'卖出':'交回','收款'],2),high?'去市场卖出':'向发行窗口赎回',high?'新币被卖到市场上，供应增加，有助于让偏高的市价往下走。':'市场多了买盘，交回的 100 枚又被销毁，有助于让偏低的市价往上走。',sell+' − '+buy+' = 3 美元'],
        [bars([['毛差额',3,'3 美元'],['总成本',fee,fee+' 美元']],4),fee>3?'有价差，做完却亏了':'扣掉成本再判断',fee>3?'成本超过了价差。即使允许按 1 美元赎回，市场也可能一直存在折价。':'假设总成本是 1 美元，最后剩下 2 美元。切到「折价但成本高」，看看报价相同，结论会怎样变。','净额 = 3 − '+fee+' = '+(fee>3?'−1':'2')+' 美元']
      ]
    },
    quiz:['换个报价。市场每枚 1.02 美元，窗口每枚 1 美元，做 100 枚的总成本是 3 美元。按价差方向做完会怎样？',['市场买，窗口退，赚 2','窗口铸，市场卖，亏 1','窗口铸，市场卖，赚 2'],1,['市场价高于窗口，先在市场买已经付贵了。','铸造付 100，卖出收 102，再扣 3，净额为 −1 美元。','2 美元只是毛差额，还得扣 3 美元。']]
  });

  function shareDisk(mine,total,caption){
    return `<div class="bas-disk"><div class="bas-ring"><b>10%</b></div><div><b>${caption}</b><span>你有 ${mine} 枚</span><span>全网 ${total} 枚</span></div></div>`
  }
  add({
    sid:'s1-4',id:'rebase',name:'数量和持有比例',
    title:'醒来多了 10 枚币，你变富了吗？',
    intro:'换一组便于画图的数。你有 100 枚，全网共有 1,000 枚。蓝色扇形表示你占的比例。假设已触发调整，幅度由题目给出，全程没有人转账。',
    options:['扩张后每枚 $1','扩张后每枚 $0.90','收缩后每枚 $1'],
    labels:['原有份额','一起调整','核对比例','计算价值'],
    frames:v=>{
      const down=v===2, mine=down?90:110,total=down?'900':'1,100',before=down?90:110,after=v===1?99:mine;
      const old=shareDisk(100,'1,000','调整前'), current=shareDisk(mine,total,'调整后');
      return [
        [`<div class="bas-pair">${old}</div>`,'蓝色这块占十分之一','全网 1,000 枚已经包括你的 100 枚。算占比时，分母用全网总数。','100 ÷ 1,000 = 10%'],
        [bars([['你原有',100,'100 枚'],['调整后',mine,mine+' 枚']],120),down?'每个账户一起缩小 10%':'每个账户一起增加 10%',down?'每 10 枚变成 9 枚，你的 100 枚变成 90 枚。其他人也按相同比例缩减。':'每 10 枚变成 11 枚，你的 100 枚变成 110 枚。其他人也按相同比例增加。',down?'全网 1,000 × 0.90 = 900 枚':'全网 1,000 × 1.10 = 1,100 枚'],
        [`<div class="bas-pair">${old+current}</div>`,'为什么蓝色扇形一样大？','分子、分母乘了同一个数。你的数量变了，占全网的比例仍然相同。',mine+' ÷ '+total+' = 10%'],
        [bars([['原持仓价值',before,before+' 美元'],['新持仓价值',after,after+' 美元']],120),'最后才看每枚能卖多少',v===1?'原来 100 枚，每枚 1.10 美元。现在虽然多了 10 枚，单价却降到 0.90 美元，持仓价值反而少了 11 美元。':down?'原来 100 枚，每枚 0.90 美元。现在 90 枚，假设每枚正好回到 1 美元，持仓价值仍为 90 美元。':'原来 100 枚，每枚 1.10 美元。现在 110 枚，假设每枚回到 1 美元，持仓价值仍为 110 美元。',mine+' × '+(v===1?'0.90':'1.00')+' = '+after+' 美元']
      ]
    },
    quiz:['你有 80 枚，全网 8,000 枚。全体缩减 10%，调整后每枚值 1.20 美元。你的占比和持仓价值是多少？',['0.9%，86.40 美元','1%，72 美元','1%，86.40 美元'],2,['分母也缩减为 7,200 枚。','72 是币的枚数，再乘每枚的价格。','72 ÷ 7,200 = 1%，72 × 1.20 = 86.40 美元。']]
  });

  function lunaDots(price,amount,title){
    const tiles=Array.from({length:amount},(_,n)=>`<circle cx="${8+14*(n%10)}" cy="${7+14*Math.floor(n/10)}" r="5.5" fill="${price===20?'#4377de':'#db892d'}"/>`).join('');
    return `<div class="bas-dots"><b>${title} · 每枚 $${price}</b><svg viewBox="0 0 142 70" role="img" aria-label="增发 ${amount} 枚 LUNA">${tiles}</svg><strong>${amount} 枚 LUNA</strong></div>`
  }
  add({
    sid:'s1-6',id:'spiral',name:'UST 兑换压力',
    title:'交回同样的 100 UST，为什么下一批要增发更多 LUNA？',
    intro:'Anchor 的高息曾吸引许多人存入 UST。设想大家一起提款。按课堂简化规则，每销毁 1 UST，系统按当时的报价新发价值 1 美元的 LUNA。',
    options:['LUNA 从 $20 跌到 $2','LUNA 从 $20 跌到 $5'],
    labels:['第一批','卖出时','第二批','再看循环'],
    frames:v=>{
      const p=v?5:2, n=100/p;
      return [
        [path3([['ticket','第一批','100 UST'],['gear','兑换规则','按 $100 算'],['coin','新发 LUNA','5 枚']],['销毁','增发'],2),'先把美元报价换成枚数','第一批人交回 100 UST。此时 LUNA 每枚报价 20 美元，所以系统只需给他们 5 枚。手里拿到的是 LUNA。','100 ÷ 20 = 5 枚 LUNA'],
        [bars([['兑换时报价',100,'100 美元'],['实际卖出',5*p,5*p+' 美元']],100),'拿到代币，还得有人买','假设第一批人还没卖出，LUNA 就跌到每枚 '+p+' 美元。他们如果按新价格卖掉这 5 枚，只会收到 '+(5*p)+' 美元。','5 × '+p+' = '+(5*p)+' 美元'],
        [`<div class="bas-pair bas-mint">${lunaDots(20,5,'第一批')+lunaDots(p,n,'第二批')}</div>`,'每个圆点代表新发的一枚 LUNA','第二批人也交回 100 UST。现在每枚 LUNA 仅值 '+p+' 美元，要凑够报价 100 美元，系统就要增发 '+n+' 枚。','100 ÷ '+p+' = '+n+' 枚，比第一批多 '+(n-5)+' 枚'],
        [`<div class="bas-cycle"><div><b>①</b>更多人交回 UST</div><div><b>②</b>新发更多 LUNA</div><div><b>④</b>兑付信心减弱</div><div><b>③</b>集中卖出压低价格</div></div>`,'沿箭头再走一圈','若新增 LUNA 也被集中卖出，买方又不足，价格还可能继续下跌。下一批人兑换同样数量的 UST，系统就得发更多 LUNA，压力继续放大。','LUNA 单价越低，每批要发的枚数越多。']
      ]
    },
    quiz:['假设下一批又交回 100 UST，系统按每枚 LUNA 1.25 美元报价兑换。他们当场收到什么？',['80 枚 LUNA','125 枚 LUNA','100 美元现金'],0,['100 ÷ 1.25 = 80 枚。最后能卖多少钱取决于卖出时的价格。','把 100 美元换算成枚数，要除以每枚价格。','系统交付的是另一种代币，兑换时的报价不保证兑得现金。']]
  });
}
{
  // 第 2 章。用同一杯奶茶分辨支付工具和付款资产。
  add({
    sid:'s2-1',id:'tea',name:'一杯奶茶怎么付',
    title:'都用手机付了 20 元，店家收到的是同一种钱吗？',
    intro:'先看谁在屏幕上发出付款指令，再看哪种余额减少，最后查这种钱从哪里来。假设店家接受所选资产，按当时约定的价格直接收款，不收手续费。',
    options:['银行存款','央行数字货币','私人稳定币','比特币'],
    labels:['怎么看','扣什么','谁发行','再判断'],
    frames:v=>{
      const x=[
        ['银行 App','银行存款','商业银行','bank','存款账户','你用手机通知银行转账。支付 App 负责传递指令。','你对商业银行享有的存款余额减少，商家的存款余额增加。','商业银行记存款账。将银行存款用于电子支付，不会自动把它变成央行数字货币。','看见 digital payment，先问底层扣的是存款、储值还是别的资产。'],
        ['数字货币钱包','CBDC','中央银行','bank','数字法币','钱包是操作入口。即使由商业银行提供钱包服务，也要另查货币的发行者。','你交付的是央行数字货币，商家直接收取相应金额的 CBDC。','CBDC 由央行发行，代表对央行的直接债权。中间可以有机构负责分发和钱包服务。','看见 central bank liability，才找央行数字货币。是否采用区块链要看具体设计。'],
        ['代币钱包','稳定币','私人发行机构','store','按约兑付','店家先同意接受某种私人发行的稳定币，双方约好按多少枚结账。','你的稳定币余额减少，商家收到这笔稳定币。若商家要换现金，还需另走兑换流程。','本例由一家私人机构发行，持有人按约定条件申请兑回。价格盯住法币，也不会因此改变发行人。','看到 merchant consent，想想店家愿意收与是否具有法偿地位的区别。'],
        ['比特币钱包','BTC','比特币协议','blocks','按规则产生','你用钱包签名，发出一笔支付给商家的交易。','交易把约定数量的比特币付给商家。20 元是标价，商家收到的是比特币。','新币按网络规则产生。市场报价会上下浮动，协议没有许诺按固定的法币价格兑回。','题目若同时写了区块链和价值转移，仍要问是否有稳定目标。BTC 的设计没有固定法币目标价。']
      ][v];
      const [app,asset,issuer,ico,promise,a,b,c,last]=x, cost=v<2?'20 元':'价值 20 元';
      return [
        [path3([['alice','你','确认付款'],['screen',app,'发出指令'],['cup','奶茶店','标价 20 元']],['操作','支付'],1),'先把手机当成工具',a,'怎么付？用'+app+'。'],
        [path3([['wallet','你的钱包',asset],['exchange','转移的资产',cost],['store','店家收到',asset]],['扣减','增加'],1),'看实际减少了哪种余额',b,'付的是什么？'+asset+'。'],
        [path3([[ico,issuer,promise],['wallet','付款资产',asset],['screen','操作入口',app]],['来源','使用'],0),'沿着付款资产追到来源',c,'资产来源与操作入口要分开看。'],
        [chips(['操作入口','付款资产','资产来源'],[app,asset,issuer],2),'换一种付款方式对比',last,'三问　怎么付？付什么？谁发行或按什么规则产生？']
      ]
    },
    quiz:['某商业银行的钱包支持一种由央行直接发行的数字货币。只看这次付款用的货币，应归为哪一类？',['银行存款','CBDC','私人稳定币'],1,['提供钱包服务的银行不一定是这笔钱的发行者。','央行发行是关键。换一个钱包服务商，货币的发行者仍然相同。','题目已经说明发行方是央行。']]
  });

  function shareGrid(n,total,rent){
    return `<div class="bas-shares"><div class="bas-grid" role="img" aria-label="100 份租金权中，你占 ${n} 份">${Array.from({length:100},(_,i)=>`<i class="${i<n?'bas-mine':''}"></i>`).join('')}</div><div class="bas-rentnotes"><b>每格 1 份租金权</b><span>蓝色 · 你有 ${n} 份</span><span>浅色 · 其他人 ${100-n} 份</span><strong>${rent?'分得 '+total+' 元':'你占 '+n+'%'}</strong></div></div>`
  }
  add({
    sid:'s2-2',id:'rent',name:'租金权拆成份',
    title:'买到房租代币，能搬进房子吗？',
    intro:'假设合同只分配一间公寓今年实际收到的净租金。把收租的权利等分成 100 份，每份对应一枚可转让的代币，按约定日期的持有记录分配。',
    options:['你持有 1 份','你持有 12 份','持有 12 份但租金减半'],
    labels:['找权利','数份额','分现金','核证据'],
    frames:v=>{
      const n=v?12:1, rent=v===2?6000:12000, per=rent/100, dist=per*n;
      const fmt=x=>x.toLocaleString('en-US');
      return [
        [path3([['house','一间公寓','房主保留产权'],['file','合同约定','今年的净租金'],['ticket','100 枚代币','每枚占 1%']],['约定','拆分'],1),'先读合同里允许你主张什么','你能参与分配约定的净租金。住进去、出售公寓或分享未来房价涨幅，都没有写进这份合同。','底层资产是公寓，这里被拆分的是一年租金收益权。'],
        [shareGrid(n,'',false),'按登记日的持有量数格子','每一格代表相同的一份权利。蓝色格子是你在分配登记日持有的份额。即使房子只有一间，租金收益也可以等分。',n+' ÷ 100 = '+n+'%'],
        [shareGrid(n,fmt(dist),true),'按实际收到的钱分配','今年实际收到的净租金是 '+fmt(rent)+' 元。先除以 100，得每份 '+per+' 元。再乘你的 '+n+' 份。',fmt(rent)+' ÷ 100 × '+n+' = '+fmt(dist)+' 元'],
        [path3([['file','合同','能分哪笔钱'],['book','持有记录',n+' 份'],['receipt','收款记录',fmt(rent)+' 元']],['核实','对账'],2),'三份证据各管一件事','链上持有记录能说明谁持有代币。合同写明能分哪些钱，收款凭证说明实际收到了多少。切换后两个情景，看看份数相同，分到的钱为什么变了。','分得金额 = 实收净租金 × 持有比例']
      ]
    },
    quiz:['换到讲义中的房产案例。分配权共 10,000 份，你持有 25 份，实收净租金 120 万港元。按相同规则能分多少？',['3,000 港元','30,000 港元','25 间房的使用权'],0,['每份 1,200,000 ÷ 10,000 = 120 港元，25 份共 3,000 港元。','25 ÷ 10,000 = 0.25%，注意百分号前的小数点。','份额只对应净租金，不能据此主张居住权。']]
  });

  add({
    sid:'s2-3',id:'carbon',name:'碳配额和碳信用',
    title:'剩余的排放配额和项目碳信用，分别从哪里来？',
    intro:'先跟一家工厂算配额，再跟一张项目证书走到注销。下面是两个独立例子，各用自己的登记规则。',
    options:['合规市场 · 配额','自愿市场 · 信用'],
    labels:['看来源','看记录','看转移','能再用吗'],
    frames:v=>v?[
      [path3([['leaf','碳移除项目','记录成果'],['check','第三方','核证数量'],['file','登记册','一张证书']],['核证','登记'],2),'项目先有经核证的成果','在课堂的碳移除案例中，项目完成了移除，经过核证后登记证书。跟着这一单位走，看看它在哪里可以转让。','碳信用对应经核证的减排或移除成果。'],
      [path3([['file','链下证书','限制流通'],['gear','桥接登记','建立对应关系'],['ticket','链上代币','TCO2']],['锁定','生成'],1),'换成链上记录，原件要同步锁定','如果链下证书还能独立交易，同一份成果就可能卖给两个人。本例把链下记录和链上代币对应起来。','换了一种持有方式，同一份成果仍只有一份。'],
      [path3([['ticket','池代币','交回给池子'],['exchange','碳池','挑出项目信用'],['leaf','项目代币','取出 TCO2']],['交回','取出'],2),'从池中取出叫 redeem','符合要求的信用可入池，持有人获得池代币。现在用池代币换回一种项目信用，它仍在链上，尚未被最终使用。','redeem 是从池中取出项目代币。'],
      [chips(['取出','转回链下','最终注销'],['redeem','detokenize','retire'],2),'最后两个动作要分开','取出后，若按流程收回链上表示并转回链下登记，叫 detokenize。若将信用用于声明相应环境效益并最终注销，叫 retire。二者是不同处理方式。','一旦注销，这一单位就不能再次出售或重复申报。']
    ]:[
      [path3([['book','制度分配','100 单位'],['factory','甲工厂','排放许可'],['receipt','年末核对','实际排放']],['分配','核算'],1),'先给出能排多少的许可','在简化的配额交易题里，甲工厂分到 100 单位配额。年末按实际排放提交对应数量的配额。','1 单位配额对应题设里的 1 单位排放。'],
      ['<div class="bas-rail" role="img" aria-label="100 单位配额，80 单位用于履约，剩余 20"><div style="width:80%"><b>需提交</b><span>80</span></div><div style="width:20%"><b>剩余</b><span>20</span></div></div>','用实际排放量对账','甲实际排了 80 单位，先留够需要提交的 80 单位。题设允许转让余量，所以还有 20 单位可卖。','100 − 80 = 20 单位剩余配额'],
      [path3([['factory','甲工厂','剩余 20'],['ticket','转让配额','20 单位'],['factory','乙工厂','缺少 20']],['卖出','买入'],1),'换到缺配额的乙工厂','乙也分到 100 单位，却排放了 120 单位。乙买来甲剩下的 20 单位，正好够履约。','乙持有的配额 = 100 + 20 = 120'],
      [bars([['甲提交',80,'80 单位'],['乙提交',120,'120 单位']],120),'卖出去的部分不能再归甲使用','甲交 80，乙交 120，总量仍然是最初的 200 单位。现在切换到「自愿市场」，看一份项目信用如何产生和注销。','80 + 120 = 200，转让只改变分配。']
    ],
    quiz:['小林把池代币交回碳池，取出了项目代币。仅凭这一步，能说对应信用已经最终注销吗？',['能，已经退出池子','不能，还要核对 retire 记录','能，代币可以转让'],1,['离开池子说明取出成功，信用仍可能继续流通。','redeem 证明取出，retire 才表示最终注销。','可以继续转让的信用尚未被最终注销。']]
  });
}

})();
(()=>{
{
  function coverageStrip(value){
    const n=value/10,diff=value-100;
    const blocks=(length,y,c)=>Array.from({length:18},(_,i)=>`<rect x="${48+14.5*i}" y="${y}" width="12.6" height="19" rx="2.5" fill="${i<length?(i>=10?'#24977f':c):'#e5ecf6'}" />`).join('');
    return `<div class="bas-picture"><svg class="t-graphic" viewBox="0 0 320 134" role="img" aria-label="每格 10 美元，抵押品 ${value} 美元，欠款 100 美元。">
      <g font-size="12.8" font-weight="560" fill="#27496f">
        <text x="48" y="16">每格 10 美元</text>
        <text x="199" y="16" fill="#6a5260">欠款到这条线</text>
        <text x="6" y="48">抵押</text><text x="6" y="84">欠款</text>
        ${blocks(n,34,'#4679d9')}${blocks(10,70,'#8193ae')}
        <path d="M192 6V97" stroke="#975319" stroke-width="1.4" stroke-dasharray="3 2"/>
        <rect x="45" y="100" width="264" height="30" rx="7" fill="${diff>0?'#d9f5ed':'#ffeddf'}"/>
        <text x="177" y="120" text-anchor="middle" fill="${diff>0?'#146756':'#954716'}">${value} − 100 = ${diff<0?'−':''}${Math.abs(diff)} 美元　${diff>0?'有余量':'有缺口'}</text>
      </g></svg></div>`;
  }
  add({
    sid:'s1-5',id:'ratio',name:'抵押率正反算',
    title:'押了 3 枚币，币一枚没丢，为什么抵押率会变？',
    intro:'你把 3 枚币锁进合约，每枚值 50 美元，借到价值 100 美元的稳定币。假设欠款始终是 100 美元，暂时不计利息，也不执行清算。',
    options:['单价跌 20%','单价跌 40%','单价涨 20%'],
    labels:['先换单位','算原比例','改变单价','反推额度'],
    frames:v=>{
      const unit=[40,30,60][v],now=unit*3,max=now/1.5,change=['下跌 20%，还剩原来的 80%','下跌 40%，还剩原来的 60%','上涨 20%，变为原来的 120%'][v];
      return [
       [path3([['coin','抵押币','3 枚'],['chart','每枚价格','50 美元'],['vault','抵押总值','150 美元']],['查价','相乘'],2),'先把币和欠款都写成美元','3 枚是数量，100 美元是金额，不能直接相除。每枚值 50 美元，先把 3 枚折算成钱。','3 枚 × 50 美元/枚 = 150 美元'],
       [coverageStrip(150),'每欠 1 美元，押了多少钱？','上排有 15 格，下排欠了 10 格。抵押率（CR）用上排除以下排。结果 1.5 表示每欠 1 美元，就押了价值 1.50 美元的币。','抵押率 = 抵押总值 ÷ 欠款 × 100% = 150 ÷ 100 × 100% = 150%'],
       [coverageStrip(now),'动了上排，下排仍是 10 格','单价'+change+'，所以每枚现在值 '+unit+' 美元。'+(v===0?'从 150% 降至 120%，相差 30 个百分点。20% 是单价的相对跌幅。':v===1?'上排只有 9 格，比欠款少 1 格，按这个价格所有抵押品合计还差 10 美元。':'多出来的 8 格代表抵押品价值比欠款高 80 美元。') ,'3 × '+unit+' = '+now+' 美元。抵押率 = '+now+' ÷ 100 × 100% = '+now+'%'],
       [bars([['借款上限',max,max+' 美元'],['已借金额',100,'100 美元']],120),'换个问法，最多能借多少？','设借款要求至少抵押 150%，即每借 1 美元要押 1.50 美元。用现在的抵押总值除以 1.5，算出允许的总借款。'+(max>100?'已有 100 美元欠款，所以还能借 '+(max-100)+' 美元。':'已有欠款超过这个上限，不能再借。是否触发清算要另看清算线。'),'总借款上限 = '+now+' ÷ 1.5 = '+max+' 美元']
      ]
    },
    quiz:['换一道反推题。想借 200 美元，最低抵押率 150%，抵押币每枚 25 美元。至少要押多少枚？',['8 枚','12 枚','300 枚'],1,['8 枚只值 200 美元，抵押率只有 100%。','200 × 1.5 = 300 美元。每枚 25 美元，300 ÷ 25 = 12 枚。','300 是所需的美元金额，还要除以每枚单价。']],
    numeric:[12,'枚','先求抵押总值。200 × 1.5 = 300 美元。再换成枚数，300 ÷ 25 = 12 枚。','先按每借 1 美元要押 1.5 美元算出金额，再除以每枚 25 美元。']
  });

  function mandateForm(signed,recipient,amount,show){
    const lines=[['收款钱包',signed?'钱包 A':'未指定',recipient,signed&&recipient==='钱包 A'],['单笔金额',signed?'最多 50 元':'未设授权',amount+' 元',signed&&amount<=50]];
    return `<div class="bas-picture"><svg class="t-graphic" viewBox="0 0 320 130" role="img" aria-label="授权记录${signed?'允许钱包 A 每笔最多扣款 50 元':'为空'}，${show?recipient+' 申请扣 '+amount+' 元':'等待本次申请'}。">
      <rect x="7" y="4" width="306" height="122" rx="8" fill="#fff" stroke="#cfdef3"/>
      <path d="M8 12Q8 5 15 5H305Q312 5 312 12V41H8Z" fill="#e3edfe"/>
      <path d="M86 5V126M194 5V126M7 41H313M7 83H313" stroke="#cfdef3"/>
      <g text-anchor="middle" font-weight="580" font-size="13" fill="#284b7b">
        <text x="46" y="28">核对项</text><text x="140" y="28">你的授权</text><text x="253" y="28">本次申请</text>
        ${lines.map(([label,val,request,ok],i)=>`<text x="46" y="${67+42*i}">${label}</text><text x="140" y="${67+42*i}">${val}</text>
          <rect x="202" y="${48+42*i}" rx="6" width="103" height="28" fill="${show?(ok?'#ddf6eb':'#ffeddf'):'#f3f6fc'}"/>
          <text x="253.5" y="${67+42*i}" fill="${show?(ok?'#126750':'#934610'):'#657897'}">${show?(ok?'✓ ':'× ')+request:'待申请'}</text>`).join('')}
      </g></svg></div>`;
  }
  add({
    sid:'s2-4',id:'bridge',name:'认证与扣款授权',
    title:'银行已确认是你本人，钱包就能从账户里扣钱吗？',
    intro:'把课堂里的电子直接付款授权（eDDA）简化成一张扣款单。你的银行账户有 200 元。假设只检查有没有授权、收款钱包和单笔上限，其余条件都满足。',
    options:['只登录未授权','申请扣 40 元','申请扣 60 元','换成钱包 B'],
    labels:['认证本人','读授权单','核对申请','查余额'],
    frames:v=>{
      const signed=v!==0,recipient=v===3?'钱包 B':'钱包 A',amount=v===2?60:40,ok=v===1,after=ok?160:200;
      return [
        [path3([['alice','小林','账户本人'],['key','核验身份','认证成功'],['bank','银行账户','200 元']],['登录','查余额'],1),'认证只回答「你是谁」','小林通过银行的身份核验。这里确认了操作者是本人，还要单独查小林有没有同意别人扣款。','Authentication = 认证身份'],
        [mandateForm(signed,recipient,amount,false),'授权要写清「谁能做什么」',signed?'小林允许钱包 A 从账户扣款，每笔最多 50 元。授权单规定了对象和上限，签完单还没有发生扣款。':'小林仅登录查看余额，没有同意钱包扣款。银行查不到授权记录。','Authorization = 授权操作'],
        [mandateForm(signed,recipient,amount,true),'把本次申请和授权单逐行对照',['钱包 A 申请扣 40 元。没有授权记录，金额再小也不能按这条规则扣。','钱包 A 正是被允许的收款方，40 元也没超过 50 元。两项都符合。','钱包 A 符合，但 60 元超过单笔上限。该笔整体拒绝，不会自动改成扣 50 元。','40 元在限额内，但授权单上写的是钱包 A。钱包 B 不能借用 A 的权限。'][v],ok?'对象匹配，金额在限额内，允许扣款。':'缺少有效授权或申请超出范围，拒绝扣款。'],
        [bars([['原余额',200,'200 元'],['新余额',after,after+' 元']],200),ok?'申请通过后才发生扣款':'扣款未获准，账户余额不动','切换上面的条件，比较同一个人登录后，哪一次钱真的减少了。读到合约里的 approve（授权额度）时，也先找两个信息，谁能用、最多能用多少。',ok?'200 − 40 = 160 元':'200 − 0 = 200 元']
      ]
    },
    quiz:['小林通过了身份核验，只授权钱包 A 单笔最多扣 50 元。钱包 B 申请扣 10 元，按本例会怎样？',['金额小，允许扣款','身份认证失败','已认证，但这笔未获授权'],2,['金额合适还要核对收款人，B 没出现在授权单上。','题目说小林已经通过身份核验，问题出在扣款权限。','登录的是本人，但 B 没有获得这项权限。']]
  });
}

})();
(()=>{

function tx(v,step){
 const amounts=[4,6,9],active=[[4,9],[6,9],[4,6]][v],sum=active[0]+active[1],ok=v!==2;
 const result=step===3&&ok;
 const parts=step===1?[['付给商家','11'],['预留费用','0.1']]:[['商家','11'],['找给自己',ok?(sum-11.1).toFixed(1):'不够'],['手续费','0.1']];
 return `<div class="own-tx"><div>${amounts.map(x=>`<b class="${active.includes(x)?'chosen':''}">${active.includes(x)?(result?'已用':'选中'):'未选'}　${x}</b>`).join('')}</div><div><span>${ok||step<2?'输入':'不足'}</span><strong>${sum} ${!ok&&step>=2?'×':'→'}</strong></div><div>${step===0?'<b>目标付款 11</b>':parts.map(([n,p])=>`<b class="${!ok&&step>=2?'denied':result?'issued':''}">${n}　${p}</b>`).join('')}</div></div>`
}
add({sid:'s3-5',id:'utxo',name:'选输入与找零',title:'有 4、6、9 三张票，付 11 后哪里找零？',
 intro:'把未花费的交易输出（UTXO）想成面额固定的票。选中的旧票要整张用掉，多余部分另开新票给自己。本题费用固定 0.1，单位相同。',
 options:['用 4 和 9','用 6 和 9','用 4 和 6'],labels:['选旧票','留费用','算找零','数新票'],
 frames:v=>{
  const sum=[13,15,10][v],ok=v!==2,remain=19-sum,change=(sum-11.1).toFixed(1);
  return [
   [tx(v,0),'先圈出本次要用的票','钱包显示的总额是 19。做这笔交易时，先只把左边蓝色的两张加起来。未选的 '+remain+' 仍然可以留到下次。', ['4 + 9 = 13','6 + 9 = 15','4 + 6 = 10'][v]],
   [tx(v,1),'付给商家的金额之外，还要留手续费','本例要让商家收到完整的 11。手续费是输入总额减去全部输出总额的差额，图中为了核算单独列出。','最低输入 = 11 + 0.1 = 11.1'],
   [tx(v,2),ok?'新开一张找零票':'输入不够，不能找负数',ok?'从输入总额里去掉付款和费用。即便是给自己留的钱，也需要明确写成一笔新的输出。':'这两张加起来只够 10。即使总余额足够，这组选票也付不出 11.1。换成含 9 的那一组再试。',ok?`${sum} − 11 − 0.1 = ${change}`:'10 < 11.1，还差 1.1'],
   [tx(v,3),ok?'只数你还能花的两张':'这组交易没有生效',ok?`未选的 ${remain} 加找零 ${change}，你还剩 7.9。商家收到 11。两张绿票是输出，手续费不另开成第三张给你或商家的票。`:'没有旧票被消耗，也没有新输出产生。图右边只是未能实现的计划。',ok?`${remain} + ${change} = 7.9　核对 7.9 + 11 + 0.1 = 19`:'你手上还是 4、6、9 三张票']
  ]},quiz:['改成用 10 和 5 两张票，给商家 12，预留费用 0.01。另开给自己的找零票面额是多少？',[],0,[]],
 numeric:[2.99,'单位','两张输入共 15，减去商家的 12，再减费用 0.01，找零是 2.99。','只算被选为输入的两张，减掉付款后，还要扣掉费用。']});

const aging=(a,b)=>`<div class="own-age"><div><span>0 天</span><span>30 天</span><span>90 天</span></div>${[a,b].map((x,i)=>`<div><i style="width:${x}%;background:${x<30?'#d6832b':'#3370df'}"></i><b>${'AB'[i]} · ${x} 天</b></div>`).join('')}</div>`;
add({sid:'s4-1',id:'age',name:'币龄与门槛',title:'明明存了 200 币天，为什么一分都没计入？',
 intro:'只按这道早期 PoS 课堂题计算。A 有 10 枚，B 有 20 枚。每批先看持有天数，未满 30 天不计，满 30 天则整段计入，最多计 90 天。',
 options:['10 天和 5 天','100 天和 35 天','30 天和 29 天'],labels:['原始天数','过门槛','看封顶','乘数量'],
 frames:v=>{
  const [a,b]=[[10,5],[100,35],[30,29]][v],c=a>=30?a:0,d=b>=30?b:0,f=Math.min(90,c),g=Math.min(90,d);
  return [
  [aging(a,b),'先观察两批各放了多久','币天是数量乘天数。1 枚放 10 天、10 枚各放 1 天，原始币天都等于 10。先算不加限制的数。',`10 × ${a} + 20 × ${b} = ${10*a+20*b} 币天`],
  [aging(c,d),'每批各自判断是否满 30 天','分别看 A 和 B。未满门槛的批次暂时记为 0，不能把两批的天数先相加再过门槛。',`A 计 ${c} 天　B 计 ${d} 天`],
  [aging(f,g),'超过 90 天的部分不用算','只截去高于 90 天的部分。刚满 30 天会计完整 30 天。切换上面的条件，可以直接比较临界值。',`A 计 ${f} 天　B 计 ${g} 天`],
  [bars([['A · 10 枚',10*f,10*f+' 币天'],['B · 20 枚',20*g,20*g+' 币天']],Math.max(10*f,20*g)),'把合格的天数乘回各自数量','这是题设下计入的币龄。先前算出的原始币天，只是还没套用门槛时的数。不同 PoS 机制的规则可能不同。',`10 × ${f} + 20 × ${g} = ${money(10*f+20*g)} 币天`]
  ]},quiz:['按同一规则，2 枚放了 120 天，另有 5 枚放了 29 天。共计多少币天？',[],0,[]],
 numeric:[180,'币天','第一批的 120 天封顶为 90 天，第二批不足 30 天。2 × 90 + 5 × 0 = 180。','检查一批是否超过封顶，另一批有没有达到门槛。']});

add({sid:'s5-4',id:'storage',name:'读写合约变量',title:'Alice 存下 7，Bob 打开同一份合约会读到什么？',
 intro:'想象教室里只有一块公用白板。下面把讲义里的 SimpleStorage 简写为 3 行。高亮处是这一步要读的代码，最下方显示白板上的数。',
 options:['Bob 只看','Bob 改成 9','Bob 另开合约'],labels:['找变量','写入 7','换人','读结果'],
 frames:v=>{
  const code=(k,n,a='A')=>codeView(['uint256 public storedData;','function set(uint256 x) public { storedData = x; }','function get() public view returns (uint256) { return storedData; }'],k,'合约 '+a+'　·　storedData = '+n);
  return [
   [code(0,0),'先找到能留下来的数','storedData 是存在合约里的变量，名字由程序员取。uint256 表示非负整数，刚部署时默认是 0。这里没有按用户名分格子。','部署合约 A → 白板 A 记着 0'],
   [code(1,7),'把参数代进去，再从右往左读等号','Alice 发起 set(7) 并成功执行。这一次 x 就代表 7。单个等号是把右边的值写到左边，用两个等号 == 才是在比较相等。','storedData = x　→　storedData = 7'],
   [path3([['alice','Alice','写过 A'],['book','合约 A',v===1?'9':'7'],[v===2?'book':'bob',v===2?'新合约 B':'Bob',v===2?'0':v?'写入 9':'只读 A']],['set(7)',v===2?'对照':v?'被改写':'供读取'],2),['同一块白板，换个人来看','Bob 又写了一个数','另开一块白板'][v],['换人不会清空变量。Bob 仍向原来的合约 A 查询。','这个示例的 set 函数没有限制谁能写。Bob 的 set(9) 成功执行后，A 原来的 7 被覆盖。','Bob 部署了另一份相同代码。合约 B 的地址和存储都独立，初值为 0，A 仍记着 7。'][v]],
   [code(2,[7,9,0][v],v===2?'B':'A'),'读到的是目标合约此刻的值','get() 里的 return 表示返回结果。view 表示函数不修改状态。如果要按地址分别记数，可以用 mapping，让不同地址对应不同格子。',`Bob 查询合约 ${v===2?'B':'A'} → ${[7,9,0][v]}`]
  ]},quiz:['同一份合约。Alice 成功执行 set(4)，Bob 随后成功执行 set(2)，Alice 再调用 get()。返回什么？',['4','2','6'],1,['这是共用变量，后写的值会覆盖前值。','最后一次成功写入的是 2，读取人换成 Alice 也一样。','这里是赋值，没有把两个数累加。']]});

add({sid:'s6-2',id:'foundry',name:'工具分工与选链',title:'测试显示通过，为什么在本地还读不到 7？',
 intro:'沿用 5.4 的白板。Forge 像排练和部署的工具，Anvil 在本机开一条练习链，Cast 用来向指定的链发出读写请求。这里仅模拟结果，无需装软件。',
 options:['部署并写入','只跑了测试','查到另一条链'],labels:['开练习链','跑测试','做部署','查结果'],
 frames:v=>[
  [path3([['terminal','Anvil','启动'],['blocks','练习链 A','已运行'],['file','目标合约','还没有']],['创建','检查'],0),'先有地方记数据','Anvil 在本机提供一个开发节点。你可以把它理解成新开的练习本，合约和余额等状态都要看具体是哪一本。','anvil　→　练习链 A 就绪'],
  [codeView(['forge test','[PASS] test_setAndGet()'],1,'课堂示意输出 · 测试环境读到 7'),'测试里读到 7，练习链还没有','Forge 在这条独立测试里创建合约、写入 7，并核对读回的是 7。测试通过说明这条检查成立，测试中的部署不会自动留在 Anvil 上。','测试环境有记录　练习链 A 尚无目标合约'],
  [path3([['gear','Forge',v===1?'停在测试':'执行部署'],['blocks','练习链 A',v===1?'无合约':'已有合约'],['book','合约存储',v===1?'无记录':'写入 7']],[v===1?'未部署':'广播成功',v===1?'未写入':'set(7)'],1),v===1?'少了部署这一步':'把程序和数据真正写到练习链上',v===1?'测试结束后没有广播部署交易，目标合约还不存在。':'假设部署脚本通过 Forge 广播到 A，并且部署和 set(7) 两笔操作都成功。记下这份合约的地址。','要查同一份状态，记住链和合约地址'],
  [path3([['terminal','Cast','查询 get()'],['blocks',v===2?'另一条链 B':'练习链 A','目标地址'],['screen','查询结果',v?'无有效返回':'7']],['指定节点','读回'],2),['查对了地方','地址处没有部署代码','地址一样，链选错了'][v],['用 cast call 查询链 A 上已部署的合约，能读回 7。','指定地址上没有合约，当然没有可解码的 get() 结果。不能据此填 0。','假设链 B 的相同地址没有合约。先看连接的节点指向哪条链，再看部署地址，最后检查写入是否成功。'][v],'排查顺序　网络 → 目标地址 → 写入是否成功']
 ],quiz:['已经部署好合约。只想查余额，不希望留下新交易，应该选哪一个？',['forge test','cast call','cast send'],1,['测试运行在测试环境，题目要查目标链上现有状态。','cast call 向节点请求模拟调用，读取结果，不持久写入。','cast send 用来发送交易。']]});

const cash=(a,b,c,sub)=>`<div class="own-cash">${[['vault','金库',a],['queue','队列',b],['alice','Alice',c]].map(([ico,n,m])=>`<div>${pic(ico)}<b>${n} · ${m}</b></div>`).join('')}</div><div class="own-strip">${[a,b,c].map(n=>`<i style="width:${100*n/960}%"></i>`).join('')}</div><div class="own-caption">${sub}</div>`;
add({sid:'s10-4',id:'audit',name:'960 USDC 对账',title:'跟着 960 USDC 走一遍，为什么付得出 375 仍可能有缺口？',
 intro:'只追踪 Alice 一人的钱。没有其他资产或投资收益。图中蓝色是金库现金，紫色是队列现金，绿色是 Alice 手里的现金。每份报告净值 NAV 可以变，现金总数一直是 960。',
 options:['等待时升至 1.40','维持在 1.25','回落到 1.20'],labels:['申购','排队','调净值','结算','领取'],
 frames:v=>{
  const nav=[1.4,1.25,1.2][v],value=500*nav,code=800*nav,owed=value+375;
  return [
   [cash(960,0,0,'Alice 拿到 800 份 tBILL'),'第一步，现金换成份额','Alice 交出全部 960，按每份 1.20 买基金。此时现金到了金库，她手里换成基金份额。','960 ÷ 1.20 = 800 份'],
   [cash(960,0,0,'Alice 留 500 份　·　队列暂存 300 份'),'第二步，换成一张写定金额的票','净值到 1.25 时，她把 300 份交给赎回队列。她拿到一张将来领 375 的票，钱还没动，队列里的 300 份还没销毁。','800 − 300 = 500 份　300 × 1.25 = 375 USDC'],
   [bars([['按全部份额算',code,money(code)],['手中份额加票',owed,money(owed)],['实际资产',960,'960']],1120),'第三步，先看题目让你算哪一种值',`每份现在报 ${nav.toFixed(2)}。函数 totalClaimValue() 仍把 800 份全按新价算，得 ${money(code)}。但 Alice 的 300 份已锁价，只能把手里 500 份按新价估，再加票面 375。`,`500 × ${nav.toFixed(2)} + 375 = ${money(owed)}　与函数结果相差 ${Math.abs(code-owed)}`],
   [cash(585,375,0,'烧掉 300 份　·　Alice 可领 375，到账 0'),'第四步，结算把钱拨给队列','假设权限和预算都足够。队列拿到 375，登记给 Alice 领取，并销毁代管的 300 份。这时钱在队列里。','金库 960 − 375 = 585　总份额 800 − 300 = 500'],
   [cash(585,0,375,'Alice 还持有 500 份　·　这张票已领完'),'第五步，领取后再核对剩下的承诺',`队列把 375 付给 Alice，可领额归零。还剩 500 份，按报告价格值 ${value}，金库只有 585。按题设没有其他资产，差 ${value-585}。即便价格回到 1.20，已锁价的 375 也不会改。`,`500 × ${nav.toFixed(2)} − 585 = ${value-585} USDC　核对现金 585 + 375 = 960`]
  ]},quiz:['再换一题。金库原有 1,000 USDC，已付清 200 份，每份锁价 1.10。仍有 800 份，报告净值 1.20，没有其他资产。相对报告估值还差多少？',[],0,[]],
 numeric:[180,'USDC','先付 200 × 1.10 = 220，金库剩 780。剩余份额估值 800 × 1.20 = 960，相差 960 − 780 = 180。','先从 1,000 里扣掉按锁价付出的现金，再用剩余份额的当前估值减去剩余现金。']});


})();
(()=>{

// 课件第 4 讲，第 16 页。所有输入都是纸笔示例。
(()=>{
 const c=['#285fc7','#15775e','#8d5409','#586b87','#a83d36'];
 const bg=['#e6efff','#ddf6ed','#fff0d3','#eef2f8','#ffebe7'];
 const textAt=(x,y,str,i=3,size=14,w=550)=>`<text x="${x}" y="${y}" fill="${c[i]}" font-size="${size}" font-weight="${w}" text-anchor="middle">${str}</text>`;
 const box=(x,y,w,h,i=3,r=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${bg[i]}"/>`;
 const panel=(title,h,body)=>`<svg class="t-graphic" role="img" aria-label="${title}" viewBox="0 0 400 ${h}" width="100%" style="display:block;max-width:535px;margin:0 auto">${body}</svg>`;
 const arrow=(x1,y1,x2,y2,i=3)=>`<path d="M${x1} ${y1} V${(y2+y1)/2} H${x2} V${y2-4}" stroke="${c[i]}" stroke-width="1.8" fill="none"/><path d="M${x2-4.5} ${y2-6}h9l-4.5 7Z" fill="${c[i]}"/>`;
 const group=(x,y,w,note,line,i)=>box(x,y,w,53,i)+textAt(x+w/2,y+21,note,i,14)+textAt(x+w/2,y+42,line,i,15,650);
 const toy='011011010101100110'+'01';
 const groups=toy.match(/.{4}/g);
 const rows=groups.map(s=>parseInt(s,2));
 const toyWords='angry badman cathy daddy flying highest ice jelly john mother mutual opposite payment quit rabbit zebra'.split(' ');
 function bitsPicture(split){
  const cells=[...toy].map((bit,i)=>{
   const left=5+i*18+Math.floor(i/4)*7.5,k=i>17?2:0;
   return box(left,44,17,29,k,3)+textAt(left+8.5,64,bit,k,16,640)
  }).join('');
  const top=box(5,10,260,25,0)+textAt(135,28,'原来的 18 位',0,15)+box(275,10,120,25,2)+textAt(335,28,'末尾补 01',2,15);
  const footer=split?groups.map((s,i)=>{
   const x=5+i*79.5;
   return `<path d="M${x} 78v6h71v-6" stroke="#8faad9" fill="none" stroke-width="1.4"/>`+textAt(x+35.5,104,'第 '+(i+1)+' 组',3,14)
  }).join(''):textAt(200,102,'蓝色 18 位 ＋ 黄色 2 位 ＝ 20 位',3,15);
  return panel('原始18位后面附加校验值01，得到20位',115,top+cells+footer);
 }
 function weightPicture(){
  const tags=[8,4,2,1].map((w,i)=>{
   const x=9+i*77,isOne=groups[0][i]==='1',k=isOne?0:3;
   return box(x,9,72,78,k)+textAt(x+36,29,'值 '+w,k)+textAt(x+36,55,groups[0][i],k,22,700)+textAt(x+36,77,isOne?'取 '+w:'取 0',k)
  }).join('');
  return panel('第一组 0110 的位权是 8、4、2、1，只相加 4 和 2 得到 6',112,tags+textAt(329,54,'=',3,18)+box(343,23,48,50,1)+textAt(367,56,'6',1,23,680)+textAt(200,107,'从左到右，哪一位是 1，就取它上面的值',3,14))
 }
 function standardBits(ent,cs,groupsOn){
  const n=(ent+cs)/11,cols=n===21?7:6,width=376/cols;
  const squares=Array.from({length:n},(_,i)=>{
   const x=12+(i%cols)*width,y=40+Math.floor(i/cols)*36;
   const position=i===n-1?2:0;
   return box(x,y,width-4,29,position)+textAt(x+(width-4)/2,y+20,groupsOn?'#'+(i+1):'11',position,15)
  }).join('');
  const tail=40+Math.ceil(n/cols)*36+13;
  return panel('每个框占11位，最后一个框包含校验位',tail+10,textAt(200,25,groupsOn?'每框对应一个词，框内是词序':'每框 11 位，数一数共有多少框',0,16)+squares+textAt(200,tail,'末框含 '+(11-cs)+' 位原始数据 ＋ '+cs+' 位校验',2,15))
 }
 add({
  sid:'s5-2',id:'bits',name:'助记词分组',title:'一串 0 和 1，为什么能变成五个词？',
  intro:'先做 Lecture 4 第 16 页的缩小版，学会按编号查词。再切到标准词表，看看一个词要用多少位。这里用的都是课堂数字。',
  options:['词表 16 词','标准 · 224 位','标准 · 128 位'],labels:['加校验','分小组','读编号','核对词数'],
  frames:(v)=>{
   if(!v)return [
    [bitsPicture(false),'先把两位补在最右边','每个 0 或 1 占一位。题目给了 18 位原始数据，还给了校验位 01。把它接到末尾，原来的 18 位保持不动。校验位是用来发现部分抄写错误的。','18 + 2 = 20 位'],
    [bitsPicture(true),'四位能表示 16 个编号','每位有两种选择，四位能表示 0000 到 1111，共 16 种，正好对上这份词表。最后一组是原串末尾的 10 加上刚才补的 01。','2 × 2 × 2 × 2 = 16　｜　20 ÷ 4 = 5 组'],
    [weightPicture(),'先把第一组 0110 读成数字','从右往左，每个位置的值依次翻倍，分别是 1、2、4、8。第一组中间两位为 1，所以留下 4 和 2。第二组 1101 则留下 8、4 和 1。','0110 → 4 + 2 = 6　｜　1101 → 8 + 4 + 1 = 13'],
    [`<div class="t-lookup" aria-label="从四位编号到课件单词">${rows.map((i,k)=>`<div><samp>${groups[k]}</samp><b>${i}</b><span>${toyWords[i]}</span></div>`).join('')}</div>`,'按编号查课件小词表','依次看四位数字、十进制编号和单词。词表从 0 开始，所以编号 6 是第七个词 ice。后两组都是 1001，都对应 8 + 1 = 9，mother 会出现两次。词表允许重复取词。','5 组 → 5 个词。切到「标准 · 224 位」再练一次。']
   ];
   const ent=v===1?224:128,cs=ent/32,total=ent+cs,n=total/11;
   return [
    [chips(['原始位','校验位','合计'],[String(ent),String(cs),String(total)],1),'标准题要先算出校验长度','标准 BIP-39 题给出原始随机位数，也叫熵。把它除以 32 得到校验位数，再把这几位接到末尾。',`${ent} ÷ 32 = ${cs}　｜　${ent} + ${cs} = ${total} 位`],
    [standardBits(ent,cs,false),'词表变大，每一组也变宽','标准词表有 2,048 个词。10 位只有 1,024 种组合，再加一位就翻倍成 2,048 种。因此每组切 11 位。','2¹¹ = 2,048　｜　编号 0 到 2,047'],
    [chips(['二进制','编号','查到的词'],['…0011','3','about'],1),'举一个单独的查词例子','如果某组是 00000000011，只有最右边的 2 和 1 要加，编号就是 3。标准英文词表从 0 开始，编号 3 对应第四个词 about。','题目只给长度时，可以算词数，不能推出具体单词。'],
    [standardBits(ent,cs,true),`数完共有 ${n} 个词`,`每框 11 位，末框也恰好装满。校验位和剩余原始位合成最后一组，不会额外变成一个单词。`,`(${ent} + ${cs}) ÷ 11 = ${n} 个词`]
   ]
  },
  quiz:['标准词表，原始熵 160 位，能得到几个词？',['5 个','15 个','16 个'],1,['5 是校验位数。请把它加回原始长度。','160 ÷ 32 = 5，再算 (160 + 5) ÷ 11 = 15。','加完校验一共有 165 位，每 11 位才对应一个词。']]
 });
 function treePicture(v,show){
  const root=v===2?'乙':'甲',index=v===1?1:0;
  const left=index===0?0:3,right=index===1?0:3;
  const amount=[[70,0],[0,0]][v===2?1:0];
  const selectedColor=i=>i===index?1:3;
  const branches=[left,right].map((k,i)=>{
   const x=8+i*200,y=x+92;
   return arrow(200,58,y,87,k)+group(x,87,184,'末尾 /'+i+' · 子私钥',root+'树 · 地址 '+i,k)+(show?box(x,148,184,32,selectedColor(i))+textAt(y,170,amount[i]+' 张饭票',selectedColor(i),16,680):'')
  }).join('');
  return panel('同一路径的最后一位选择不同子账户，当前选择'+root+'树地址'+index,show?187:148,group(93,5,214,'同一段路径前缀',root+'树 · 选末尾编号',3)+branches)
 }
 add({
  sid:'s5-3',id:'keytree',name:'账户派生路径',title:'换手机后，为什么会看到余额为零？',
  intro:'第 0 章里你还留着 70 张饭票。假设这 70 张记在甲树的地址 0。现在换一台手机，同一份助记词一直保持不变，分别试试改路径或改口令。以下只用虚构标签。',
  options:['全部相同','换路径末位','换附加口令'],labels:['算种子','拆成两半','选路径','查余额'],
  frames:v=>{
   const seed=v===2?'乙':'甲',index=v===1?1:0,found=v===0;
   return [
    [path3([['book','助记词','词序不变'],['lock','附加口令',v===2?'改动一个字':'保持相同'],['seed','种子',seed+' · 512 位']],['配上','计算'],2),'先确定走进哪棵树','助记词配上可选口令，按固定算法得到 512 位种子。附加口令决定生成哪颗种子。解锁手机的密码只负责打开设备。',v===2?'口令改变 → 种子乙 → 新的一棵树':'词序、口令都一样 → 种子甲'],
    [panel('主密钥计算得到512位，左右各分256位',157,group(84,5,232,'种子'+seed+' 经一次计算','新的 512 位结果',0)+arrow(200,58,100,95)+arrow(200,58,300,95)+group(9,95,182,'左半 256 位','主私钥',0)+group(209,95,182,'右半 256 位','主链码',1)),'先计算，再把结果分成两半','根密钥算法用种子算出一串新数字。结果符合要求时，左半用作主私钥，能算出主公钥。右半叫主链码，接下来算子账户时也要用到。','512 = 256 + 256。分开的是新算出的结果。'],
    [treePicture(v,false),'路径最后的数字选中一个子账户',`派生路径就是逐层选分支的编号。固定前面的层级，最后选 ${index}。子私钥对应子公钥，子公钥再算出地址。蓝色分支是本次选择。`,`课堂示例路径　m/44'/60'/0'/0/${index}`],
    [treePicture(v,true),found?'找到了原地址，还是 70 张':'查到另一个地址，显示 0 张',found?'同一组词、同一口令、同一路径算出了原来的地址。手机向原来那条链查询余额，读到了之前的 70 张票。':v===1?'种子仍是甲。现在查询的是地址 1。回到末尾 /0，才能在这个例子里看到以前的 70 张。':'路径末尾仍是 /0，口令变化却让你走进乙树。原来的 70 张仍记在甲树的地址 0。',`查询${seed}树的地址 ${index} → ${found?70:0} 张。换手机没有发生转账。`]
   ]
  },
  quiz:['只改路径最后一位，哪一项保持相同？',['种子','选中的子私钥','查询的账户地址'],0,['种子只取决于相同的助记词和口令。路径在后面才用。','选了另一个分支，派生出的子私钥也会换。','不同分支通常对应不同地址。']]
 });


 // 第 3.1 节的同一组数字，换到合约内部看谁在调用。
 add({
  sid:'s5-5',id:'caller',name:'追踪调用者',title:'同一笔存款，为什么 msg.sender 会变？',
  intro:'沿用 3.1 的数字。Alice 有 100 枚 mUSDC，想存 25 枚。金库已有铸币权限。先看当前正在执行哪个合约，再沿箭头往回看一格。',
  options:['授权 60 枚','只授权 20 枚'],labels:['认输入','进金库','查额度','看结果'],
  frames:v=>{
   const limit=v?20:60;
   const code=['function deposit(uint256 amount) external {','  if (amount == 0) revert ZeroAmount();','  collateral.safeTransferFrom(', '    msg.sender, address(this), amount', '  );','  stable.mint(msg.sender, amount);','}'];
   return [
    [chips(['现金','允许扣','要存入'],['100',String(limit),'25'],2),'先把 25 枚换成代码里的整数','mUSDC 保留六位小数。代码里的 amount 用最小单位表示。Alice 在存款前已经授权，允许金库最多扣 '+limit+' 枚。授权当时现金仍有 100 枚。','25 × 1,000,000 = 25,000,000，写作 25e6'],
    [codeView(code,[2,3,4],'简化的 Vault.sol · 当前在金库内部'),'先看谁叫了金库','Alice 调用 deposit(25e6)。在金库内部，msg.sender 指 Alice，address(this) 指金库自己的地址。把这两个值代进高亮的代扣调用，就能读懂从谁那里扣、扣给谁。','safeTransferFrom(Alice, Vault, 25e6)'],
    [path3([['alice','Alice','存款人'],['vault','Vault','直接调用者'],['coin','mUSDC','检查授权']],['请求存入','请求代扣'],2),'再看谁叫了现金合约','来到 mUSDC 合约内部，紧挨它的上一位是金库。代币合约看到的 msg.sender 就是 Vault，收款参数也是 Vault。它要核对 Alice 给 Vault 的额度。',v?'20 < 25，代扣失败，后面的铸币语句不会执行。':'60 ≥ 25，代扣成功。新的余额是 75，剩余额度是 35。'],
    [v?chips(['Alice 现金','剩余额度','收到的券'],['100','20','0'],1):codeView(code,5,'回到 Vault.sol · sUSD 的铸币调用'),v?'没扣成钱，也没发券':'回到金库，谁会收到新券？',v?'虽然 Alice 的现金够，但授权额度少了 5 枚。存款回滚，这次存款没有改变余额和额度。之前单独完成的授权仍在。':'金库这层的 msg.sender 仍是 Alice，所以接收新券的参数是 Alice。进到 sUSD 合约内部，直接调用者是 Vault，sUSD 要检查 Vault 是否有铸币权限。',v?'100 枚现金，20 枚额度，0 张券。':'stable.mint(Alice, 25e6) → Alice 有 75 枚现金和 25 张券。']
   ]
  },
  quiz:['Bob 直接调用 Vault，Vault 又外部调用 sUSD。站在 sUSD 里，谁是 msg.sender？',['Bob','Vault','sUSD'],1,['Bob 是直接调用 Vault 的人。再沿箭头走一步。','看进入 sUSD 的最后一支箭头，发出它的是 Vault。','sUSD 是当前合约，在这一层对应 address(this)。']]
 });
 function verdict(v){
  const name=v===2?'储备不足':'金额为零',actual=v===0?'金额为零':'储备不足';
  const k=v===1?4:1;
  return panel('测试预期'+name+'，实际'+actual,144,group(8,6,184,'Forge 预期',name,0)+group(208,6,184,'合约实际',actual,0)+arrow(100,59,187,92,k)+arrow(300,59,213,92,k)+box(57,94,286,42,k)+textAt(200,121,v===1?'条件不同 · FAIL':'条件吻合 · PASS',k,18,650))
 }
 add({
  sid:'s6-4',id:'trace',name:'读懂测试结果',title:'合约报错，这条测试为什么还显示 PASS？',
  intro:'模拟 Lab 1 的 Stablecoin.t.sol。新部署的金库没有储备。先看原题，接着只改赎回金额，最后连预期错误也改掉。每次都从空金库重新开始。',
  options:['原题 · 赎回 0','只改为 1 枚','再改预期错误'],labels:['看预期','换身份','找停点','对结果'],
  frames:v=>{
   const expected=v===2?'InsufficientCollateral':'ZeroAmount',input=v?'1e6':'0';
   const test=[`vm.expectRevert(Vault.${expected}.selector);`,'vm.prank(alice);',`vault.redeem(${input});`];
   const check=['if (amount == 0) revert ZeroAmount();','if (amount > collateral.balanceOf(address(this)))','    revert InsufficientCollateral();','stable.burn(msg.sender, amount);'];
   return [
    [codeView(test,0,'测试片段 · 先读高亮行'),'给下次业务调用写下预期','在本实验里，make test 让 Makefile 调用 Forge 运行核心测试。expectRevert 表示希望下次业务调用回滚。selector 指定希望看到哪一种错误。',expected+(v===2?' → 储备不足':' → 金额为零')],
    [codeView(test,1,'测试片段 · 模拟调用者'),'让下一次调用来自 Alice','prank 让紧接着的外部调用以 Alice 的身份发出。读下一行时，你会看到她打算交回多少 sUSD。',v?'1e6 个最小单位 = 1 枚 sUSD':'传入 0，要求赎回 0 枚 sUSD'],
    [codeView(check,v?2:0,'金库检查顺序 · 等价简写'),'从上到下，遇到第一个错误就停',v?'1 枚大于零，所以通过第一关。接着看储备。金库中只有 0 枚，要求 1 枚会先触发储备不足。还没走到扣 Alice 的券那一步。':'第一关就遇到金额为零。虽然金库也没有储备，但后面的检查不会再执行。',v?'1 > 0，实际错误是 InsufficientCollateral。':'0 == 0，实际错误是 ZeroAmount。'],
    [verdict(v),v===1?'有报错，测试却没通过':'按预期拒绝，测试通过',v===1?'原本希望看到金额为零，却看到了储备不足。两次调用都可能失败，只有错误类型符合预期时，这项测试才通过。':v===2?'把预期错误换成储备不足后，测试与实际结果一致。现在测到的是另一条检查。':'这项测试要确认零金额赎回被拒绝。拒绝的原因也与预期一致，因此 Forge 给这项测试打勾。','先写预期 → 找实际发生的第一处错误 → 对照两者']
   ]
  },
  quiz:['如果撤掉 expectRevert，仍直接调用会回滚的 redeem(0)，且没人捕获错误，这次测试会怎样？',['PASS','FAIL'],1,['合约仍会拒绝操作。测试没有事先声明要接收这次错误。','未被处理的回滚令测试失败。预期和实际必须一起看。']]
 });
 function loopstrip(v,n){
  const cells=Array.from({length:4},(_,i)=>{
   const left=8+98*i,key=i===n?(i===3?2:0):i<n?1:3;
   return group(left,6,90,`a = ${i}`,i>n?'待判断':i===3?'退出':'输出 '+(i+v),key)
  });
  return panel('每轮先看 a 能否小于 3',71,cells.join(''))
 }
 add({
  sid:'s6-5',id:'loop',name:'追踪循环输出',title:'同样循环三次，为什么输出的数字不同？',
  intro:'想象终端是一张只能往下写的纸。echo 写出当前数字，给 a 加一只会改变下一次读到的数。试试把循环里的两行交换位置。',
  options:['先打印再加一','先加一再打印'],labels:['看条件','第一轮','第二轮','第三轮','退出'],
  frames:v=>{
   const body=['  echo "$a"','  a=$((a + 1))'];
   if(v)body.reverse();
   const script=['a=0','while [ "$a" -lt 3 ]; do',...body,'done'];
   const output=i=>Array.from({length:i},(_,j)=>String(j+v)).join('　');
   return [
    [codeView(script,1,'Bash 脚本 · 只做纸上模拟'),'每轮开始前都先检查一次','a 是一个存数字的变量。$a 表示取出它现在的值。-lt 表示小于，条件成立才会从 do 走到 done，然后回到条件行。','起点 a = 0，0 < 3，进入第一轮。'],
    ...[0,1,2].map(i=>[
      codeView(script,v?3:2,'这轮执行到 echo 时')+loopstrip(v,i),
      `进来时 a = ${i}，这一轮打印 ${i+v}`,
      v?`${i} 小于 3，允许进入。先把 a 加到 ${i+1}，然后 echo 读出 ${i+1}。下一次判断才会检查这个新值。`:`${i} 小于 3，允许进入。echo 先写出 ${i}。随后把 a 加到 ${i+1}，已经写出来的数字保持不变。`,
      `目前输出　${output(i+1)}　｜　下一轮检查 a = ${i+1}`
    ]),
    [codeView(script,1,'回到条件行 · 第四次检查')+loopstrip(v,3),'判断四次，循环体执行三次',v?'3 小于 3 不成立，退出。第三轮进去时 a 还是 2，在里面先加一，所以 3 已经被打印过了。':'3 小于 3 不成立，退出。上轮打印的是 2，随后才加到 3。没有第四轮让它打印 3。',`最终输出　${output(3)}`]
   ]
  },
  quiz:['换成 a = 3 开始，仍要求 a 小于 3 才执行，这个循环会打印几行？',['0 行','1 行','3 行'],0,['第一次判断就不成立，所以循环体一次都没执行。','while 先判断条件，成立才会打印。','要看起始值。此时 a 已经等于 3。']]
 });
})();


})();
(()=>{
(()=>{
  const unit = n => n.toLocaleString('en-US', {maximumFractionDigits:2});
  const digits = (whole, tail, caption, extra=false) =>
    `<div class="labt-ruler"><div><span>整枚</span><span>6 位小数</span></div>
      <div class="labt-num"><b>${whole}</b><i>.</i><b>${Array.from(tail,d=>`<span>${d}</span>`).join("")}</b></div>
      <div class="labt-ticks">${[1,2,3,4,5,6].map(i=>`<span>${i}</span>`).join('')}</div>
      <div class="labt-cap${extra?' labt-warn':''}">${caption}</div></div>`;
  const strip=(cash,bonds,scale,nav,count) =>
    `<div class="labt-assets">
       <div class="labt-stat"><span>已有份额 <b>${unit(count)} 份</b></span><span>每份报价 <b>${nav.toFixed(2)}</b></span></div>
       <div class="labt-row"><b>申购款去了哪里</b><span>共 ${unit(cash+bonds)} USDC</span></div>
       <div class="labt-meter">${cash?`<i style="width:${cash/scale*100}%"></i>`:''}${bonds?`<i class="labt-bonds" style="width:${bonds/scale*100}%"></i>`:''}</div>
       <div class="labt-legend"><span>金库留存 ${unit(cash)}</span><span>转去购债 ${unit(bonds)}</span></div>
       <div class="labt-row"><b>按报价算的份额总值</b><span>${unit(count*nav)} USDC</span></div>
       <div class="labt-meter"><i class="labt-value" style="width:${count*nav/scale*100}%"></i></div>
     </div>`;
  const gates = (role,allowed,step) =>{
    const stage = (i,label,who,can,pass,deny) =>{
      const waiting=step<i;
      const skipped=i===2&&!role&&step>=1;
      const state=skipped||waiting?'idle':can?'pass':'fail';
      const status=skipped?'未执行':waiting?'待检查':can?pass:deny;
      const svg=`<svg viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
      <rect x="8" y="4" width="24" height="32" rx="3" stroke="currentColor" stroke-width="2.4"/>
      ${state==='pass'?'<path d="M13 21l5 5 10-12" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>':state==='fail'?'<path d="M14 14l12 12m0-12L14 26" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>':'<path d="M12 20h16" stroke="currentColor" stroke-width="2.5" stroke-dasharray="3 3"/>'}</svg>`;
      return `<div class="labt-gate labt-${state}"><span>${label}</span>${svg}<b>${who}</b><span>${status}</span></div>`;
    };
    const final=step===3, ok=role&&allowed;
    return `<div class="labt-gates">${stage(1,'① 调用角色',role?'管理员':'普通账户',role,'有销毁权','没有销毁权')}<span aria-hidden="true">→</span>
      ${stage(2,'② 持有人资格','Alice',allowed,'在名单内','已移出名单')}
      <span aria-hidden="true">→</span><div class="labt-gate labt-${final?(ok?'pass':'fail'):'idle'}"><span>③ 剩余份额</span><b class="labt-amt">${final&&ok?60:100}</b><b>份 tBILL</b><span>${!final?'原余额':ok?'销毁 40 份':'已回滚'}</span></div></div>`;
  };
  add({
    sid:'s7-4',id:'digits',name:'小数位与储备',
    title:'想存 2.5 枚，为什么测试通过了，金额却错了？',
    intro:'金额换成更小的单位时，1 元要写成 100 分。Lab 1 里一枚 mUSDC 分成一百万个最小单位。任选一种做法，从一个空金库开始对账。',
    options:['按 6 位填写','误用 18 位','额外发 1 枚券'],
    labels:['认单位','写整数','查余额','找原因'],
    frames:v=>{
      const wrong=v===1,extra=v===2;
      const amount=wrong?'2,500,000,000,000':'2.5', supply=extra?'3.5':amount;
      const raw=wrong?'2,500,000,000,000,000,000':'2,500,000';
      return [
        [digits('2','500000','每一小格代表一个小数位，最后一位是百万分之一。'),
         '先用眼睛读出 2.5 枚','小数点后保留 6 位，空位补零。合约用最小单位记整数，把小数点向右移 6 位，就得到要传的数。','2.500000 × 1,000,000 = 2,500,000'],
        [wrong?digits('2,500,000,000,000','000000','误用 18 位，按 6 位读回来，左边多出 12 位。',true):digits('2','500000','把 2,500,000 从右往左数 6 位，加回小数点。'),
         wrong?'传进去的数多了 12 个零':'把整数还原，检查有没有写错',
         `这次发放、授权和存款都用了整数 ${raw}。mUSDC 仍只认 6 位，所以读回余额时始终除以一百万。`,
         `${raw} ÷ 1,000,000 = ${amount} 枚`],
        [path3([['alice','Alice 交入',wrong?'2.5 万亿枚':amount+' 枚'],['vault','储备',wrong?'2.5 万亿枚':amount+' 枚'],['ticket','券总数',wrong?'2.5 万亿枚':supply+' 枚']],['存款','发券'],2),
         extra?'多发的那张券有现金支持吗？':'检查金库收到几枚、全网发出几枚',
         extra?'正常存入 2.5 枚后，另有一个具备铸币角色的账户发出 1 枚 sUSD。这次没有新的现金进金库。':'假设领币和授权都足够。存入多少 mUSDC，金库就请求铸造多少 sUSD。两种代币在这套实验里都是 6 位。',
         `储备 ${amount} 枚，券总数 ${supply} 枚`],
        [extra?bars([['储备',2.5,'2.5 枚'],['券总数',3.5,'3.5 枚']],3.5):
          chips(['金额核对','储备核对'],[wrong?'应填数的万亿倍':'符合预期','正好相等'],wrong?0:1),
         extra?'先找储备缺口':'再做一次独立的金额核对',
         extra?'若有人先退 1 枚券，储备减 1，券总数也减 1，缺口仍有 1 枚。账本可以告诉我们缺多少储备，市场成交价还要另查。':
         wrong?'存款与发券金额一起写大，二者仍然相等。只查两边相等会漏掉这个错误，还要用原本想存的 2.5 枚来核对。':'金额和储备都能对上。换到“误用 18 位”，看看为什么发放、授权和存款写错同一个单位，储备测试仍可能通过。',
         extra?'退 1 枚后，2.5 − 1.5 = 1 枚缺口':wrong?'相差的倍数 = 10¹⁸ ÷ 10⁶ = 10¹²':'检查金额用 2.5 × 10⁶，检查覆盖用储备 ≥ 券总数']
      ];
    },
    quiz:['如果代币有 6 位小数，合约读数 350,000 代表几枚？',['0.35 枚','3.5 枚','350,000 枚'],0,
      ['从右数 6 位，得到 0.350000。','3.5 枚要写成 3,500,000。','这是最小单位的数量，先除以 1,000,000。']]
  });
  add({
    sid:'s8-3',id:'holdings',name:'现金、持仓与净值',
    title:'同样花 1,000 USDC，为什么 Alice 比 Bob 多拿 200 份？',
    intro:'重新开一个没有赎回申请的基金。Alice 先买，Bob 后买。选一个投资金额，看看改变金库的现金会不会改变两人拿到的份数。下图按日常单位记账。',
    options:['买债 800','全部买债','保留现金'],
    labels:['先申购','看购债','改报价','再申购'],
    frames:v=>{
      const debt=[800,1000,0][v],cash=1000-debt;
      return [
        [strip(1000,0,2250,1,1000),'申购只完成收款和发份额','Alice 按每份 1 USDC 申购，金库收到 1,000 USDC。此时没有人调用 invest，托管合约的国债持仓记录还是 0。','1,000 ÷ 1.00 = 1,000 份'],
        [strip(cash,debt,2250,1,1000),debt?'操作员把现金转去购债':'这次先不买债',
         debt?`操作员调用 invest。金库把 ${unit(debt)} USDC 转给托管合约，并按同额登记购债记录。钱已经转走，不能再把它算进金库现金。Alice 仍持有 1,000 份。`:'金库保留 1,000 USDC，托管记录仍是 0。只看 Alice 有多少份，看不出操作员有没有买债。',
         `金库现金 = 1,000 − ${unit(debt)} = ${unit(cash)} USDC`],
        [strip(cash,debt,2250,1.25,1000),'报告人把每份净值改成 1.25',
         `attest 更新报价，Alice 的 1,000 份账面价值变成 1,250 USDC。金库现金还是 ${unit(cash)} USDC。多出来的 250 是否有真实收益支持，要查独立的托管和估值资料。`,
         '原持有人算价值　1,000 份 × 1.25 = 1,250 USDC'],
        [strip(cash+1000,debt,2250,1.25,1800),'Bob 用新价格买，只拿到 800 份',
         `Bob 也付 1,000 USDC，但每份已标到 1.25。两人合计 1,800 份，按报价共值 2,250 USDC。金库现在有 ${unit(cash+1000)} USDC 现金。切换购债金额，比较哪条会变。`,
         '新买家算份额　1,000 USDC ÷ 1.25 = 800 份']
      ];
    },
    quiz:['若只把每份报价从 1.25 改回 1.00，哪一项立即减少？',['Alice 的份数','Bob 的账面价值','金库现金'],1,
      ['她仍有 1,000 份。','800 份原来值 1,000 USDC，现在值 800 USDC。','报告人更新报价，没有调用转款函数。']]
  });
  add({
    sid:'s8-4',id:'admit',name:'销毁权限与名单',
    title:'管理员有权销毁，为什么 100 份还是一份没少？',
    intro:'Alice 原有 100 份 tBILL。现在有人想销毁其中 40 份。假设系统没有暂停，份额充足。每次只改调用人或 Alice 的名单状态，找出交易在哪一步停下。',
    options:['管理员 · Alice 已移出','管理员 · Alice 在册','普通人 · Alice 在册'],
    labels:['找两个人','查角色','查名单','看结果'],
    frames:v=>{
      const role=v!==2, listed=v!==0, pass=role&&listed;
      return [
        [gates(role,listed,0),'先分清谁发起、扣谁的份额',
         `${role?'管理员':'普通账户'}发起 burn，要求从 Alice 名下销毁 40 份。发起人要接受角色检查，被扣份额的 Alice 要接受持有人资格检查。每份 tBILL 有 18 位小数，函数里要写成整数。`,
         'burn(alice, 40e18)　40e18 表示 40 × 10¹⁸'],
        [gates(role,listed,1),'看调用人有没有销毁权',
         role?'本实验部署时给管理员分配了 MINTER_ROLE。这个角色可以发起铸造和销毁，所以进入下一步。':'普通账户缺少 MINTER_ROLE，交易在入口被拒绝。Alice 即使在白名单上，也不能替调用人补足角色。',
         role?'onlyRole 检查通过':'onlyRole 检查失败'],
        [gates(role,listed,2),role?'看份额从谁的地址扣走':'名单检查没有执行',
         !role?'交易已经停下。换到“管理员 · Alice 已移出”，看有角色时还要通过什么检查。':listed?'销毁时从 Alice 扣减，去向写作零地址，表示份额消失。零地址免查，Alice 在名单上，可以继续。':'销毁时要从 Alice 扣减。她被移出名单后，内部的 _update 会拒绝这次变化。去向是零地址，不需要查名单。',
         !role?'尚未进入 _update':listed?'Alice 在白名单内，允许扣减':'NotWhitelisted(Alice)'],
        [gates(role,listed,3),pass?'销毁生效，余额和总供应一起减少':'交易回滚，余额恢复原样',
         pass?'Alice 的余额减少 40 份。销毁不会把这 40 份转到管理员手里，也没有自动向 Alice 支付现金。':'回滚就是这次交易造成的账本变化全部撤销。Alice 还有 100 份，总供应也没有减少。可以换个情景再检查一次。',
         pass?'100 − 40 = 60 份，供应量减少 40 份':'100 − 0 = 100 份，供应量不变']
      ];
    },
    quiz:['Alice 在白名单上，Bob 不在。Alice 想给 Bob 转 10 份 tBILL，会怎样？',['可以转出','回滚，两人余额都不变','只扣 Alice 的份额'],1,
      ['普通转账还要核对收款人。','两个地址都非零，两端都要通过。Bob 的资格不符合。','转账失败会撤销整笔操作。']]
  });
  const promptView=(phase,target)=>{
    const segments=[
      ['Alice submits a redemption request for ', '80 shares at a NAV of 1.25 USDC', '.'],
      ['The NAV later rises to ', '1.50 USDC', '.'],
      ['',phase+',',''],
      [' how much ', 'can she claim now', ' and how much '],
      ['has she ', 'already received', ' from this request? Explain.']
    ];
    return `<div class="labt-prompt" lang="en">${segments.map(([a,b,c],i)=>a+(target.includes(i)?`<mark>${b}</mark>`:b)+c+(i<2?' ':'')).join('')}</div>`;
  };
  const line=(v)=>`<div class="labt-stops">${['已入队','已结算','已领取'].map((t,i)=>`<div class="labt-${v===i?'here':v>i?'past':'later'}"><span>${t}</span><i>${v===i?'●':v>i?'✓':'○'}</i><small>${['enqueue','settle','claim'][i]}</small></div>`).join('')}</div>`;
  add({
    sid:'s9-3',id:'english',name:'读英文题与作答',
    title:'英文题把“现在可领”和“已经到账”放在一起，怎样拆？',
    intro:'这是一道自编变式。假设 Alice 只有一张赎回票，整张结算、整笔领取。三个版本只换问句的时间条件。先找题目要你报的两个数字。',
    options:['结算前','结算后，还没领','已经领完'],
    labels:['圈问题','找时间','算票面','写答案'],
    frames:v=>{
      const phase=['Before settlement','After settlement but before she claims','After she claims the full payout'][v];
      const can=v===1?100:0, paid=v===2?100:0;
      const reason=[
        'The request is still pending, so she cannot claim anything yet and has received nothing.',
        'Settlement has moved 100 USDC into the queue. She can claim 100 USDC now, but her wallet has received nothing yet.',
        'She has received 100 USDC in her wallet. Her claimable balance is now zero.'
      ][v];
      return [
        [promptView(phase,[3,4]),'先找两个动词，留两个空',
         'can she claim now 问队列里此刻可领多少。already received 问这次申请已经给钱包转了多少。Explain 要求写出理由。先别急着拿 80 去乘最大的数。',
         '可领金额 = ？　钱包实收 = ？'],
        [promptView(phase,[2])+line(v),'再把题目停在对应的一刻',
         ['Before settlement 是结算前。票面已经确定，但现金尚未备好。','After settlement but before she claims 表示已经结算，尚未领取。钱在队列里。','After she claims the full payout 表示已全部领走。钱已转到个人钱包。'][v],
         '入队锁价 → 结算备款 → 领取到账'],
        [promptView(phase,[0,1]),'乘哪一个报价，取决于何时锁价',
         '申请时每份 1.25 USDC，80 份锁定 100 USDC。later 提醒你 1.50 是后来才出现的报价，不能改写这张票。接着把 100 放到上一步找到的时点。',
         '80 × 1.25 = 100 USDC'],
        [chips(['票面金额','现在可领','已经到账'],['100 USDC',can+' USDC',paid+' USDC'],v),
         '用一句话交代锁价，再回答两个数字',
         'The payout was fixed at 80 × 1.25 = 100 USDC when Alice submitted her request. '+reason,
         `可领 ${can} USDC　钱包实收 ${paid} USDC`]
      ];
    },
    quiz:['题干换成 “Immediately after settlement, before claiming” 时，应该填哪两个数？',['可领 0，到账 100','可领 100，到账 100','可领 100，到账 0'],2,
      ['这是领取后的状态。','同一笔钱不能在队列和钱包各算一次。','after settlement 说明已经备款，before claiming 说明钱还没到钱包。']]
  });
})();


})();
(()=>{
(()=>{
  const compare=(heading,left,right,unit,ok,text)=>{
    const half=(x,name,n,fill)=>`<rect x="${x}" y="34" width="136" height="65" rx="8" fill="${fill}"/><text x="${x+68}" y="54" font-size="12">${name}</text><text x="${x+68}" y="83" font-weight="700" font-size="19">${n} ${unit}</text>`;
    return `<svg class="t-graphic" role="img" aria-label="${heading}。左边${left.join(' ')}，右边${right.join(' ')}。都通过检查。" viewBox="0 0 336 133" width="100%" xmlns="http://www.w3.org/2000/svg">
    <g text-anchor="middle" fill="#234263" font-size="13"><text x="168" y="21" font-weight="600">${heading}</text>
    ${half(7,...left,'#e8f0ff')}${half(193,...right,'#e6f7f2')}
    <text x="168" y="75" font-size="24" font-weight="600">${ok}</text>
    <text x="168" y="122" fill="#11644f">✓ ${text}</text></g></svg>`;
  };
  const ledger=(cash,bonds)=>{
    const cell=(x,y,t,bg,fg)=>`<rect x="${x}" y="${y}" rx="5" width="31" height="27" fill="${bg}" stroke="${fg}" stroke-opacity=".45"/><text x="${x+15.5}" y="${y+18}" fill="${fg}" text-anchor="middle" font-size="11.2" font-weight="600">${t}</text>`;
    const units=(n,y,t,bg,fg,start=0)=>Array.from({length:n},(_,i)=>cell(5+33*(i+start),y,t,bg,fg)).join('');
    const loss=60-cash-bonds;
    return `<svg class="t-graphic" role="img" aria-label="每格 10 USDC。Alice 的 40 已备好。Bob 的 60 对应金库现金 ${cash}、国债 ${bonds}、缺口 ${loss}。" viewBox="0 0 338 151" width="100%" xmlns="http://www.w3.org/2000/svg"><g fill="#234263" font-size="12">
    <text x="6" y="19" font-weight="600">两张票共 100</text><text x="332" y="19" text-anchor="end">每格 10 USDC</text>
    <rect x="5" y="27" width="130" height="26" rx="5" fill="#e5f7f2"/><rect x="137" y="27" width="196" height="26" rx="5" fill="#e8f0ff"/>
    <text x="70" y="45" text-anchor="middle">Alice 可领 40</text><text x="235" y="45" text-anchor="middle">Bob 待结算 60</text>
    ${units(4,62,'队列','#d2f1e7','#126049')}${units(cash/10,62,'金库','#d7e6ff','#244e9d',4)}${units(bonds/10,62,'国债','#fff0cc','#82510f',8)}${units(loss/10,62,'缺口','#ffebea','#ab2c27',8)}
    <path d="M6 96v5h128v-5M138 96v5h194v-5" fill="none" stroke="#7390ab"/>
    <text x="70" y="117" text-anchor="middle">已留给 Alice</text><text x="235" y="117" text-anchor="middle">现金 ${cash}${bonds?' ＋ 国债 20':''}</text>
    <text x="169" y="144" font-weight="600" text-anchor="middle" fill="${loss?'#a83328':bonds?'#82510f':'#126049'}">${loss?'即使动用全部资产，仍差 20':bonds?'总价值够，现金暂时差 20':'现金够，仍需先结算再领取'}</text></g></svg>`;
  };
  add({sid:'s8-6',id:'invar',name:'不变量的边界',title:'两项检查都打勾，为什么 Bob 还可能拿不全？',
    intro:'想象你来查账。桌上只有两张赎回票，Alice 已经可以领 40，Bob 还在排队等 60。金额都用 USDC 表示。切换下面的条件，看看两项检查会不会变。',
    options:['只有 80 现金','另有 20 国债','已补 20 现金'],labels:['分开看票','数份额','查现金','看全局'],
    frames:v=>{
      const cash=v===2?60:40, bonds=v===1?20:0;
      return [
        [chips(['Alice 的票','Bob 的票'],['可领 40','待结算 60'],1),'先圈出谁已经能领钱','Alice 的 40 已从金库拨到队列，等她自己领取。Bob 交了 40 份，入队时每份按 1.50 计价。队列给他记下了金额，还没有替他备好钱。','Bob 的票面金额 = 40 份 × 1.50 = 60 USDC'],
        [compare('检查 ①　核对队列保管的份额',['队列实际持有',40],['登记待结算',40],'份','=','份额对得上'),'第一项只数票背后的份额','Alice 已结算，对应份额已经销毁。队列手里只剩 Bob 的 40 份。pendingShares 记录的也是 40 份。这里填 60 会把金额和份数混在一起。','队列的 tBILL 余额 = pendingShares = 40 份'],
        [compare('检查 ②　核对队列备好的现金',['队列实际现金',40],['所有人可领合计',40],'USDC','≥','已可领的款都有现金支持'),'第二项只查已经能领的钱','合计所有人的可领金额，Alice 有 40，Bob 有 0，第三位测试用户也有 0。总账 totalClaimable 记了 40，队列里也有 40。Bob 还在排队，他的 60 属于 pendingAssets。','队列现金 40 ≥ 可领总额 40　✓'],
        [ledger(cash,bonds),['找到了反例，两个勾都没查这 20','国债有价值，变成现金还要等','钱补齐了，Bob 的票还在排队'][v],
        ['假设除了图里的钱，没有国债或其他资产。队列的 40 已经留给 Alice，金库只剩 40，付不出 Bob 的整张票。两个检查都通过，全基金仍然少 20。试试切到「另有 20 国债」。','假设这批国债能按 20 变现。加上它，总资产够付两人。可金库现在只有 40，队列要等回款后才能整张结算 Bob 的票。缺现金和总资产不足有不同的原因。','金库多了 20。现在它能拨足 60，但仍要有人调用 settle 完成结算，Bob 才能 claim。换了三个场景，两项检查的结果一直相同，因为它们只核对队列内部。'][v],
        ['资产 40 + 40 = 80　｜　两张票 40 + 60 = 100','资产 40 + 40 + 20 = 100　｜　现金 80','可用于 Bob 的金库现金 = 40 + 20 = 60'][v]]
      ];
    },
    quiz:['换一组数。队列保管 30 份，登记待结算 30 份。可领明细与总账都是 50，队列现金 50。下一张待结算票要 45，金库只有 25。能确定什么？',
      ['现金检查失败，队列必须有 95','两个检查都通过，下一张票还差 20 现金','基金的总资产一定少了 20'],1,
      ['队列现金检查只覆盖已可领的 50。那张 45 的票尚未结算。','份额 30 = 30，现金 50 ≥ 50。金库能拨的 25 离 45 还差 20，不能只结算半张票。','题目没说有没有国债等其他资产。可以判断眼下现金不够，无法断定总资产不足。']]
  });
})();

})();
(()=>{

Object.assign(drawings,{
 gold:'<g fill="#ffcb56"><path d="M4 43l4-12h14l4 12v5H4zm26 0 4-12h14l4 12v5H30zM17 23l4-12h14l4 12v5H17z"/><path d="M4 43h22m4 0h22M17 23h22"/><path d="M13 34h5m21 0h5M26 14h5" stroke="#fff4c2" stroke-width="3"/></g>'});
add({sid:'s1-2',id:'kind',name:'四类稳定币',title:'四种代币都说自己“稳定”，看哪条线索才能分清？',
 intro:'假设有四家兑换店，每家给你一张不同的券。先看这张券打算跟什么保持同价，再看靠什么做到。下面用简化的例子练习课堂分类。',
 options:['甲店','乙店','丙店','丁店'],labels:['看目标','查支撑','做判断','想风险'],
 frames:v=>{
  const [icon,target,asset,means,english,kind,hint,result,risk,more]=[
   ['bank','1 美元','法币类储备','收 100 美元','fiat-backed','法币储备型','发行窗口收取 100 美元，发行 100 张券，背后持有现金等储备。符合条件的持有人可按规则兑换。','课堂把 USDC、USDT 放在这一类。题干出现法币储备或现金等价物，先想到它。','如果发行人暂时无法动用储备，面值为 1 美元的券也可能在市场折价。','查储备证据和赎回渠道'],
   ['gold','1 克黄金','实物黄金','存入 100 克','commodity-backed','商品支持型','仓库收了 100 克黄金，发行 100 张代表相应黄金权益的券。每张对应 1 克，先按克数对账。','看到 gold 或 commodity，想实物商品。即使每张一直对应 1 克黄金，换成美元的报价也可能天天变。','仓库有没有这些黄金？持券人能否提货？要看托管证据和合同。','黄金价格波动也会改变美元报价'],
   ['coin','1 美元','加密资产','押值 150 美元','crypto-backed','加密抵押型','用户把价值 150 美元的加密资产锁进合约，借出目标总值 100 美元的券。多押的 50 是为价格下跌预留的空间。','课上以 DAI、LUSD 作例。遇到 overcollateralized，指抵押品的价值高于债务。具体比例到 1.5 再算。','押进去的币数量没变，但跌价后可能不够覆盖债务。跌破规则规定的水平，抵押品可能被清算。','查抵押价值、债务和清算门槛'],
   ['gear','1 美元','数量调整规则','根据价格调量','algorithmic','算法型','假设没有等额美元储备。市价低于目标时，程序按规则把所有人的券数缩减 10%，你的 100 张变成 90 张。','这里用 AMPL 式的数量调整举例。课上另一种算法机制 UST 依靠关联代币兑换，细节见 1.6。','供应量改变之后，如果买的人也少了，市价仍可能低于目标。','数量变少不能保证价格必然恢复']
  ][v];
  return [
   [path3([['ticket','拿 1 张券','看计价单位'],['nav','目标',target],['store','市场成交价','还需另查']],['参照','比较'],1),'先问要稳住哪一个价格','这家店希望 1 张券对应 '+target+'。仅看目标还不能知道它靠什么维持价格。试着切换甲、丙、丁，目标相同，下一步的做法会变。','目标价描述想达到的结果'],
   [path3([[icon,'支撑机制',asset],['store','兑换店',means],['ticket',v===3?'调量后':'发行',v===3?'剩 90 张':'100 张']],['依据',v===3?'调量':'发券'],0),'接着找发行或调量的依据',hint, v===3?'100 × (1 − 10%) = 90 张':v===2?'150 美元抵押品 → 100 美元债务':v===1?'100 克 ÷ 100 张 = 每张 1 克':'100 美元 ÷ 100 张 = 每张 1 美元'],
   [chips(['识别线索','课堂分类'],[asset,kind],1),'从线索翻回英文',result,english+'　'+kind],
   [path3([[icon,asset,'核对前提'],['verify','需要检查','能否兑现'],['ticket','持券人','承担风险']],['查证','影响'],1),'最后追问，哪一步可能出问题？',risk,more]
  ]},quiz:['题干说某币以美元为目标价，发行前要求锁定价值更高的链上加密资产。按这四类选哪一个？',['法币储备型','加密抵押型','商品支持型'],1,['美元在这里是目标价，要找实际押进去的东西。','锁住的是加密资产。目标价用美元表示，不决定抵押品是什么。','题中没有黄金等实物商品。']]});

const checkGates=(v,i)=>`<div class="labt-gates">${[['看储备','100 ≥ 40','通过'],['查铸币角色',v===2?'金库缺角色':'金库有角色',v===2?'停止':'通过'],['查暂停状态',v===0?'已暂停':'正常',v===0?'停止':'通过']].map(([title,n,k],j)=>{
 const reached=j<=i&&!(j===2&&v===2),pass=k==='通过';
 return `${j?'<span>→</span>':''}<div class="labt-gate ${reached?pass?'labt-pass':'labt-fail':''}"><b>${title}</b><span class="labt-amt">${reached?pass?'✓':'×':'…'}</span><span>${reached?n:'尚未检查'}</span></div>`
}).join('')}</div>`;
add({sid:'s7-5',id:'pause',name:'赎回为何回滚',title:'金库明明有 100，Alice 为什么领不回 40？',
 intro:'Lab 1 的平价金库里有 100 枚模拟现金。Alice 手中有 100 张 sUSD，想退回 40 张。每次只改一个条件，找到第一处挡住这笔交易的检查。',
 options:['暂停 sUSD','恢复正常','金库缺少角色'],labels:['提申请','查权限','试销毁','对余额'],
 frames:v=>{
  const fail=v!==1;
  return [
   [checkGates(v,0),'先查金额和储备','Alice 调用金库的 redeem。输入 40 大于 0，库里也确实有 100，够付这笔钱。可这一步还没有转账。','40 > 0，且 40 ≤ 100'],
   [checkGates(v,1),'接下来要销毁 40 张券','金库调用 sUSD 合约的 burn。这个实验把铸造和销毁都交给 MINTER_ROLE。代币合约第一件事是检查直接调用者，也就是金库，有没有这个角色。',v===2?'角色检查失败，停在这里':'金库有角色，继续检查'],
   [checkGates(v,2),['找到挡住销毁的开关','允许销毁，接下来才能付款','上一关已经停止'][v],['销毁也会改变余额，要经过同一个 _update。暂停时，whenNotPaused 条件不成立，销毁失败，金库不能继续付款。','角色正确、系统未暂停、Alice 的券也够。金库先烧掉 40 张券，再向 Alice 付 40 枚模拟现金。','就算系统没暂停，金库也得先有销毁权限。合约在检查角色时就回滚了。'][v],['EnforcedPause　暂停导致回滚','burn 通过 → 执行 safeTransfer','未执行销毁，也没有付款'][v]],
   [bars([['金库现金',fail?100:60],['Alice 的券',fail?100:60],['本次收到现金',fail?0:40]],100),fail?'整笔赎回回滚，余额没变':'一边减券，另一边付钱',fail?'回滚（revert）表示撤销这次调用造成的状态变化。Alice 没拿到钱，手里的券也没丢。之前已经完成的存款不受影响。':'金库还剩 60，Alice 还持有 60 张券。对照「暂停 sUSD」，看看失败时三行怎样保持原样。',fail?'券仍有 100，收到现金 0':'100 − 40 = 60　领回 40']
  ]},quiz:['想验证“暂停会阻止赎回”。金库没有储备，Alice 也没存过钱，赎回 40 失败。能据此证明暂停生效了吗？',['能，失败就行','不能，要先让前置条件满足'],1,['还没执行到销毁，检查储备就会失败。','先让 Alice 完成存款，再暂停，最后核对报错确实是 EnforcedPause。']]});


})();
 const byNumber=(a,b)=>a.sid.localeCompare(b.sid,'en',{numeric:true});
 lessons.sort(byNumber);
 const past=[['s4-2','w-rsa','RSA 盲签名'],['s4-4','w-byz','拜占庭填表'],['s7-2','w-vault','平价金库对账'],['s7-6','w-loan','抵押率与清算'],['s8-5','w-queue','赎回队列'],['s8-5','w-fifo','两张票的先后顺序']].map(([sid,anchor,name])=>({sid,anchor,name}));
 const ids=new Set(), hosts=new Map(), dbkey='tutorials-1';
 const sec=k=>k.slice(1).replace('-','.');
 let memory={};
 try{memory=JSON.parse(read(dbkey)||'{}')||{}}catch{}
 const state=memory.items||{};memory.items=state;
 const getIndex=(v,n)=>Number.isInteger(v)&&v>=0&&v<n?v:0;
 const remember=()=>save(dbkey,JSON.stringify(memory));
 const pathList=[...past,...lessons.map(s=>({...s,anchor:'t-'+s.id}))].sort(byNumber);
 const chapterNames=['钱包与账本','价格与稳定机制','资产和权利','交易与合约','共识与隐私','助记词与代码','实验工具','稳定币金库','国债基金','读题与作答','考前串讲'];
 const gallery=by('gallery'),links=$('.gallerylist',gallery);
 const oldLinks=$$('a',links).filter(a=>!a.getAttribute('href').startsWith('#w-')).map(a=>a.outerHTML).join('');
 const direct=k=>`<a href="#${k.anchor}" data-example="${k.anchor}"><span>${sec(k.sid)}</span><b>${k.name}</b><i aria-hidden="true"></i></a>`;
 const routeGroups=chapterNames.map((name,num)=>{
   const group=pathList.filter(k=>k.sid.startsWith('s'+num+'-'));
   return group.length?`<div class="t-group"><div class="t-gname">${num}　${name}</div><div>${group.map(direct).join('')}</div></div>`:'';
 }).join('');
 links.innerHTML=`<div class="t-index">${routeGroups}</div><div class="t-statics" hidden>${oldLinks}</div>`;
 $('.dtop b',gallery).textContent='图解与跟练';
 gallery.setAttribute('aria-label','图解与跟练');
 links.insertAdjacentHTML('beforebegin',`<div class="t-tabs"><button class="t-tab" aria-pressed="true">互动例题 · ${pathList.length}</button><button class="t-tab" aria-pressed="false">流程图与导图</button></div>`);
 const switchIndex=i=>{
  $$('.t-tab',gallery).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  $('.t-index',gallery).hidden=i!==0;$('.t-statics',gallery).hidden=i!==1;links.scrollTop=0;
 };
 $$('.t-tab',gallery).forEach((b,j)=>b.onclick=()=>switchIndex(j));
 const galleryBtn=by('figs');galleryBtn.setAttribute('aria-label','图解与跟练');galleryBtn.title='图解与跟练';
 function showLessons(){
  switchIndex(0);open(gallery);
  const s=$('.t-index a[data-example="'+(memory.last||'')+'"]');
  if(s&&s.getBoundingClientRect().bottom>links.getBoundingClientRect().bottom)s.scrollIntoView({block:'center'})
 }
 galleryBtn.onclick=showLessons;
 const short=$('.wshort');
 short.innerHTML=`<div class="t-dir"><b>分步例题</b><button class="t-listBtn">查看全部 ${pathList.length} 个 →</button></div>
 <div class="wlinks"><a href="#t-pay">0.1 转账与双花</a><a href="#t-gas">3.2 算 Gas</a><a href="#w-rsa">4.2 盲签名</a><a href="#w-byz">4.4 将军填表</a><a href="#t-bits">5.2 助记词</a><a href="#w-vault">7.2 金库对账</a><a href="#w-queue">8.5 赎回队列</a></div>
 <div class="t-resume" hidden></div>`;
 $('.t-listBtn',short).onclick=showLessons;
 const tabLink=entry=>`<a class="t-jump" href="#${entry.anchor}">${sec(entry.sid)} ${entry.name} →</a>`;
 function badge(){
  const item=pathList.find(it=>it.anchor===memory.last);
  const box=$('.t-resume',short);
  if(item){
   box.hidden=false;
   const done=!!state[item.id]?.done;
   box.innerHTML=`<span>${done?'上次练到 · 已通过':'上次练到'}</span> ${tabLink(item)}`;
  }
  for(const e of lessons){
   const el=$('[data-example="t-'+e.id+'"]',links);
   const done=!!state[e.id]?.done;
   el.classList.toggle('done',done);
   el.querySelector('i').textContent=done?'✓':'';
   el.title=done?'已答对自测题':'进入例题';
  }
 }
 for(const example of pathList.filter(e=>!e.id)){
  by(example.anchor).addEventListener('click',e=>{if(e.target.closest('button,select')){memory.last=example.anchor;remember();badge()}});
 }
 for(let n=0;n<chapterNames.length;n++){
  const items=pathList.filter(k=>k.sid.startsWith('s'+n+'-'));
  if(!items.length)continue;
  const target=by(['start','peg','token','evm','consensus','wallet','tools','lab1','lab2','quiz','recap'][n]);
  const anchor=$('.wopen',target);
  const content=`<div class="t-chapter"><span>动手练</span>${items.map(i=>`<a href="#${i.anchor}">${sec(i.sid)} ${i.name}</a>`).join('')}</div>`;
  if(anchor){
   $('.wlinks',anchor)?.remove();
   anchor.insertAdjacentHTML('beforeend',content)
  }else if(n===9) $('h2',target).insertAdjacentHTML('afterend',content);
  else if(n===10)by('mindmap').insertAdjacentHTML('afterend',content);
 }
 const tBtn=(key,label,cls='',options='')=>`<button type="button" class="t-btn ${cls}" data-turn="${key}" ${options}>${label}</button>`;
 const emTutor={"pay":"P3","hash":"P3","gas":"P1","allow":"P2","arb":"P3","rebase":"P2","spiral":"P2","tea":"P1","rent":"P3","carbon":"P3","ratio":"P1","bridge":"P2","utxo":"P2","age":"P2","storage":"P0","foundry":"P1","audit":"P2","bits":"P1","keytree":"P2","caller":"P0","trace":"P0","loop":"P0","digits":"P2","holdings":"P2","admit":"P3","english":"P3","invar":"P3","kind":"P2","pause":"P2"};
 function install(ex){
  const {sid,id,title,name,intro,labels,options=[],quiz}=ex, num=labels.length;
  const s=by(sid);
  if(!s||ids.has(id)||!quiz||quiz[1].length!==quiz[3].length||!firstWords[id])throw Error('练习信息缺失 '+id);
  ids.add(id);
  const views=Array.from({length:Math.max(1,options.length)},(_,i)=>ex.frames(i));
  if(views.some(v=>v.length!==num))throw Error('步骤与例题内容不匹配 '+id);
  const root=document.createElement('details');
  root.className='tutor';root.id='t-'+id;root.open=!bd.classList.contains('examonly');
  const prev=state[id]||{}, saved=state[id]={v:getIndex(prev.v,views.length),i:getIndex(prev.i,num),done:!!prev.done};
  const el=$('.tutorial',s);
  if(el){
   const pointer=$('.woptional',el)||$('.keyline',el);
   const special={'s1-6':'.diagram','s1-1':'.keyline','s2-3':'.wbridge','s3-5':'.diagram','s4-1':'.wplain'}[sid];
   const marker=(special&&$(special,el))||pointer||$('.learnActions',el);
   marker.insertAdjacentElement('beforebegin',root)
  }else{
   const marker=$('h3+p',s)||$('h3',s);
   marker.insertAdjacentElement('afterend',root)
  }
  let cursor=saved.i,v=saved.v,openQ=false;
  const nextExample=pathList[pathList.findIndex(k=>k.id===id)+1];
  const nextTag=nextExample?tabLink(nextExample):'<a class="t-jump" href="#s10-6">两分钟闭卷复述 →</a>';
  root.innerHTML=`<summary><span class="t-label">${emTutor[id]} · 跟练 ${num} 步</span><strong>${title}</strong><span class="t-mark"></span><i></i></summary>
  <div class="t-in"><div class="t-intro">${intro}</div>${glossary(id)}
  ${options.length>1?`<div class="t-opt" role="group" aria-label="选择题设"><span>换个条件</span>${options.map((text,k)=>tBtn('opt'+k,text,'t-switch')).join('')}</div>`:''}
  <div class="t-rail" role="group" aria-label="例题步骤">${labels.map((n,k)=>tBtn(k,`<span>${k+1}</span>${n}`,'t-step')).join('')}</div>
  <div class="t-dynamic"></div>
  <div class="t-actions">${tBtn('prev','← 上一步')}<span class="t-frac"></span>${tBtn('next','下一步 →','t-primary')}</div>
  <div class="t-self" hidden><div class="t-selfq">${emBadge(emTutor[id])} <b>换你来</b>　${quiz[0]}</div>
   ${ex.numeric?`<form class="t-number"><input type="text" aria-label="填入你的计算结果" inputmode="decimal" autocomplete="off" maxlength="24" placeholder="填入数值"><span>${ex.numeric[1]}</span><button class="t-btn" type="submit">检查</button>${tBtn('math','看拆解','t-link')}</form>`:`<div class="t-choices">${quiz[1].map((txt,k)=>tBtn('ans'+k,txt,'t-choice','aria-pressed="false"')).join('')}</div>`}
   <div class="t-feedback" role="status"></div>
   <div class="t-qfoot">${tBtn('reset','从第一步重看','t-link')}${nextTag}</div>
  </div></div>`;
  const body=$('.t-dynamic',root),qu=$('.t-self',root),feed=$('.t-feedback',root),next=$('[data-turn="next"]',root);
  const done=()=>{const el=$('.t-mark',root);el.textContent=saved.done?'自测已通过':'';el.hidden=!saved.done};
  function paint(){
   const [art,label,why,math]=views[v][cursor];
   body.innerHTML=`<div class="t-picture">${art}</div><div class="t-how" aria-live="polite"><b>${label}</b><div>${why}</div>${math?`<div class="t-math">${math}</div>`:''}</div>`;
   $$('.t-step',root).forEach((b,k)=>{b.setAttribute('aria-pressed',k===cursor);b.classList.toggle('passed',k<cursor)});
   $$('.t-switch',root).forEach((b,k)=>b.setAttribute('aria-pressed',v===k));
   $('[data-turn="prev"]',root).disabled=!cursor;
   $('.t-frac',root).textContent=(cursor+1)+' / '+num;
   next.textContent=cursor===num-1?(openQ?'收起自测':'试一题 →'):'下一步 →';
   qu.hidden=!openQ;
   done()
  }
  function record(){
   saved.i=cursor;saved.v=v;memory.last=root.id;
   done();remember();badge()
  }
  function answer(yes,why){
   feed.className='t-feedback '+(yes?'t-ok':'t-bad');
   feed.innerHTML=(yes?'<b>答对了。</b>':'<b>再试一次。</b>')+why;
   if(yes)saved.done=true;
   record();
   if(feed.getBoundingClientRect().bottom>innerHeight-12)feed.scrollIntoView({block:'nearest'})
  }
  const numberInput=$('.t-number input',root);
  if(ex.numeric){
   $('.t-number',root).onsubmit=e=>{
    e.preventDefault();const raw=numberInput.value.trim().replace(/[，,]/g,'');
    const ok=/^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Math.abs(Number(raw)-ex.numeric[0])<1e-11;
    answer(ok,ok?ex.numeric[2]:ex.numeric[3])
   };
   numberInput.oninput=()=>{feed.textContent=''}
  }
  function resetQuiz(){
   feed.textContent='';
   if(numberInput)numberInput.value='';
   $$('.t-choice',qu).forEach(c=>{c.classList.remove('t-yes','t-no');c.setAttribute('aria-pressed','false')})
  }
  function go(k,m=v,show=false){
   const changed=v!==m;cursor=getIndex(k,num);v=getIndex(m,views.length);openQ=show;
   if(changed||cursor===0)resetQuiz();
   paint();record()
  }
  root.addEventListener('click',ev=>{
   const btn=ev.target.closest('button[data-turn]');if(!btn||btn.disabled)return;
   const cmd=btn.dataset.turn;
   if(cmd.startsWith('ans')){
    const n=Number(cmd.slice(3)),yes=n===quiz[2];
    resetQuiz();btn.setAttribute('aria-pressed','true');btn.classList.add(yes?'t-yes':'t-no');
    answer(yes,quiz[3][n]);return
   }
   if(cmd==='math'){feed.className='t-feedback';feed.textContent=ex.numeric[2];if(feed.getBoundingClientRect().bottom>innerHeight-12)feed.scrollIntoView({block:'nearest'});return}
   if(cmd==='reset')go(0,0);
   else if(cmd.startsWith('opt'))go(cursor,Number(cmd.slice(3)));
   else if(cmd==='prev')go(cursor-1);
   else if(cmd==='next'&&cursor===num-1)go(cursor,v,!openQ);
   else if(cmd==='next')go(cursor+1);else go(Number(cmd));
   const rail=$('.t-rail',root),nav=$('.t-actions',root),rect=rail.getBoundingClientRect();
   if(openQ){
    if(qu.getBoundingClientRect().bottom>innerHeight-20)qu.scrollIntoView({block:'nearest'});
   }else if(cmd==='reset'||rect.top<by('drawer').parentElement.offsetHeight+3||nav.getBoundingClientRect().bottom>innerHeight+24){
    if(cmd==='reset'||cmd.startsWith('opt'))root.scrollIntoView({block:'start',behavior:'instant'});
    else rail.scrollIntoView({block:'start',behavior:'instant'})
   }
  });
  paint();hosts.set(id,root);
  indexRows.push({dest:root,title:sec(sid)+' · 分步例题',text:title+' '+name+' '+intro});
  indexRows.push({dest:root,title:sec(sid)+' · 先认两个词',text:firstWords[id].join(' '),prepare:()=>{$('.t-gloss',root).open=true}});
  views.forEach((rows,j)=>rows.forEach(([art,h,txt,formula],k)=>{
   const dummy=document.createElement('div');dummy.innerHTML=[options[j],h,txt,formula].filter(Boolean).join(' ');
   const text=dummy.textContent;
   if(indexRows.some(row=>row.dest===root&&row.text===text))return;
   indexRows.push({dest:root,title:sec(sid)+' · '+name+' · 第 '+(k+1)+' 步',text,prepare:()=>go(k,j)})
  }));
 }
 lessons.forEach(install);

 const quizMaps=revisionFigures;
 const emMap={"aim":"P2","size":"P1","scam":"P2","course":"P4","bank":"P1","law":"P2","legal":"P1","dlt":"P3","sign":"P3","privacy":"P2","hashprob":"P3","fork":"P2","fee":"P3","halving":"P2","eoa":"P3","price":"P2","eip":"P1","token":"P2","pow":"P2","mixed":"P2","env":"P3","shell":"P2","path":"P0","make":"P2","tools":"P1","cloud":"P1","keys":"P3","basefee":"P2","trial":"P3","title":"P2","cross":"P1","auto":"P3","addr":"P3","limit":"P2","assess":"P4","carboncost":"P3","lsfiles":"P3","runanvil":"P2","onlyerc":"P2","perm444":"P2"};
 const moreMaps=[];
 for (const [k,secid,title,...rest] of quizMaps){
  const host=by(secid).querySelector('.tutorial'),marker=host.querySelector('.keyline')||host.querySelector('.woptional')||host.querySelector('.learnActions');
  const art=rest.slice(0,3).map(n=>n.split(' '));
  if(art.some(a=>a.length<3))throw Error(k);
  const plate=path3(art.map(([ico,verb,...detail])=>[ico,verb,detail.join(' ')]),rest.slice(3,5),1);
  const tile=document.createElement('details');
  tile.className='ev-figure';tile.id='m-'+k;
  tile.innerHTML=`<summary>${emBadge(emMap[k])} 图解 · ${title}</summary><div class="t-picture">${plate}</div><p>${rest[5]}</p>`;
  marker.before(tile);
  moreMaps.push({sid:secid,anchor:tile.id,name:title});
  indexRows.push({dest:tile,title:sec(secid)+' · 考题图解',text:title+' '+rest[5]})
 }
 moreMaps.push({sid:'s4-5',anchor:'m-threshold',name:'容错门槛与七人三轮'});
 moreMaps.sort(byNumber);
 const mapWrap=$('.t-statics',links);
 mapWrap.insertAdjacentHTML('beforeend',`<div class="t-group"><div class="t-gname">模拟做题 · 知识图解</div><div>${moreMaps.map(direct).join('')}</div></div>`);
 const edgeNote=document.createElement('details');edgeNote.className='ev-figure';edgeNote.id='rebase-edge';
 edgeNote.innerHTML='<summary>P2 · 会解释　正好偏离 5% 时要调整吗？</summary><p>目标 1，市价 0.95。偏离是 |0.95 − 1| ÷ 1 = 5%。先看题目写的符号，再决定要不要计算。</p><div class="t-picture">'+chips(['严格大于 5%','大于或等于 5%'],['不触发，仍有 100 枚','触发后再代公式'],0)+'</div><p>若触发且题目指定用课件第 18 页印出的式子，100 × 1 ÷ 0.95 ≈ 105.26 枚。这个结果与低价收缩的直觉方向相反。题目没有写清时，分别交代触发条件和所用公式。上面的跟练直接给定调整幅度。</p>';
 by('t-rebase').after(edgeNote);




 const shortcuts=[
 ['s1-1','arb','用 100 枚币试算价差'],
 ['s3-1','allow','分开看授权和转账'],
 ['s5-1','keytree','换了手机找不到原账户'],
 ['s6-1','foundry','认一认测试环境和练习链'],
 ['s7-1','caller','从调用者看为什么要授权两次'],
 ['s8-2','holdings','画出申购后现金去哪了']
 ];
 for(const [sec,dest,txt] of shortcuts){
  const el=by(sec).querySelector('.keyline');
  el?.insertAdjacentHTML('beforebegin','<div class="t-try"><a href="#t-'+dest+'">图解 · '+txt+' →</a></div>')
 }
 for(const id of ['s1-3','s1-6','s3-5']){
  const el=by(id).querySelector('.tutorial .diagram');
  if(!el)continue;
  const wrap=document.createElement('details');wrap.className='wsrc wrapfig';wrap.innerHTML='<summary>查看整张流程图</summary>';
  el.before(wrap);wrap.append(el)
 }
 for(const id of ['s3-2','s5-2','s6-2']){
  const el=by(id).querySelector('.tutorial .wbridge');
  if(!el)continue;
  const wrap=document.createElement('details');wrap.className='wsrc';wrap.innerHTML='<summary>展开文字速记</summary>';
  el.before(wrap);wrap.append(el)
 }

 badge();
 function changeMode(key){hosts.forEach(host=>{host.open=key!=='1'})}
 return {indexRows,changeMode};
})();


const query=by('query'),list=by('matches'),finder=by('search');
const index=[];let cursor=0, foundTimer;
let counter=0;
for(const s of sections){
 let elements=$$('h1,h2,h3,h4,p,tr,li:not(.question),.qtext,.recall-title,.switch-row,pre,figcaption,.hero-bar,.keyline,.priorityRow,.quizsample,.wbridge,.whead strong,.em-do,.em-sub,.em-notehead',s)
 elements.forEach(el=>{
  if(el.closest('.tutor,.wstage,.bboard,.bchallenge,.bfill,.bopts,.wloanout,.fresult,.wtry,.wquiz')||el.closest('.explain')||el.closest('.text-version')||el.matches('li:has(p)'))return;
  let text=(el.id==='mm-caption'?'全课思维导图':el.textContent).trim().replace(/\s+/g,' ');if(!text)return;
  const dest=el.matches('h1,h2,h3')?s:el;
  if(!dest.id){dest.id='line'+(++counter);dest.setAttribute('data-loc','')}
  const parts=text.toLowerCase();
  index.push({text,parts,dest,title:el.id==='mm-caption'?'第 10 章 · 全课思维导图':s.dataset.title});
 })
}
for(const row of tutorials.indexRows)index.push({...row,parts:row.text.toLowerCase()});
const suggestions=['recap','mm-caption','s10-6','s1-3','s4-4','s5-2','s7-6','s8-5','s9-1','s9-4'].map(id=>index.find(row=>row.dest.id===id));
function moveCursor(n,scroll){
 const a=$$('a',list);cursor=(n+a.length)%Math.max(a.length,1)
 a.forEach((l,i)=>l.classList.toggle('pick',i===cursor));if(scroll&&a[cursor])a[cursor].scrollIntoView({block:'nearest'});
}
function results(){
 let q=query.value.toLowerCase().trim();list.replaceChildren();
 const rank=row=>row.dest.closest('#contents')?3:row.dest.tagName==='SECTION'?0:row.dest.tagName==='FIGCAPTION'?2:1;
 let hits=q?index.filter(row=>row.parts.includes(q)).sort((a,b)=>rank(a)-rank(b)):suggestions;
 by('stats').textContent=q?(hits.length?('找到 '+hits.length+' 处'+(hits.length>120?'，显示前 120 处':'')):'没有找到匹配内容，试试更短的词。'):'常用章节';
 for(let item of hits.slice(0,120)){
  const a=document.createElement('a'),b=document.createElement('b');a.href='#'+item.dest.id;b.textContent=item.title;
  a.append(b);
  if(q){const pos=item.parts.indexOf(q),s=document.createElement('span'),m=document.createElement('mark');m.textContent=item.text.slice(pos,pos+q.length);
    s.append((pos>30?'…':'')+item.text.slice(Math.max(0,pos-30),pos),m,item.text.slice(pos+q.length,pos+q.length+61)+(item.text.length>pos+q.length+61?'…':''));
    a.append(s)
  }
  a.onclick=ev=>{
   ev.preventDefault();ev.stopPropagation();finder.close();item.prepare?.();jump(item.dest);
   let t=item.dest.matches('section')?item.dest.firstElementChild:item.dest;
   if(t.classList.contains('alias'))t=t.nextElementSibling;
   document.querySelector('.found')?.classList.remove('found');t.classList.add('found');clearTimeout(foundTimer);foundTimer=setTimeout(()=>t.classList.remove('found'),2400)
  }
  list.append(a)
 }
 list.scrollTop=0;moveCursor(0,false)
}
function showSearch(){open(finder);results();query.focus();query.select()}
by('find').onclick=showSearch;query.oninput=results
if(!/Mac|iPhone|iPad/i.test(navigator.platform))$('#find kbd').textContent='Ctrl K'
document.addEventListener('keydown',e=>{
 if(e.isComposing||training.showing())return;
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();showSearch();return}
 if(e.key==='Escape'&&!dialogs.some(o=>o.open)){prefs(false);if(mobile.matches)drawer(false)}
 if(finder.open){if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();moveCursor(cursor+(e.key==='ArrowDown'?1:-1),true)}
 if(e.key==='Enter'&&e.target===query){e.preventDefault();$('a.pick',list)?.click()}}
 if(bd.classList.contains('drawer-show')&&e.key==='Tab'){
   const focusable=$$('a,button',by('navpanel')).filter(el=>el.offsetHeight);const first=focusable[0],end=focusable[focusable.length-1];
   if(e.shiftKey&&document.activeElement===first){end.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===end){first.focus();e.preventDefault()}
 }
})
hashGo();sync();
})()
