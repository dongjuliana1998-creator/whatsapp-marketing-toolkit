'use strict'
const el=id=>document.getElementById(id)
const live=['127.0.0.1','localhost'].includes(location.hostname)&&location.port==='8788'
let snapshot
function render(data){
  snapshot=data
  el('count').textContent=data.events.length+' events · '+data.duplicates+' duplicates'
  el('save').disabled=!data.events.length
  const tbody=document.querySelector('tbody')
  tbody.replaceChildren()
  for(const e of data.events){
    const row=tbody.insertRow()
    for(const v of [e.arrival,e.seconds?new Date(e.seconds*1000).toISOString():'—',e.provider,e.event,e.source?'✓':'—',e.click?'✓':'—',e.errors.join(', ')||'—'])row.insertCell().textContent=v
  }
}
function clearRows(){render({events:[],duplicates:0});el('notice').textContent=''}
el('clear').onclick=()=>{el('input').value='';clearRows()}
el('run').onclick=()=>{
  clearRows()
  try{
    const j=journal()
    j.ingest(JSON.parse(el('input').value))
    render(j.snapshot())
  }catch{el('notice').textContent='JSON 无效或未识别事件 / Invalid or unsupported payload'}
}
el('sample').onclick=()=>{
  const read={id:'a',status:'read',timestamp:'1798000003'}
  el('input').value=JSON.stringify({object:'whatsapp_business_account',entry:[{changes:[{value:{
    messages:[{id:'b',type:'text',timestamp:'1798000001',referral:{source_id:'example',ctwa_clid:'demo'}}],
    statuses:[read,{id:'a',status:'delivered',timestamp:'1798000002'},read,{id:'c',status:'failed',timestamp:'1798000004',errors:[{code:131026}]}]
  }}]}]},null,2)
  el('run').click()
}
el('save').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'}))
  a.download='diagnostics.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
clearRows()
if(live){
  el('mode').parentElement.replaceChildren(el('mode'),el('notice'))
  el('mode').textContent='Live · Meta /webhook · 已验签事件'
  async function poll(){
    try{
      const r=await fetch('/events')
      if(!r.ok)throw Error()
      render(await r.json());el('notice').textContent='Connected · 最近 200 条'
    }catch{el('notice').textContent='Disconnected · 数据未刷新'}
    setTimeout(poll,2500)
  }
  poll()
}
