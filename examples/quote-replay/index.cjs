'use strict'
function run({fixedA,fixedB,per100B,perDelivery,outbound,billable,replies}){
 if(billable>outbound||![fixedA,fixedB,per100B,perDelivery,outbound,billable,...replies].every(x=>Number.isSafeInteger(x)&&x>=0))throw Error('Invalid count or price')
 return replies.map(inbound=>{
  const base=billable*perDelivery
  const a=base+fixedA,b=base+fixedB+Math.round((outbound+inbound)*per100B/100)
  return {inbound,a,b,lower:a===b?'tie':a<b?'A':'B'}
 })
}

module.exports=run
if(require.main===module){
 const file=process.argv[2]
 const input=file?JSON.parse(require('node:fs').readFileSync(file,'utf8')):require('./input.json')
 console.log(JSON.stringify(run(input),null,2))
}
