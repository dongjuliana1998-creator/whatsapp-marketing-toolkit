'use strict'
const $=id=>document.getElementById(id)
const locales=['en','zh-CN','zh-TW']
const slugs=site.data.map(x=>x[1])
const names=site.names
const hints=[
  ['Enter a number with country code. The visitor chooses whether to send the draft.','输入含国家码的号码，访客打开聊天后自行决定是否发送。','輸入含國碼的號碼，訪客開啟對話後自行決定是否傳送。'],
  ['Download a PNG for a booth or catalog. Scan it before printing.','下载 PNG 用于展位或目录。印刷前请扫码核对号码和文案。','下載 PNG 用於攤位或型錄。印刷前請掃碼核對號碼與文案。'],
  ['Use {{1}}, {{2}} in the body. Leave samples blank for fixed text.','正文使用 {{1}}、{{2}}。没有变量时清空示例值。','內文使用 {{1}}、{{2}}。沒有變數時清空範例值。'],
  ['Select a phrase, then apply a style. Copy the marked text into your chat.','选中文字后点样式，再将带格式符的文案复制到聊天中。','選取文字後點選樣式，再將含格式符號的文字複製到對話中。'],
  ['Draft Cloud API JSON for an active service conversation. Use 1–3 distinct plain labels, up to 20 characters each.','为服务窗口内的对话生成 Cloud API JSON。填写 1–3 个不同的纯文本按钮，每个最多 20 个字符。','為服務視窗內的對話產生 Cloud API JSON。填寫 1–3 個不同的純文字按鈕，每個最多 20 個字元。'],
  ['Checks positional braces, first-use order and example count. Approval is up to Meta.','检查数字变量括号、首次出现顺序与示例数量。最终审核由 Meta 决定。','檢查數字變數括號、首次出現順序與範例數量。最終審核由 Meta 決定。']
]
const labels={
  phone:['Phone with country code','含国家码的号码','含國碼的號碼'],
  text:['Message','消息正文','訊息內文'],
  header:['Heading (optional)','标题（可选）','標題（選填）'],
  values:['Sample values · one per line','示例值 · 每行一个','範例值 · 每行一個'],
  titles:['Button titles · one per line','按钮文案 · 每行一个','按鈕文字 · 每行一個']
}
const errors={
  phone:['Use 7–15 digits, including country code. No leading zero.','请填写含国家码的 7–15 位数字，首位不能是 0。','請填寫含國碼的 7–15 位數字，首位不能是 0。'],
  brace:['Use double braces around positive numbers, e.g. {{1}}.','请使用双花括号和正整数，如 {{1}}。','請使用雙大括號和正整數，如 {{1}}。'],
  order:['Start at {{1}} and introduce new variables without gaps.','从 {{1}} 开始按顺序添加新变量，不要跳号。','從 {{1}} 開始依序新增變數，不要跳號。'],
  values:['Provide one nonempty line per unique variable.','每个不同的变量对应一行非空示例。','每個不同的變數對應一行非空範例。'],
  empty:['Enter a message.','请填写正文。','請填寫內文。'],
  body:['Use 1–1024 characters.','正文应为 1–1024 字符。','內文應為 1–1024 字元。'],
  buttons:['Use 1–3 unique titles of up to 20 characters.','请填写 1–3 个不同的按钮名，每个最多 20 字符。','請填寫 1–3 個不同的按鈕名稱，每個最多 20 字元。'],
  qr:['Shorten the message to fit a QR code.','请缩短预填消息以便生成二维码。','請縮短預填訊息以便產生 QR Code。']
}
let lang
const t=(...a)=>a[lang]
let tab, output, ext, drafts={}
function example(i){
  if(i>=6)return planners.example(i-6)
  const sample={phone:'+1 202 555 0147',text:t('Hi, could I get your catalog?','您好，可以发一份产品目录吗？','您好，可以傳一份產品型錄嗎？')}
  if(i===2||i===5) return {header:t('Order update','订单更新','訂單更新'),text:t('Hi {{1}}, order {{2}} has shipped.','您好 {{1}}，订单 {{2}} 已发货。','您好 {{1}}，訂單 {{2}} 已出貨。'),values:'Alex\nA-104'}
  if(i===3) return {text:t('*Summer catalog*\nSamples available today.','*夏季新品*\n今天可寄样。','*夏季新品*\n今天可寄樣。')}
  if(i===4) return {...sample,text:t('What would you like to see?','想先了解哪一项？','想先了解哪一項？'),titles:t('Catalog\nGet a quote','产品目录\n获取报价','產品型錄\n取得報價')}
  return sample
}
function qr(link){
  const code=qrcode(0,'M')
  code.addData(link,'Byte')
  try{code.make()}catch{throw Error('qr')}
  const n=code.getModuleCount(), canvas=$('code'), size=Math.ceil(820/(n+8))
  canvas.width=canvas.height=(n+8)*size
  const c=canvas.getContext('2d')
  c.fillStyle='#fff';c.fillRect(0,0,canvas.width,canvas.height)
  c.fillStyle='#102728'
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)
    if(code.isDark(y,x))c.fillRect((x+4)*size,(y+4)*size,size,size)
  canvas.hidden=false
}
function format(text){
  const re=/([*_~])([^*_~\n]+)\1/g
  let pos=0
  for(const match of text.matchAll(re)){
    const el=document.createElement({'*':'strong','_':'em','~':'s'}[match[1]])
    el.textContent=match[2]
    $('bubble').append(text.slice(pos,match.index),el)
    pos=match.index+match[0].length
  }
  $('bubble').append(text.slice(pos))
}
function update(){
  const b=$('bubble'),d=drafts[tab]
  for(const el of $('fields').querySelectorAll('input,textarea,select')) d[el.id]=el.value
  b.replaceChildren(); b.hidden=false; $('code').hidden=true
  $('raw').textContent=$('error').textContent=$('notice').textContent=''
  $('copy').disabled=$('save').disabled=true
  ext='txt'; output=''
  $('count').textContent=tab>=6?'':[...d.text].length+t(' chars',' 字符',' 字元')
  try{
    if(tab>=6){
      const r=planners.run(tab-6,d,lang)
      b.textContent=r.summary
      output=r.output
      ext=catalog[tab-6].page[2].toLowerCase()
    }else if(tab<=1){
      output=kit.chat(d.phone,d.text)
      b.textContent=d.text||'+'+kit.number(d.phone)
      if(tab===1){b.hidden=true;qr(output);ext='png'}
    }else if(tab===2||tab===5){
      const x=kit.template(d.text,d.values)
      if(tab===2){
        const h=document.createElement('strong'); h.textContent=d.header
        if(d.header)b.append(h,'\n')
        b.append(x.rendered);output=b.textContent
      }else{
        b.textContent=t('Checks passed','检查通过','檢查通過')+' · '+x.values.length+' ✓\n'+x.rendered
        output=JSON.stringify({body:d.text,exampleValues:x.values},null,2);ext='json'
      }
    }else if(tab===3){
      if(!d.text.trim()) throw Error('empty')
      format(d.text);output=d.text
    }else{
      const payload=kit.buttons(d.phone,d.text,d.titles)
      b.textContent=d.text
      for(const {reply} of payload.interactive.action.buttons){
        const div=document.createElement('div');div.textContent=reply.title;b.append(div)
      }
      output=JSON.stringify(payload,null,2);ext='json'
    }
    $('raw').textContent=output
    $('save').textContent=t('Save ','下载 ','下載 ')+ext.toUpperCase()
    $('copy').disabled=$('save').disabled=false
  }catch(err){
    $('error').textContent=tab>=6?err.message:(errors[err.message]||errors.empty)[lang];b.textContent='—'
  }
}
function render(){
  const data=drafts[tab]??=example(tab)
  $('name').textContent=names[lang][tab]
  $('sample').textContent=t('Reset example','恢复示例','還原範例')
  $('hint').textContent=tab>=6?site.data[tab][3][lang][2]:hints[tab][lang]
  $('copy').textContent=tab<2?t('Copy link','复制链接','複製連結'):t('Copy result','复制结果','複製結果')
  $('save').textContent=t('Download','下载','下載')
  $('result').textContent=t('Live preview','实时预览','即時預覽')
  $('fields').replaceChildren()
  if(tab===3){
    const tools=document.createElement('div');tools.className='formats'
    for(const [mark,label] of [['*',t('Bold','粗体','粗體')],['_',t('Italic','斜体','斜體')],['~',t('Strike','删除线','刪除線')]]){
      const btn=document.createElement('button');btn.textContent=label
      btn.onclick=()=>{
        const area=$('text'),a=area.selectionStart,z=area.selectionEnd
        if(a===z){$('notice').textContent=t('Select some text first.','请先选中文字。','請先選取文字。');area.focus();return}
        area.setRangeText(mark+area.value.slice(a,z)+mark,a,z,'select');area.focus();update()
      }
      tools.append(btn)
    }
    $('fields').append(tools)
  }
  for(const k of Object.keys(data)){
    if(tab>=6){
      const [kind,title]=catalog[tab-6].fields[k]
      const label=document.createElement('label')
      const el=document.createElement(kind==='zone'?'select':kind==='area'?'textarea':'input')
      if(kind==='area')el.rows=10
      else if(kind==='zone'){
        const zones=new Set(['UTC','Asia/Shanghai','America/Sao_Paulo','Europe/London',...(Intl.supportedValuesOf?.('timeZone')||['America/New_York','Asia/Tokyo','Asia/Taipei','Asia/Singapore','Asia/Kolkata','Europe/Paris'])])
        for(const z of [...zones].sort())el.add(new Option(z,z))
      }else if(['date','datetime-local'].includes(kind))el.type=kind
      else el.inputMode=['int','count','hour','end'].includes(kind)?'numeric':'decimal'
      el.id=k;el.value=data[k];el.autocomplete='off';el.spellcheck=false
      label.append(title[lang],el);$('fields').append(label)
      continue
    }
    if(tab===5&&k==='header')continue
    const label=document.createElement('label')
    const el=document.createElement(['phone','header'].includes(k)?'input':'textarea')
    if(k==='phone')el.type='tel'
    if(k==='text')el.rows=tab===3?7:3
    el.id=k;el.value=data[k];el.autocomplete='off';el.spellcheck=false;el.dir='auto'
    label.append(labels[k][lang],el);$('fields').append(label)
  }
  const next=widget||tab>=6?-1:[1,0,5,-1,-1,2][tab]
  $('next').hidden=next<0
  if(next>=0){
    $('next').textContent=names[lang][next]+' →'
    $('next').onclick=()=>{drafts[next]={...data};navigate(lang,next)}
  }
  update()
}
function bind(){
  $('sample').onclick=()=>{delete drafts[tab];render()}
$('fields').oninput=update
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(output);$('notice').textContent=t('Copied','已复制','已複製')}
  catch{const r=document.createRange();r.selectNodeContents($('raw'));getSelection().removeAllRanges();getSelection().addRange(r);$('notice').textContent=t('Press Ctrl/Cmd+C','请按 Ctrl/Cmd+C','請按 Ctrl/Cmd+C')}
}
$('save').onclick=()=>{
  const a=document.createElement('a')
  a.download='whatsapp-'+slugs[tab]+'.'+ext
  a.href=ext==='png'?$('code').toDataURL():URL.createObjectURL(new Blob([output],{type:ext==='json'?'application/json':'text/plain'}))
  a.click()
  if(a.href.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
  render()
}

// Navigation keeps drafts in this tab's memory, never in URLs or persistent storage.
const offline=location.protocol==='file:'
const widget=document.body.classList.contains('widget')
const first=widget?[0,-1]:[Number(document.body.dataset.lang),Number(document.body.dataset.tool)]
const root=new URL(site.page(...first).root||'./',location.href)
let timer
function boot(l,i,rebuild){
  clearInterval(timer)
  lang=l;tab=i
  if(rebuild){
    const {head,body}=site.page(l,i)
    document.documentElement.lang=locales[l]
    document.body.dataset.lang=l
    document.body.dataset.tool=i
    document.head.querySelectorAll('title,meta[name="description"],meta[property],meta[name="twitter:card"],link[rel="canonical"],link[rel="alternate"],script[type="application/ld+json"]').forEach(el=>el.remove())
    document.head.insertAdjacentHTML('beforeend',head)
    document.body.innerHTML=body
  }
  for(const a of document.querySelectorAll('a[data-tool]')){
    const j=Number(a.dataset.lang),k=Number(a.dataset.tool)
    if(offline)a.href=new URL(site.path(j,k)+'index.html',root).href
    a.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return
      e.preventDefault()
      navigate(j,k)
    }
  }
  $('language').onchange=e=>navigate(locales.indexOf(e.target.value),i)
  bindPublisher()
  if(tab>=0)bind()
  if(tab===9)timer=setInterval(()=>{
    const notice=$('notice').textContent
    update()
    $('notice').textContent=notice
  },1000)
}
function navigate(l,i,replace=false){
  const route=offline?'#page-'+l+'-'+i:new URL(site.path(l,i),root).pathname
  history[replace?'replaceState':'pushState']({l,i},'',route)
  boot(l,i,true)
  window.scrollTo(0,0)
}
function loadPage(){
  const old=slugs.indexOf(location.hash.slice(1))
  const requested=locales.indexOf(new URLSearchParams(location.search).get('lang'))
  const local=offline&&location.hash.match(/^#page-([012])-(-1|[0-9]|1[0-5])$/)
  if(local)return boot(+local[1],+local[2],true)
  if(old>=0||requested>=0)return navigate(requested<0?first[0]:requested,old<0?first[1]:old,true)
  if(offline)return boot(...first,true)
  for(let l=0;l<3;l++)for(let i=-1;i<site.data.length;i++){
    const path=new URL(site.path(l,i),root).pathname
    if(location.pathname===path||location.pathname===path+'index.html')return boot(l,i,true)
  }
  boot(...first,true)
}
function bindPublisher(){
 const settings=$('settings'),toggle=$('configure'),code=$('htmlCode')
 const labels=['English','简体中文','繁體中文']
 function refresh(){
  const i=Number($('embedTool').value),l=Number($('embedLang').value)
  code.value=site.embed(l,i,Number($('embedHeight').value),$('credit').checked)
  $('selectedTool').textContent=site.data[i][3][l][0]+' · '+labels[l]
  $('copied').textContent=''
  // HTML comes from a closed catalog. Use local assets for offline previews.
  $('framePreview').replaceChildren()
  if(!settings.hidden){
   const template=document.createElement('template')
   template.innerHTML=code.value
   const frame=template.content.querySelector('iframe')
   frame.src=new URL('embed/index.html'+new URL(frame.src).search,root).href
   $('framePreview').append(template.content)
  }
 }
 toggle.onclick=()=>{
  settings.hidden=!settings.hidden
  toggle.setAttribute('aria-expanded',String(!settings.hidden))
  refresh()
 }
 settings.onchange=refresh
 $('snippet').onclick=async()=>{
  try{
   await navigator.clipboard.writeText(code.value)
   $('copied').textContent=t('Copied · paste in an HTML block','已复制，请粘贴到 HTML 区块','已複製，請貼到 HTML 區塊')
  }catch{
   if(settings.hidden)toggle.click()
   code.focus();code.select()
   $('copied').textContent=t('Select Copy or press Ctrl/Cmd+C','请选择复制或按 Ctrl/Cmd+C','請選擇複製或按 Ctrl/Cmd+C')
  }
 }
 refresh()
 if(location.hash==='#embed'){
  toggle.click()
  $('embed').scrollIntoView()
 }
}
function mountWidget(){
 const q=new URLSearchParams(location.search)
 lang=locales.indexOf(q.get('lang'))
 tab=site.data.findIndex(x=>x[0]===q.get('tool'))
 if(tab<0||lang<0)return
 document.documentElement.lang=locales[lang]
 document.title=site.data[tab][3][lang][0]
 const main=document.querySelector('main')
 main.innerHTML='<h1></h1>'+site.page(lang,tab).panel
 main.querySelector('h1').textContent=document.title
 bind()
 if(tab===9)setInterval(()=>{
  const notice=$('notice').textContent
  update()
  $('notice').textContent=notice
 },1000)
}

if(widget)mountWidget()
else{
 window.addEventListener('popstate',loadPage)
 if(location.search||location.hash)loadPage()
 else boot(...first,false)
}
