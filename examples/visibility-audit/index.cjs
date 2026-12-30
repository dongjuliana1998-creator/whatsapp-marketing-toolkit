'use strict'
function run({owner,supervisor,observed}){
 const gaps=[]
 for(const [user,row] of Object.entries(observed)){
  const allowed=user===owner||user===supervisor
  for(const area of ['thread','profile']){
   const actual=row[area]
   if(typeof actual!=='boolean')gaps.push([user,area,'untested'])
   else if(actual!==allowed)gaps.push([user,area,actual?'excess':'blocked'])
  }
 }
 return gaps
}

module.exports=run
if(require.main===module){
 const file=process.argv[2]
 const input=file?JSON.parse(require('node:fs').readFileSync(file,'utf8')):require('./input.json')
 console.log(JSON.stringify(run(input),null,2))
}
