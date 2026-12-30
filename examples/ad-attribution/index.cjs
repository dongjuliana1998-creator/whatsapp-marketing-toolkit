'use strict'
function run({touches,orders}){
 const seen=new Map()
 for(const [store,id,buyer,value] of orders){
  const key=JSON.stringify([store,id])
  const ads=touches.filter(([b,p,a])=>b===buyer&&p&&a).map(([,p,a])=>p+':'+a)
  const row={store,id,buyer,value,first:ads[0]??null,last:ads.at(-1)??null}
  if(seen.has(key)&&JSON.stringify(seen.get(key))!==JSON.stringify(row))throw Error('Conflicting order')
  seen.set(key,row)
 }
 return [...seen.values()]
}

module.exports=run
if(require.main===module){
 const file=process.argv[2]
 const input=file?JSON.parse(require('node:fs').readFileSync(file,'utf8')):require('./input.json')
 console.log(JSON.stringify(run(input),null,2))
}
