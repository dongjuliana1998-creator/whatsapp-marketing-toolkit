// Shared by the static builder and in-memory tool switching. Only trusted editorial data is rendered here.
const site = (() => {
const base='https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/'
const languages=['en','zh-CN','zh-TW']
const prefixes=['','zh-cn/','zh-tw/']
const data=[
  [
    "whatsapp-link-generator",
    "link",
    "TXT",
    [
      [
        "WhatsApp Link Generator",
        "Create a free wa.me link with a prefilled message for your storefront, email signature or catalog. Copy the link or turn it into a QR code.",
        "Enter the country code and phone number.",
        "Write an opening message such as “Please send the B12 catalog”.",
        "Copy the link and test the destination before sharing.",
        "Will the message send automatically?",
        "No. The link opens a draft. The visitor can edit it and decide whether to send.",
        "Can I tell which booth the visitor came from?",
        "Include a different booth code in each draft. Visitors can edit the text, so treat it as a clue rather than verified attribution."
      ],
      [
        "WhatsApp 短链接生成器",
        "输入含国家码的号码和预填文案，免费生成 wa.me 聊天链接。可复制到独立站、邮件签名或转成展会二维码。",
        "输入国家码和手机号，去掉本地拨号前缀。",
        "填写访客视角的开场白，如“请发我 B12 展位的产品目录”。",
        "复制链接，先核对收件号码和文案，再发布。",
        "打开链接会自动发送消息吗？",
        "不会。访客看到的是可编辑的草稿，可以自行决定是否发送。",
        "怎样判断买家来自哪个展位？",
        "为不同展位设置不同的预填编号。访客可以修改文案，编号只适合辅助判断来源。"
      ],
      [
        "WhatsApp 短連結產生器",
        "輸入含國碼的電話號碼和預填文字，免費產生 wa.me 對話連結。可貼到官網、電子郵件簽名檔或轉成展場 QR Code。",
        "輸入國碼與手機號碼，移除本地撥號前綴。",
        "以訪客的口吻輸入「請傳給我 B12 攤位的產品型錄」。",
        "複製連結，確認收件號碼與文字後再分享。",
        "點開連結就會傳送訊息嗎？",
        "不會。訪客會看到可編輯的草稿，可以自行決定是否傳送。",
        "如何分辨買家來自哪個攤位？",
        "每個攤位可使用不同的預填編號。訪客能修改文字，編號僅供判斷來源時參考。"
      ]
    ]
  ],
  [
    "whatsapp-qr-code-generator",
    "qr",
    "PNG",
    [
      [
        "WhatsApp QR Code Generator",
        "Make a WhatsApp chat QR code locally and download a PNG for packaging, store signs or event badges. No sign-up or third-party QR service.",
        "Enter the business number with its country code.",
        "Keep the draft short so the code stays easy to scan.",
        "Download the PNG, retain the white border and scan a print at its final size.",
        "Can I change the number after printing?",
        "This static code embeds the link itself. Generate and print a new code if the destination changes.",
        "Is the message private?",
        "Anyone who scans the code can read it. Keep personal information and order details out of the draft."
      ],
      [
        "WhatsApp 二维码生成器",
        "为产品包装、门店立牌和展位海报免费生成 WhatsApp 聊天二维码。浏览器本地制码，可直接下载 PNG 图片。",
        "填写带国家码的业务号码。",
        "预填简短的咨询内容，避免二维码过密。",
        "下载 PNG，保留四周白边，按实际印刷尺寸试扫。",
        "印刷后能更换收件号码吗？",
        "这是静态二维码，图案里直接写入聊天链接。更换号码后要重新生成并印刷。",
        "二维码里的文案是私密的吗？",
        "任何扫码者都能读取。建议用通用的产品咨询语，不要填入客户资料或订单信息。"
      ],
      [
        "WhatsApp QR Code 產生器",
        "為包裝、門市立牌與展場海報免費製作 WhatsApp 對話 QR Code。直接在瀏覽器產生並下載 PNG 圖檔。",
        "輸入含國碼的業務電話。",
        "預填簡短的詢問內容，避免圖案太密。",
        "下載 PNG，保留四周白邊，依實際印刷尺寸試掃。",
        "印好後能更換號碼嗎？",
        "靜態 QR Code 直接包含對話連結。更換號碼後，必須重新產生並印製。",
        "QR Code 裡的文字會保密嗎？",
        "任何掃碼的人都能讀取。請用一般的商品詢問文字，避免填入客戶個資或訂單資訊。"
      ]
    ]
  ],
  [
    "whatsapp-template-preview",
    "preview",
    "TXT",
    [
      [
        "WhatsApp Message Template Preview",
        "Preview a WhatsApp heading and body with numbered variables. Try sample customer names and order numbers before sharing the rendered text.",
        "Add a heading and type “Hi {{1}}, order {{2}} has shipped.”",
        "Enter Alex and A-104 on separate lines.",
        "Review the filled text and download it or check the placeholders.",
        "How do repeated variables work?",
        "Use the same number twice for the same value. Each distinct number needs only one sample line.",
        "Is the preview identical on every phone?",
        "Line breaks and fonts vary. Use this preview for copy review and test the finished message on a device."
      ],
      [
        "WhatsApp 消息模板预览器",
        "用客户称呼、订单编号等示例值替换 WhatsApp 模板正文中的数字变量。预览标题与完整消息，导出填好的文本。",
        "填写标题，正文输入“您好 {{1}}，订单 {{2}} 已发货。”",
        "示例值分两行填写 Alex 和 A-104。",
        "核对替换后的称呼、订单号与标点，下载文本或继续检查变量。",
        "重复出现的变量要填几次？",
        "相同编号只需提供一行示例值。正文中两次使用 {{1}} 会得到相同结果。",
        "预览效果和手机完全相同吗？",
        "字体与换行可能因设备而异。建议先用预览检查文案，再用测试设备核对最终显示。"
      ],
      [
        "WhatsApp 訊息範本預覽工具",
        "用客戶稱呼、訂單編號等範例值替換 WhatsApp 範本內文中的數字變數。預覽標題與完整訊息，匯出套用後的文字。",
        "填入標題，內文輸入「您好 {{1}}，訂單 {{2}} 已出貨。」",
        "將 Alex 和 A-104 分兩行填入範例值欄位。",
        "核對稱呼、訂單編號與標點，下載文字或繼續檢查變數。",
        "重複出現的變數要填幾次？",
        "相同編號只要提供一行範例值。內文兩次使用 {{1}} 會得到相同結果。",
        "預覽和手機顯示完全一樣嗎？",
        "字型與換行可能因裝置而異。先用預覽檢查文案，再用測試裝置確認最終呈現。"
      ]
    ]
  ],
  [
    "whatsapp-text-formatter",
    "format",
    "TXT",
    [
      [
        "WhatsApp Text Formatter",
        "Add bold, italic and strikethrough markers to WhatsApp text. Preview your offer and copy the marked message without installing an app.",
        "Paste the message and select a phrase on one line.",
        "Choose bold for a deadline or strikethrough for an old price.",
        "Copy the result, including its markers, into your chat.",
        "Why can I see asterisks in the result?",
        "The preview shows emphasis. The copied text keeps *bold*, _italic_ and ~strikethrough~ markers.",
        "Can I combine styles?",
        "The preview handles simple single-line spans. Verify nested formatting in the receiving app."
      ],
      [
        "WhatsApp 文本排版工具",
        "在线给 WhatsApp 消息添加粗体、斜体和删除线，预览促销价格与报价截止日期的显示效果，复制带格式的文案。",
        "粘贴文案，选择同一行内的一段文字。",
        "将报价截止日期加粗，给旧价格添加删除线。",
        "复制带格式符号的结果，粘贴到聊天框。",
        "为什么复制后还有星号？",
        "预览区展示效果，复制结果保留 *粗体*、_斜体_ 和 ~删除线~ 的标记。",
        "可以叠加多种样式吗？",
        "当前预览适合单行内的简单格式。多层嵌套的效果请在实际客户端确认。"
      ],
      [
        "WhatsApp 文字排版工具",
        "線上替 WhatsApp 訊息加入粗體、斜體與刪除線，預覽優惠價格與報價截止日期，複製帶有格式的文字。",
        "貼上文案，在同一行選取一段文字。",
        "將報價截止日期加粗，替原價加上刪除線。",
        "複製含格式符號的結果，貼到對話框。",
        "為什麼複製後還有星號？",
        "預覽區呈現效果，複製結果保留 *粗體*、_斜體_ 和 ~刪除線~ 的標記。",
        "能合併多種樣式嗎？",
        "目前預覽適用於單行內的簡單格式。巢狀樣式請在實際應用程式中確認。"
      ]
    ]
  ],
  [
    "whatsapp-reply-button-builder",
    "buttons",
    "JSON",
    [
      [
        "WhatsApp Reply Button Builder",
        "Draft interactive WhatsApp Cloud API messages with up to three reply buttons. Preview labels, inspect reply IDs and download the JSON.",
        "Enter a test recipient and one clear question.",
        "List up to three different short labels, one per line.",
        "Check the generated reply IDs against your routing rules before using the JSON.",
        "Does this send an API request?",
        "No credentials or requests are involved. The export is a message body for your integration to review.",
        "What happens if I reorder options?",
        "IDs such as choice_1 follow row position. Update your handler whenever the meaning of a row changes."
      ],
      [
        "WhatsApp 互动回复按钮生成器",
        "为 WhatsApp Cloud API 会话消息设计最多三个回复按钮，预览文案、核对按钮 ID 并下载 JSON 请求体草稿。",
        "填写测试号码和一个清晰的问题。",
        "每行填写一个按钮，例如“获取目录”“申请报价”，最多三项。",
        "下载 JSON 前核对按钮 ID 与实际分流规则是否一致。",
        "工具会直接调用 API 吗？",
        "不会。工具不需要密钥，只生成待联调的会话消息请求体，不会发送或提交模板。",
        "调整顺序后需要改什么？",
        "choice_1 等 ID 依照行号生成。将“获取目录”换到第二行时，也要检查后端对应的处理逻辑。"
      ],
      [
        "WhatsApp 互動回覆按鈕產生器",
        "為 WhatsApp Cloud API 對話訊息設計最多三個回覆按鈕，預覽文字、核對按鈕 ID 並下載 JSON 請求內容。",
        "輸入測試號碼和一個清楚的問題。",
        "每行輸入一個按鈕，例如「索取型錄」「申請報價」，最多三項。",
        "下載 JSON 前，確認按鈕 ID 與分流規則一致。",
        "工具會直接呼叫 API 嗎？",
        "不會。工具無須金鑰，只產生供串接測試的訊息內容，不會傳送或提交範本。",
        "更改選項順序後要調整什麼？",
        "choice_1 等 ID 依行號產生。將「索取型錄」改到第二行時，也要核對後端處理邏輯。"
      ]
    ]
  ],
  [
    "whatsapp-template-variable-checker",
    "check",
    "JSON",
    [
      [
        "WhatsApp Template Variable Checker",
        "Check numbered WhatsApp body variables for broken braces, skipped numbers and missing examples. Export a JSON review file.",
        "Paste the body with placeholders such as {{1}} and {{2}}.",
        "Provide one nonempty example per unique variable, in order.",
        "Fix the first reported issue, then compare the rendered text with the original.",
        "Why does {{1}} followed by {{3}} fail?",
        "This checker expects new numbers to appear consecutively. Add the missing field or renumber the remaining fields and their examples.",
        "Does a pass guarantee approval?",
        "No. This local check covers numbered body variables only. Named variables, policy, category and template approval are outside its scope."
      ],
      [
        "WhatsApp 模板变量检查器",
        "免费检查 WhatsApp 消息模板中的括号错误、变量跳号和示例缺失，修正数字变量后可导出 JSON 校对文件。",
        "粘贴含 {{1}} 和 {{2}} 等占位符的正文。",
        "按编号依次填写示例，每个不同变量占一行，不能留空。",
        "按提示修正错误，再将替换结果与原文逐项核对。",
        "为什么 {{1}} 后直接写 {{3}} 会报错？",
        "本工具按连续编号检查。补上遗漏的字段，或将后续编号和对应示例一起调整。",
        "检查通过能保证模板获批吗？",
        "不能。这里只检查正文数字变量，不评估命名变量、消息类别或政策合规性，最终审核由 Meta 决定。"
      ],
      [
        "WhatsApp 範本變數檢查工具",
        "免費檢查 WhatsApp 訊息範本的括號錯誤、變數跳號與範例缺漏，修正數字變數後匯出 JSON 校對檔案。",
        "貼上含有 {{1}} 與 {{2}} 等預留位置的內文。",
        "依編號填入範例，每個不同變數各占一行，不可留白。",
        "依提示修正錯誤，逐一比對套用結果與原文。",
        "為什麼 {{1}} 後直接接 {{3}} 會出錯？",
        "本工具會檢查編號是否連續。請補上遺漏的欄位，或一併調整後續編號和對應範例。",
        "檢查通過就一定能獲得核准嗎？",
        "不一定。這裡僅檢查內文的數字變數，不評估命名變數、訊息類別或政策合規性，最終由 Meta 審核。"
      ]
    ]
  ]
]
const names=[
  ['Chat link','QR code','Template preview','Text formatter','Reply buttons','Variable check'],
  ['聊天短链接','二维码','模板预览','文本排版','互动按钮','变量检查'],
  ['聊天短連結','QR Code','範本預覽','文字排版','互動按鈕','變數檢查']
]
const extras=typeof module==='undefined'?catalog:require('./catalog')
for(const tool of extras){
 data.push(tool.page)
 names.forEach((row,j)=>row.push(tool.short[j]))
}
const related=[["https://www.salesmartly.com/en/","https://www.salesmartly.com/features/omni-channel-chat/","https://www.salesmartly.com/tc/"],["https://www.salesmartly.com/en/blog/docs/whatsapp-interactive-messages","https://www.salesmartly.com/blog/docs/whatsapp-interactive-messages","https://www.salesmartly.com/tc/blog/docs/whatsapp-interactive-messages/"]]
const homes=[
  ['WhatsApp Marketing Toolkit','16 free WhatsApp tools for contact cleanup, campaign planning, BSP quotes, ad ROI and customer support. No sign-up or API key required.'],
  ['WhatsApp 营销工具箱','16 款免费工具，覆盖 WhatsApp 名单清洗、群发规划、BSP 比价、广告 ROI 和客服排班。无需登录或 API 密钥。'],
  ['WhatsApp 行銷工具箱','16 款免費工具，涵蓋 WhatsApp 名單清理、群發規劃、BSP 比價、廣告 ROI 與客服排班。免登入、免 API 金鑰。']
]
const path=(l,i)=>prefixes[l]+(i<0?'':'tools/'+data[i][0]+'/')
const url=(l,i)=>base+path(l,i)
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
// The host only needs HTML. Never serialize drafts or untrusted URL parameters.
function embed(l,i,height=760,credit=true){
 if(!Number.isInteger(i)||!data[i]||!Number.isInteger(l)||!languages[l])throw RangeError('Unknown tool or language')
 if(!Number.isInteger(height)||height<360||height>2000)throw RangeError('Invalid frame height')
 const tool=data[i],title=esc(tool[3][l][0]),lang=languages[l]
 const src=base+'embed/?tool='+tool[0]+'&amp;lang='+lang
 const frame='<iframe src="'+src+'" title="'+title+'" lang="'+lang+'" loading="lazy" referrerpolicy="no-referrer" allow="clipboard-write" width="100%" height="'+height+'" style="display:block;width:100%;border:0"></iframe>'
 if(!credit)return frame
 const extra=extras[i-6],topic=[2,4,5].includes(i)?1:0
 const target=extra?'https://www.salesmartly.com/'+['en/','','tc/'][l]+extra.link+'/':related[topic][l]
 const label=extra?extra.label[l]:topic?['Interactive messages','互动消息教程','互動訊息教學'][l]:['Shared inbox','在线客服系统','線上客服系統'][l]
 const link=(href,text)=>'<a href="'+href+'" target="_blank" rel="nofollow noopener noreferrer">'+text+'</a>'
 return frame+'\n<small lang="'+lang+'">'+['Source','工具来源','工具來源'][l]+' · '+link(url(l,i),'Message Kit — '+title)+' · '+link(target,'SaleSmartly '+esc(label))+'</small>'
}
function publisher(l,i){
 const t=(...s)=>s[l],chosen=i<0?0:i
 const options=(list,selected)=>list.map((v,k)=>'<option value="'+k+'"'+(selected===k?' selected':'')+'>'+esc(v)+'</option>').join('')
 return `<section class="publisher" id="embed">
 <div class="publish-row"><strong>&lt;/&gt; &nbsp; ${t('Embed on your website','嵌入到你的网站','嵌入到你的網站')}</strong>
 <button id="configure" aria-controls="settings" aria-expanded="false">${t('Preview & settings','预览与设置','預覽與設定')}</button>
 <button id="snippet" class="solid">${t('Copy embed code','复制嵌入代码','複製嵌入程式碼')}</button></div>
 <small id="selectedTool"></small> <span id="copied" role="status"></span>
 <div id="settings" hidden>
 <div class="settings-grid">
 <label>${t('Tool','选择工具','選擇工具')}<select id="embedTool">${options(data.map(x=>x[3][l][0]),chosen)}</select></label>
 <label>${t('Language','组件语言','元件語言')}<select id="embedLang">${options(['English','简体中文','繁體中文'],l)}</select></label>
 <label>${t('Height (px)','高度（像素）','高度（像素）')}<select id="embedHeight"><option>540</option><option selected>760</option><option>1000</option><option>1280</option></select></label>
 </div>
 <label class="credit"><input id="credit" type="checkbox" checked> ${t('Include source and SaleSmartly resource links','附上工具来源与 SaleSmartly 相关资料链接','附上工具來源與 SaleSmartly 相關資料連結')}</label>
 <p>${t('Paste into a custom HTML block. The widget loads its own example, never your input.','粘贴到网站的自定义 HTML 区块。组件使用默认示例，不含本页填写的数据。','貼到網站的自訂 HTML 區塊。元件使用預設範例，不含本頁填寫的資料。')}</p>
 <textarea readonly rows="4" aria-label="HTML" id="htmlCode"></textarea>
 <div id="framePreview"></div>
 </div></section>`
}

function page(l,i){
 const t=(...a)=>a[l],lang=languages[l],home=i<0
 const [title,desc,s1,s2,s3,q1,a1,q2,a2]=home?homes[l]:data[i][3][l]
 const full=title+(home?t(' · 16 free tools',' · 16 款免费工具',' · 16 款免費工具'):' · Message Kit')
 const canonical=url(l,i),locale=t('en_US','zh_CN','zh_TW')
 const root='../'.repeat((l?1:0)+(home?0:2))
 const href=(j,k)=>root+path(j,k)||'./'
 const attrs=(j,k)=>'href="'+href(j,k)+'" data-lang="'+j+'" data-tool="'+k+'"'
 const alt=(j,h)=>'<link rel="alternate" hreflang="'+h+'" href="'+url(j,i)+'">'
 const schema={'@context':'https://schema.org','@type':home?'CollectionPage':'WebApplication',name:title,description:desc,url:canonical,inLanguage:lang,isAccessibleForFree:true,
  ...(home?{mainEntity:{'@type':'ItemList',itemListElement:data.map((x,k)=>({'@type':'ListItem',position:k+1,name:x[3][l][0],url:url(l,k)}))}}:
   {applicationCategory:'BusinessApplication',operatingSystem:'Any',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}})}
 const head=[
 '<title>'+esc(full)+'</title>',
 '<meta name="description" content="'+esc(desc)+'">',
 '<link rel="canonical" href="'+canonical+'">',
 ...languages.map((h,j)=>alt(j,h)),alt(0,'x-default'),
 ...Object.entries({'og:title':full,'og:description':desc,'og:type':'website','og:locale':locale,'og:url':canonical,'og:image':base+'share.png','og:site_name':'Message Kit'}).map(([key,val])=>'<meta property="'+key+'" content="'+esc(val)+'">'),
 '<meta name="twitter:card" content="summary_large_image">',
 '<script type="application/ld+json">'+JSON.stringify(schema)+'</script>'
 ].join('\n')
 const guide=['README.md','README.zh-CN.md','README.zh-TW.md'][l]
 const header='<header><div class="wrap bar"><a class="brand" '+attrs(l,-1)+'><svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect width="40" height="40" rx="12" fill="#0c574d"/><path d="M9 12h22v14H19l-7 5v-5H9z" stroke="#dbff9b" stroke-width="2" stroke-linejoin="round"/><path d="M14 17h12m-12 4h7" stroke="#dbff9b" stroke-width="2"/></svg>Message Kit</a><div><a href="https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/'+guide+'">GitHub ↗</a> <select aria-label="Language" id="language">'+languages.map((x,j)=>'<option value="'+x+'" '+(j===l?'selected':'')+'>'+['English','简体中文','繁體中文'][j]+'</option>').join('')+'</select></div></div></header>'
 const nav='<nav id="nav" class="'+(home?'cards':'tabs')+'">'+data.map((x,k)=>'<a '+attrs(l,k)+(i===k?' aria-current="page"':'')+'><span>'+String(k+1).padStart(2,'0')+(home?' &nbsp; / &nbsp; '+x[2]:'')+'</span>'+(home?'<strong>'+x[3][l][0]+'</strong><small>'+x[3][l][1]+'</small><b>↗</b>':names[l][k])+'</a>').join('')+'</nav>'
 const panel=home?'':`<section class="panel">
<div class="edit"><div class="bar"><h2 id="name"></h2><button id="sample"></button></div><p id="hint"></p>
<div id="fields"></div><p id="error" role="alert"></p>
<div class="actions"><button id="copy" class="solid"></button><button id="save"></button><button id="next"></button></div>
<div id="notice" role="status"></div></div>
<div class="view"><div class="bar"><strong id="result"></strong><small id="count"></small></div>
<div class="stage"><canvas hidden id="code" aria-label="QR code"></canvas><div id="bubble" dir="auto"></div></div>
<pre id="raw" tabindex="0"></pre></div>
</section>`
 const more=home?'':'<div class="notes"><section><h2>'+t('How to use it','使用步骤','使用步驟')+'</h2><ol>'+[s1,s2,s3].map(s=>'<li>'+s+'</li>').join('')+'</ol></section><section><h2>'+t('Common questions','常见问题','常見問題')+'</h2><h3>'+q1+'</h3><p>'+a1+'</p><h3>'+q2+'</h3><p>'+a2+'</p></section></div><div class="pair">'+t('Related tools','相关工具','相關工具')+' &nbsp; '+(extras[i-6]?.pair||[[1,3],[0,3],[5,4],[0,2],[2,5],[2,4]][i]).map(k=>'<a '+attrs(l,k)+'>'+names[l][k]+' →</a>').join(' &nbsp; ')+'</div>'
 const topic=[2,4,5].includes(i)?1:0
 const extra=extras[i-6]
 const source=i===9?'https://business.whatsapp.com/policy':i===15?'https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages':''
 const context=extra?'<p class="context">'+t('Next step','下一步','下一步')+' · <a target="_blank" rel="noopener noreferrer" href="https://www.salesmartly.com/'+t('en/','','tc/')+extra.link+'/">SaleSmartly · '+extra.label[l]+' ↗</a>'+(source?' &nbsp; <a href="'+source+'">Meta · '+t('Reference','官方说明','官方說明')+' ↗</a>':'')+'</p>':''
 const foot='<footer><span>'+t('Local processing · No messages sent','本地处理 · 不发送消息','本機處理 · 不傳送訊息')+'</span>'+(extra?'':'<a target="_blank" rel="noopener noreferrer" href="'+related[topic][l]+'">'+(topic?t('SaleSmartly · Interactive messages','SaleSmartly · 互动消息教程','SaleSmartly · 互動訊息教學'):t('SaleSmartly · Shared inbox','SaleSmartly · 在线客服系统','SaleSmartly · 線上客服系統'))+' ↗</a>')+'</footer>'
 const docsBase='https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/'
 const reading=(home?'<p><a href="'+url(0,-1)+'inspector/">WhatsApp Webhook Inspector</a> · <a href="'+docsBase+'inspector/README.md">Node / Docker</a></p>':'')+'<div class="pair"><a href="'+docsBase+'examples/README.md">'+t('10 code examples','10 组代码示例','10 組程式範例')+'</a> · <a href="'+docsBase+'docs/'+(home?'README':data[i][0])+'.md">'+t('Worked examples (Chinese)','操作指南与示例','操作指南與範例（簡中）')+'</a> · <a href="'+docsBase+'awesome-whatsapp-tools/README.md">'+t('Product directory (Chinese)','产品与开发资源','產品與開發資源（簡中）')+'</a></div>'
 const body=header+'<main class="wrap"><p class="kicker">'+(home?'MESSAGE KIT &nbsp; / &nbsp; V2.0':'<a '+attrs(l,-1)+'>← '+homes[l][0]+'</a>')+'</p><h1 id="hero">'+title+'</h1><p class="lead">'+desc+'</p>'+(home?publisher(l,i)+nav:panel+publisher(l,i)+more+context+'<details><summary>'+t('All 16 tools','全部 16 款工具','全部 16 款工具')+'</summary>'+nav+'</details>')+reading+foot+'<noscript>'+t('Enable JavaScript for interactive tools.','使用工具请启用 JavaScript。','使用工具請啟用 JavaScript。')+'</noscript></main>'
 return {head,body,lang,root,panel}
}
return {languages,path,url,page,data,names,embed}
})()
if(typeof module!=='undefined') module.exports=site
