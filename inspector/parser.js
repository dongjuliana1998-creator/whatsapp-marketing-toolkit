'use strict'
// Keep only bounded diagnostic fields. Never return a raw message or customer object.
function inspectPayload(payload) {
  const out = []
  const list = v => Array.isArray(v) ? v : []
  const present = x => typeof x === 'string' ? !!x.trim() : Number.isSafeInteger(x)
  const kinds = ['text','image','audio','video','document','button','interactive','location','contacts','sticker','reaction','order','system','unsupported']
  const states = ['sent','delivered','read','failed','deleted']
  function add(provider, event, item, ref, source, click, scope) {
    const seconds = /^\d{9,11}$/.test(String(item.timestamp)) ? Number(item.timestamp) : null
    const errors = list(item.errors).map(e=>String(e?.code)).filter(v=>/^\d{1,6}$/.test(v)).slice(0,10)
    out.push({provider,event,seconds,errors,source:present(ref?.[source]),click:!!click && present(ref?.[click]),
      key: typeof item.id==='string' && item.id ? JSON.stringify([scope,item.id,event,seconds,errors]) : null})
  }
  for(const entry of list(payload?.entry)) for(const change of list(entry?.changes)){
    const v=change?.value, scope=[entry?.id,v?.metadata?.phone_number_id]
    for(const m of list(v?.messages)) if(m?.id)
      add('Meta',kinds.includes(m.type)?m.type:'other',m,m.referral,'source_id','ctwa_clid',scope)
    for(const s of list(v?.statuses)) if(s?.id && s.status)
      add('Meta',states.includes(s.status)?s.status:'other-status',s,null,null,null,scope)
  }
  if(['add_user','update_user'].includes(payload?.event) && payload.data){
    let ref=payload.data.ad_referral
    if(typeof ref==='string') try{ref=JSON.parse(ref)}catch{ref=null}
    add('SaleSmartly',payload.event,{},ref,'ad_id',null,null)
  }
  const eight = payload?.payload?.referral || payload?.referral
  if(eight && ('sourceId' in Object(eight) || 'ctwaClid' in Object(eight)))
    add('8x8','referral',{},eight,'sourceId','ctwaClid',null)
  if(!out.length) throw Error('No supported events / 没有可识别的事件')
  return out
}
function journal(){
  let rows=[],seen=new Set(),duplicates=0
  return {
    ingest(payload){
      const events=inspectPayload(payload)
      for(const row of events){
        if(row.key && seen.has(row.key)){duplicates++;continue}
        if(row.key) seen.add(row.key)
        rows.push(row)
        if(rows.length>200) seen.delete(rows.shift().key)
      }
    },
    snapshot(){
      return {duplicates,events:rows.map(({key,...safe},i)=>({...safe,arrival:i+1})).sort((a,b)=>(a.seconds??Infinity)-(b.seconds??Infinity))}
    }
  }
}
if(typeof module!=='undefined') module.exports={inspectPayload,journal}
