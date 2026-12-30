'use strict'
function run({brand,purpose,events}){
 const state=new Map()
 for(const [b,user,p,n,action] of events){
  if(!b||!user||!p||!Number.isSafeInteger(n)||!['deny','allow'].includes(action))throw Error('Invalid consent event')
  if(brand!==b||purpose!==p)continue
  const old=state.get(user)
  if(!old||n>old.n||(n===old.n&&action==='deny'))state.set(user,{n,action})
 }
 return [...state].filter(([,x])=>x.action==='allow').map(([user])=>user)
}

module.exports=run
if(require.main===module){
 const file=process.argv[2]
 const input=file?JSON.parse(require('node:fs').readFileSync(file,'utf8')):require('./input.json')
 console.log(JSON.stringify(run(input),null,2))
}
