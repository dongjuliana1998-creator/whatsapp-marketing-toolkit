'use strict'
function run({messages}){
 const contacts=new Map()
 for(const [brand,buyer,id,duty] of messages){
  if(!brand||!buyer||!id||!duty)throw Error('Missing CRM field')
  const key=JSON.stringify([brand,buyer])
  if(!contacts.has(key))contacts.set(key,{brand,buyer,owner:duty,messages:[]})
  const rows=contacts.get(key).messages
  if(!rows.includes(id))rows.push(id)
 }
 return [...contacts.values()]
}

module.exports=run
if(require.main===module){
 const file=process.argv[2]
 const input=file?JSON.parse(require('node:fs').readFileSync(file,'utf8')):require('./input.json')
 console.log(JSON.stringify(run(input),null,2))
}
