// Run with node tests/check.mjs. No packages or browser needed.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Script } from 'node:vm'
const read = name => readFileSync(new URL('../'+name, import.meta.url), 'utf8')
const home = read('index.html')
const focus = read('materials/focus.html')
const questions = JSON.parse(read('questions.js').split('const revisionQuestions = ')[1].trim().slice(0,-1))
const topics = read('topics.js')
const app = read('app.js')
const css = read('styles.css')
const priorities = ['P0','P1','P2','P3','P4','P5']
const modes = [...home.matchAll(/data-guide="(\d)" aria-pressed="(true|false)">([^<]+)</g)]
const pair = [['0','true','完整阅读'],['1','false','考点优先']]
assert.deepEqual(modes.map(m=>m.slice(1)), [...pair,...pair])
const legend = home.match(/class="em-legend">(.+?)<\/div>/)[1]
assert.deepEqual([...legend.matchAll(/data-rank="([^"]+)"/g)].map(m=>m[1]),priorities)
for (const code of priorities) {
  assert(css.includes('data-rank="'+code+'"'),code)
  assert(focus.includes(code),code)
}
for (const [,code] of home.matchAll(/data-(?:rank|code)="([^"]+)"/g)) assert(priorities.includes(code),code)
for (const [,code,label] of home.matchAll(/data-rank="([^"]+)"[^>]*>(?:\d+ )?<i>([^<]+)<\/i>/g)) assert.equal(label,code)
assert.doesNotMatch(home+app+focus+topics,/跟着学|完整讲义|A\+ (?:级|· 重点练习)|S 级/)
for (const src of [app,topics,read('questions.js')]) new Script(src)
const keys = [
  'CBDCAAADCABABBBBBABBAADABBADADBBBBABAABBBBBBBAABABCEBABBACC',
  'DCADAADABAADDCABCDACBBABABCCBCABABAABBAAABAAAABBBAABBABABBBB'
]
const badges = [...home.matchAll(/data-em-q="(\d-\d+)" data-rank="([^"]+)"/g)]
const ranks = new Map(badges.map(m=>[m[1],m[2]]))
assert.equal(questions.length,119)
assert.equal(ranks.size,119)
assert.equal(badges.length,119)
assert.equal(questions.reduce((n,q)=>n+q.o.length,0),357)
assert.equal(questions.filter(q=>q.o.length===2).length,62)
assert.deepEqual(questions.filter(q=>q.added).map(q=>q.id),['1-16','1-59','2-29','2-58','2-59','2-60'])
const count = {}
for (const [j,q] of questions.entries()) {
  const n = j < 59 ? 1 : 2, i = j < 59 ? j+1 : j-58
  const id = n+'-'+i
  assert.equal(q.id,id)
  assert.equal(q.i,i)
  assert.equal(q.n,n)
  assert.equal('ABCDE'[q.a],keys[n-1][i-1],id)
  assert(q.a >= 0 && q.a < q.o.length,id)
  assert(q.zh && q.q && q.why && q.o.length===q.zo.length,id)
  assert.equal(q.notes.length,5,id)
  assert.equal(q.notes[2].length,q.o.length,id)
  assert(q.notes.flat().every(x=>x.trim().length>0),id)
  assert.equal(q.rank[0],ranks.get(id),id)
  assert(focus.includes('id="page-'+q.rank[1]+'"'),id)
  assert(home.includes('id="'+q.s+'"'),id)
  assert(topics.includes('"'+q.path[0]+'":'),id)
  assert(Number.isInteger(q.path[1]) && q.path[1]>=0 && q.path[1]<=20,id)
  for (const key of [q.s,'c'+q.s[1]]) count[key]=(count[key]||0)+1
}
for (const [key,n] of Object.entries(count)){
  const label=key.startsWith('c')?'练本章':'练这'
  assert(home.includes('data-bank="'+key+'">'+label+' '+n+' 题'),key)
}
for (let i=1;i<=30;i++) assert(focus.includes('id="page-'+i+'"'))
for (const link of focus.matchAll(/href="\.\.\/index\.html#([^"]+)"/g))
  assert(link[1]==='practice'||home.includes('id="'+link[1]+'"'),link[1])
for (const f of ['index.html','questions.js','topics.js','styles.css','app.js','materials/focus.html','materials/mindmap.svg','labs/lab1.html','labs/lab2.html']) {
  assert.doesNotMatch(read(f),/file:\/\/|\/Users\/|\/private\/tmp\/|[a-f0-9]{64}\b|-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:href|src)="[^":]+\.pdf\b/i,f)
}
console.log('OK · 119 questions / 357 choices / 6 additions / '+Object.keys(count).filter(x=>x.startsWith('s')).length+' sections')
