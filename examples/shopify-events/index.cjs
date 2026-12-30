'use strict'
function run({paid,queue}){
 const sent=new Map(),closed=new Set(paid.map(x=>JSON.stringify(x)))
 for(const [store,type,id,parcel] of queue){
  if(!store||!id||!['ship','recover'].includes(type))throw Error('Invalid event')
  if(type==='recover'&&closed.has(JSON.stringify([store,id])))continue
  if(type==='ship'&&!parcel)throw Error('Missing fulfillment')
  const key=type==='ship'?[store,type,id,parcel]:[store,type,id]
  sent.set(JSON.stringify(key),key)
 }
 return [...sent.values()]
}

module.exports=run
if(require.main===module){
 const file=process.argv[2]
 const input=file?JSON.parse(require('node:fs').readFileSync(file,'utf8')):require('./input.json')
 console.log(JSON.stringify(run(input),null,2))
}
