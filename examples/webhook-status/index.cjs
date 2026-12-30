'use strict'
function run({entry}){
 const states=new Map(), stages=['sent','delivered','read']
 for(const {changes} of entry)for(const {value} of changes)for(const s of value.statuses||[]){
  const number=value.metadata?.phone_number_id
  if(!number||!s.id)throw Error('Missing message key')
  const key=JSON.stringify([number,s.id])
  const row=states.get(key)||{number,id:s.id,stage:null,failures:[]}
  if(stages.indexOf(s.status)>stages.indexOf(row.stage))row.stage=s.status
  if(s.status==='failed')row.failures=[...new Set([...row.failures,...(s.errors||[]).map(e=>e.code)])]
  states.set(key,row)
 }
 return [...states.values()]
}

module.exports=run
if(require.main===module){
 const file=process.argv[2]
 const input=file?JSON.parse(require('node:fs').readFileSync(file,'utf8')):require('./input.json')
 console.log(JSON.stringify(run(input),null,2))
}
