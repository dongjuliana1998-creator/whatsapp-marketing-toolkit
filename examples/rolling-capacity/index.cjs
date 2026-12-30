'use strict'
function run({limit,reserve,at,events}){
 if(![limit,reserve].every(n=>Number.isSafeInteger(n)&&n>=0))throw Error('Invalid capacity')
 const time=s=>{
  if(!/(Z|[+-]\d\d:\d\d)$/.test(s)||!Number.isFinite(Date.parse(s)))throw Error('UTC offset required')
  return Date.parse(s)
 }
 return at.map(stamp=>{
  const t=time(stamp),users=new Set()
  for(const [,buyer,when] of events){
   const ts=time(when)
   if(!buyer)throw Error('Missing recipient')
   if(ts>t-86400000&&ts<=t)users.add(buyer)
  }
  return {at:stamp,used:users.size,available:Math.max(0,limit-users.size-reserve)}
 })
}

module.exports=run
if(require.main===module){
 const file=process.argv[2]
 const input=file?JSON.parse(require('node:fs').readFileSync(file,'utf8')):require('./input.json')
 console.log(JSON.stringify(run(input),null,2))
}
