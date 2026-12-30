'use strict'
function run({cells}){
 const groups=new Map(),review=[]
 cells.forEach((v,i)=>{
  const key=typeof v==='string'?v.trim().replace(/[\s()-]/g,'').replace(/^(?:00|\+)/,''):''
  if(!/^[1-9]\d{6,14}$/.test(key))return review.push(i+1)
  if(!groups.has(key))groups.set(key,[])
  groups.get(key).push(i+1)
 })
 return {groups:Object.fromEntries(groups),review}
}

module.exports=run
if(require.main===module){
 const file=process.argv[2]
 const input=file?JSON.parse(require('node:fs').readFileSync(file,'utf8')):require('./input.json')
 console.log(JSON.stringify(run(input),null,2))
}
