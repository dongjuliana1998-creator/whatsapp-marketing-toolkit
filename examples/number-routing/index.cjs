'use strict'
function run({teams,online,requests}){
 return requests.map(([number,owner])=>{
  const queue=Object.hasOwn(teams,number)?teams[number]:[]
  const available=queue.filter(x=>online.includes(x))
  return {number,owner,agent:available.includes(owner)?owner:available[0]??null}
 })
}

module.exports=run
if(require.main===module){
 const file=process.argv[2]
 const input=file?JSON.parse(require('node:fs').readFileSync(file,'utf8')):require('./input.json')
 console.log(JSON.stringify(run(input),null,2))
}
