// Run from the repository root. The test clock is fixed for reproducible examples.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const site = require('../site')
const kit = require('../core')
const planners = require('../planners')
const read = p => fs.readFileSync(p,'utf8')
const files = ['docs','awesome-whatsapp-tools'].flatMap(dir =>
  fs.readdirSync(dir).filter(f=>f.endsWith('.md')).map(f=>dir+'/'+f))
assert.equal(files.length,25)
for(const file of [...files,'README.md','README.zh-CN.md','README.zh-TW.md']){
  for(const [,href] of read(file).matchAll(/\]\(([^)]+)\)/g)){
    if(!href.startsWith('https://'))assert.ok(fs.existsSync(path.resolve(path.dirname(file),href.split('#')[0])),href)
  }
}
for(const [i,[slug]] of site.data.entries()){
  const doc=read('docs/'+slug+'.md')
  assert.ok(read('docs/README.md').includes('('+slug+'.md)'))
  assert.ok(doc.includes(site.url(1,i)))
  assert.ok(doc.includes('cross-border-messaging-guide/blob/main/research/'))
  for(let l=0;l<3;l++)assert.ok(read(site.path(l,i)+'index.html').includes('docs/'+slug+'.md'))
}
assert.equal(kit.chat('+1 202 555 0147','A & B'),'https://wa.me/12025550147?text=A%20%26%20B')
assert.equal(kit.template('订单 {{1}}，包裹 {{2}}','O17\nP2').rendered,'订单 O17，包裹 P2')
assert.equal(kit.buttons('+12025550147','需要哪项帮助？','报价\n查单\n人工').interactive.action.buttons[1].reply.id,'choice_2')
assert.equal(kit.template('{{1}}，订单 {{2}} 已发出。谢谢 {{1}}','Alex\nO17').values.length,2)
const calc=(i,d={},time)=>planners.run(i,{...planners.example(i),...d},1,time).output
assert.equal(calc(0),'12025550147\n447700900123')
assert.match(calc(1),/A = 450 · B = 500.*\n.*5000/)
assert.match(calc(2),/45.4545%/)
assert.match(calc(3,{last:'2026-12-01T10:00'},Date.parse('2026-12-02T09:30')),/00:30:00/)
assert.match(calc(4,{day:'2026-12-30'}),/2026-12-30 20:00 → 2026-12-31 04:00/)
assert.match(calc(5,{first:'2026-12-30T09:00'}),/401–530 \(130\)/)
assert.match(calc(6,{day:'2026-12-30'}),/17:00 → 2026-12-30 19:00/)
assert.match(calc(7),/2300[\s\S]+350/)
assert.match(calc(8,{volume:100,hours:1}),/^17 人/)
const payload=JSON.parse(planners.example(9).payload)
Object.assign(payload.statuses[0],{status:'failed',errors:[{code:131026}]})
assert.equal(JSON.parse(calc(9,{payload:JSON.stringify(payload)}))[1].errors[0],131026)
console.log('16 guides, directory, README links and worked examples passed')
