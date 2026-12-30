const planners=(()=>{
const items=typeof module==='undefined'?catalog:require('./catalog')
const pad=n=>String(n).padStart(2,'0')
function stamp(d){
 return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')+'T'+pad(d.getHours())+':'+pad(d.getMinutes())
}
const sample={messages:[{id:'demo-1',type:'text',referral:{source_type:'ad',source_id:'42'}}],statuses:[{id:'demo-2',status:'delivered'}]}
function example(i){
 return Object.fromEntries(Object.entries(items[i].fields).map(([k,[, ,v]])=>[k,
 v==='now'?stamp(new Date(Date.now()-(i===3?3600000:0))):v==='today'?stamp(new Date()).slice(0,10):v==='hook'?JSON.stringify(sample,null,2):v]))
}
function run(i,inputs,l=0,now=Date.now()){
 const t=(...a)=>a[l],d={...inputs}
 const check=(ok,msg)=>{if(!ok)throw Error(msg||t('Check the values and ranges.','请检查输入值及范围。','請檢查輸入值及範圍。'))}
 const fmt=n=>{check(Number.isFinite(n));return Number(n.toFixed(4)).toString()}
 const result=(...lines)=>({output:lines.join('\n'),summary:lines[0]})
 for(const [k,[type,label]] of Object.entries(items[i].fields)){
  const v=String(d[k]??'').trim(),fail=label[l]+t(' · invalid input',' · 输入有误',' · 輸入有誤')
  check(v&&v.length<=2000000,fail)
  if(type==='datetime-local')check(stamp(new Date(v))===v,fail)
  if(type==='date')check(/^\d{4}-\d\d-\d\d$/.test(v)&&isFinite(Date.parse(v))&&new Date(v).toISOString().startsWith(v),fail)
  if(['area','zone','date','datetime-local'].includes(type))continue
  const n=Number(v)
  check(/^(?:\d+\.?\d*|\.\d+)$/.test(v)&&n<=1e10,fail)
  if(['int','count','hour','end'].includes(type))check(Number.isInteger(n),fail)
  if(['pos','int','end'].includes(type))check(n>0,fail)
  if(type==='pct')check(n<=100,fail)
  if(type==='hour'||type==='end')check(n<=(type==='hour'?23:24),fail)
  d[k]=n
 }
 const {volume,start,end,from,until}=d
 if(i===0){
  const numbers=new Set(),bad=[]
  let duplicates=0
  d.list.split(/\r?\n/).forEach((line,j)=>{
   if(!line.trim())return
   const n=line.replace(/[\s().-]/g,'').replace(/^(?:\+|00)/,'')
   if(!/^[1-9]\d{6,14}$/.test(n))bad.push(j+1)
   else if(numbers.has(n))duplicates++
   else numbers.add(n)
  })
  check(numbers.size,t('No usable international numbers.','没有可用的国际号码。','沒有可用的國際號碼。'))
  return {output:[...numbers].join('\n'),summary:t('Unique','去重后','去重後')+' '+numbers.size+' · '+t('Duplicates','重复','重複')+' '+duplicates+'\n'+t('Review rows','复核行号','複核行號')+' ('+bad.length+') '+(bad.slice(0,60).join(', ')||'—')+(bad.length>60?' …':'')}
 }
 if(i===1){
  const a=d.fixedA+volume*d.rateA,b=d.fixedB+volume*d.rateB
  const diff=d.rateA-d.rateB,cross=(d.fixedB-d.fixedA)/diff
  return result(Math.abs(a-b)<1e-8?t('Same cost','费用相同','費用相同'):(a<b?'A':'B')+t(' saves ',' 节省 ',' 節省 ')+fmt(Math.abs(a-b)),
   'A = '+fmt(a)+' · B = '+fmt(b),
   diff===0&&d.fixedA===d.fixedB?t('Identical quotes','报价一致','報價一致'):diff!==0&&cross>=0?t('Break-even volume ≈ ','持平条数 ≈ ','持平條數 ≈ ')+fmt(cross):t('No nonnegative crossover','非负区间无交点','非負區間無交點'))
 }
 if(i===2){
  check(d.won<=d.chats&&(!d.sales||d.won))
  const cost=d.ads+d.extra,net=d.sales*d.margin/100-cost
  return result('ROI = '+fmt(100*net/cost)+'%', 'ROAS = '+fmt(d.sales/d.ads)+'×',
   t('Net contribution','净贡献','淨貢獻')+' = '+fmt(net),t('Ad spend per chat','单次会话广告费','單次對話廣告費')+' = '+fmt(d.ads/d.chats),
   t('Purchase conversion','会话成交率','對話成交率')+' = '+fmt(100*d.won/d.chats)+'%')
 }
 if(i===3){
  const time=Date.parse(d.last)
  check(time<=now,t('Incoming time is in the future.','入站时间不能晚于现在。','入站時間不能晚於現在。'))
  const end=new Date(time+86400000),s=Math.ceil((end-now)/1000)
  return result(s<=0?t('Expired','已到期','已到期'):t('Remaining ','剩余 ','剩餘 ')+[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(pad).join(':'),
   end.toString(),end.toISOString(),t('Snapshot','快照','快照')+' '+new Date(now).toISOString())
 }
 if(i===4||i===6){
  check(start!==end&&(i===4||from!==until),t('Use different start and end hours.','起止整点不能相同。','起迄整點不能相同。'))
  const zoned=zone=>{
   const f=new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
   return time=>f.format(time)
  }
  const customer=zoned(d.dest),team=zoned(d.team),mid=Date.parse(d.day+'T00:00Z')
  const step=900000,ranges=[]
  // Scan UTC instants instead of assuming an offset on daylight saving days.
  for(let ts=mid-16*3600000;ts<mid+64*3600000;ts+=step){
   const a=customer(ts),h=+team(ts).slice(11,13)
   const hour=(Date.parse(a.slice(0,10)+'T00:00Z')-mid)/3600000+Number(a.slice(11,13))
   if(hour<start||hour>=(end<start?end+24:end))continue
   if(i===6&&!(from<until?h>=from&&h<until:h>=from||h<until))continue
   const last=ranges.at(-1)
   if(last&&last[1]===ts)last[1]+=step
   else ranges.push([ts,ts+step])
  }
  return result(ranges.reduce((n,[a,b])=>n+(b-a)/3600000,0)+t(' hours',' 小时',' 小時'),
   ...ranges.map(([a,b])=>d.dest+' '+customer(a)+' → '+customer(b)+'\n'+d.team+' '+team(a)+' → '+team(b)+'\nUTC '+new Date(a).toISOString()+' → '+new Date(b).toISOString()))
 }
 if(i===5){
  const n=Math.ceil(volume/d.size)
  check(n<=5000&&(n-1)*d.gap<=525600,t('Limit: 5,000 batches over 365 days.','最多 5000 批，跨度不超过 365 天。','最多 5000 批，跨度不超過 365 天。'))
  return result(n+t(' batches',' 批',' 批'),...Array.from({length:n},(_,j)=>{
   const first=j*d.size,last=Math.min(first+d.size,volume)
   return '#'+(j+1)+' · '+new Date(Date.parse(d.first)+j*d.gap*60000).toString()+' · '+(first+1)+'–'+last+' ('+(last-first)+')'
  }))
 }
 if(i===7){
  const hours=volume*d.share/100*d.minutes/60-d.review
  return result(t('Monthly net value','月净价值','月淨價值')+' = '+fmt(hours*d.wage-d.fee),
   t('Net hours','净工时','淨工時')+' = '+fmt(hours),
   t('Break-even resolutions','持平所需解决量','持平所需解決量')+' = '+Math.ceil((d.review+d.fee/d.wage)*60/d.minutes))
 }
 if(i===8){
  check(d.hours<=24&&d.away<100&&d.busy>0)
  const work=volume*d.minutes/60,cap=d.hours*(100-d.away)*d.busy/10000
  return result(Math.ceil(work/cap)+t(' agents',' 人',' 人'),t('Work hours','工作量（小时）','工作量（小時）')+' = '+fmt(work),
   t('Hours per agent','人均有效小时','人均有效小時')+' = '+fmt(cap))
 }
 const fail=t('Paste valid WhatsApp event JSON.','请粘贴有效的 WhatsApp 事件 JSON。','請貼上有效的 WhatsApp 事件 JSON。')
 let obj
 try{obj=JSON.parse(d.payload)}catch{check(false,fail)}
 const rows=[],arr=x=>Array.isArray(x)?x:[],scalar=x=>['string','number'].includes(typeof x)?x:undefined
 const blocks=obj?.entry?arr(obj.entry).flatMap(e=>arr(e?.changes).map(c=>c?.value)):[obj?.value??obj]
 for(const b of blocks){
  for(const m of arr(b?.messages))if(m?.id&&m.type)rows.push({event:'message',id:scalar(m.id),type:scalar(m.type),source_type:scalar(m.referral?.source_type),source_id:scalar(m.referral?.source_id)})
  for(const s of arr(b?.statuses))if(s?.id&&s.status)rows.push({event:'status',id:scalar(s.id),status:scalar(s.status),errors:arr(s.errors).map(e=>scalar(e?.code))})
 }
 check(rows.length,fail)
 return {summary:rows.length+t(' events',' 个事件',' 個事件')+'\n'+rows.slice(0,8).map(r=>[r.status||r.type,r.source_type,r.source_id,...(r.errors||[])].filter(Boolean).join(' · ')).join('\n'),output:JSON.stringify(rows,null,2)}
}
return {example,run}
})()
if(typeof module!=='undefined')module.exports=planners
