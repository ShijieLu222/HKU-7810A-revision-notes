'use strict'
// One source of numbers drives the example, the diagram and the graded exercise.
const calcLessons = []
const fmt = (num,digits=8) => Number(num).toLocaleString('en-US',{maximumFractionDigits:digits})

function buildProblem(topic,values=[]) {
  const fields=[]
  const result=topic.make((label,options)=>{
    const preset=values[fields.length]
    const value=options.includes(preset)?preset:options[0]
    fields.push({label,options,value})
    return value
  })
  return {...result,fields,values:fields.map(x=>x.value)}
}

// Ensure a visibly different question even when two input combinations are equivalent.
function changeNumbers(topic,previous){
  const {fields}=previous
  const count=fields.reduce((total,x)=>total*x.options.length,1)
  const index=fields.reduce((i,x)=>i*x.options.length+x.options.indexOf(x.value),0)
  const start=1+Math.floor(Math.random()*(count-1))
  for(let i=0;i<count-1;i++){
    let key=(index+1+(start+i-1)%(count-1))%count
    const values=Array(fields.length)
    for(let j=fields.length-1;j>=0;j--){
      const opts=fields[j].options
      values[j]=opts[key%opts.length]
      key=Math.floor(key/opts.length)
    }
    const problem=buildProblem(topic,values)
    if(problem.prompt!==previous.prompt||problem.code!==previous.code)return problem
  }
  throw new Error('No alternate problem for '+topic.id)
}

function gradeStep(step,input){
  if(input===null||input===undefined||String(input).trim()==='')return null
  if(step.choices)return String(step.answer)===String(input)
  let raw=String(input).normalize('NFKC').trim().replace(/−/g,'-')
  if(/%/.test(step.unit||''))raw=raw.replace(/%$/,'').trim()
  if(!/^[+-]?(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(raw))return null
  const n=Number(raw.replaceAll(',',''))
  if(!Number.isFinite(n))return null
  return n===step.answer||Math.abs(n-step.answer)<Number.EPSILON*Math.max(1,Math.abs(step.answer))*2
}
