const assert=require('node:assert/strict')
const {createHmac}=require('node:crypto')
const {once}=require('node:events')
const {hook,ui}=require('./server.cjs')('fixture','verify')
const {inspectPayload}=require('./parser')
async function run(){
  for(const s of [hook,ui])await once(s.listen(0,'127.0.0.1'),'listening')
  const u=s=>'http://127.0.0.1:'+s.address().port
  const path=u(hook)+'/webhook'
  const check=path+'?hub.mode=subscribe&hub.challenge=012&hub.verify_token='
  assert.equal(await (await fetch(check+'verify')).text(),'012')
  assert.equal((await fetch(check+'wrong')).status,403)
  const post=(body,raw=body)=>fetch(path,{method:'POST',body,headers:{'X-Hub-Signature-256':'sha256='+createHmac('sha256','fixture').update(raw).digest('hex')}})
  const status={id:'private',timestamp:'1798000005',status:'failed',errors:[{code:131026,title:'private'}]}
  const body=JSON.stringify({object:'whatsapp_business_account',entry:[{changes:[{value:{
    statuses:[status,{...status,status:'delivered',timestamp:'1798000003',errors:[]}]}}]},{changes:[{value:{
    messages:[{id:'private2',timestamp:'1798000001',type:'text',text:{body:'private'},referral:{source_id:'private',ctwa_clid:'private'}}]}}]}]},null,2)
  assert.equal((await post(body+' ',body)).status,401)
  assert.equal((await fetch(path,{method:'POST',body})).status,401)
  assert.equal((await post('{')).status,400)
  assert.equal((await post('{}')).status,422)
  assert.equal((await post('x'.repeat(1048577))).status,413)
  for(let i=0;i<2;i++)assert.equal((await post(body)).status,200)
  assert.equal((await fetch(u(hook)+'/events')).status,404)
  assert.equal((await fetch(u(ui)+'/')).status,200)
  const result=await (await fetch(u(ui)+'/events')).json()
  assert(!JSON.stringify(result).includes('private'))
  assert.equal(result.duplicates,3)
  assert.deepEqual(result.events.map(e=>e.event),['text','delivered','failed'])
  assert(result.events[0].source&&result.events[0].click)
  assert.deepEqual(result.events[2].errors,['131026'])
  for(const ad_referral of [{ad_id:12},'{"ad_id":12}'])assert(inspectPayload({event:'update_user',data:{ad_referral}})[0].source)
  assert(inspectPayload({referral:{ctwaClid:'example'}})[0].click)
  console.log('PASS HTTP challenge, raw signature, malformed, limit, isolation, retry, order, redaction, adapters')
}
run().finally(()=>{ui.close();hook.close()})
