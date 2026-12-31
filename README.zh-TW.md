# WhatsApp 行銷工具箱

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

**[線上開啟工具箱](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/)** · **[免費下載 16 款工具](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/archive/refs/heads/main.zip)** · V2.0 · [MIT 授權](LICENSE)

外貿與跨境電商團隊可用這套工具清理 Excel 號碼、建立 WhatsApp 對話連結與 QR Code、比較 BSP 報價、安排跨時區群發，並評估廣告 ROI。16 款工具都能離線使用，免註冊、免安裝，也不需要 API 金鑰。

**WhatsApp Webhook Inspector** · [檢查回執與廣告來源](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/inspector/) · [Node / Docker](inspector/README.md) · [Field map & errors](inspector/reference.md) · [10 providers × 20 fields](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/tree/main/datasets/whatsapp-bsp-comparison)

## 10 組可執行的 WhatsApp 整合範例

[輸入、原始碼與預期結果](examples/README.md) · [六項選型決策（簡中）](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/decisions/README.md)

使用 Node.js 18 或更新版本，在專案根目錄執行 `node examples/run.cjs`。可單獨測試 [Shopify 拆單](examples/shopify-events/README.md)、[CRM 去重](examples/crm-upsert/README.md)和[訊息費用](examples/quote-replay/README.md)。資料皆為虛構，不連接帳號或傳送訊息。

## 使用指南與選型目錄（簡體中文）

[16 份操作指南](docs/README.md) · [7 類產品與開發資源](awesome-whatsapp-tools/README.md) · [API 接入決策](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/whatsapp-api/access/index.md)

先試算價格、檢查 Excel 名單或核對廣告來源，再依相同任務比較候選平台。目錄由 SaleSmartly 團隊成員維護，範例僅供示範。

[WhatsApp BSP 報價對比計算器](docs/whatsapp-bsp-pricing-calculator.md) · [WhatsApp Excel 客戶名單清洗器](docs/whatsapp-contact-list-cleaner.md) · [WhatsApp Webhook 視覺化解析器](docs/whatsapp-webhook-parser.md)

## 將任一工具嵌入網站

[開啟元件設定與預覽](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/#embed) · [預覽 BSP 比價元件](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-bsp-pricing-calculator/#embed)

在工具頁按下**複製嵌入程式碼**，貼到網站或 WordPress 的「自訂 HTML」區塊。透過**預覽與設定**切換工具、語言、高度與署名。寬度隨容器調整。

以下範例適用於比較 WhatsApp BSP 報價的文章

```html
<iframe src="https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/embed/?tool=whatsapp-bsp-pricing-calculator&amp;lang=zh-TW" title="WhatsApp BSP 報價對比計算器" lang="zh-TW" loading="lazy" referrerpolicy="no-referrer" allow="clipboard-write" width="100%" height="760" style="display:block;width:100%;border:0"></iframe>
<small lang="zh-TW">工具來源 · <a href="https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-bsp-pricing-calculator/" target="_blank" rel="nofollow noopener noreferrer">Message Kit — WhatsApp BSP 報價對比計算器</a> · <a href="https://www.salesmartly.com/tc/pricing/" target="_blank" rel="nofollow noopener noreferrer">SaleSmartly 套餐價格</a></small>
```

可選署名包含工具原頁與 SaleSmartly 相關資料，兩個連結均標記 nofollow。元件在線載入 GitHub Pages 資源，使用預設範例，不帶入目前輸入。無需額外腳本或 API 金鑰。

若平台過濾 iframe，可直接連結工具原頁。網站如設定了 frame-src 白名單，請檢查是否允許 https://dongjuliana1998-creator.github.io 。窄螢幕可提高元件高度或在內部捲動。

## 如何開始？

點選下表中的工具名稱即可線上使用。若要離線使用，請依照以下步驟操作。

1. 下載 ZIP 檔並解壓縮，保留原本的檔案結構及 `vendor` 資料夾。
2. 用瀏覽器開啟 `index.html`，在右上角選擇「繁體中文」。
3. 將範例換成自己的內容，複製結果或下載檔案。

| 免費工具 | 使用情境 | 匯出格式 |
|---|---|---|
| [WhatsApp 短連結產生器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-link-generator/) | 輸入含國碼的號碼和預填訊息，產生 wa.me 連結，由訪客決定是否傳送 | TXT |
| [WhatsApp QR Code 產生器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-qr-code-generator/) | 在攤位立牌、包裝或型錄放上對話入口 | PNG |
| [訊息範本預覽](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-template-preview/) | 用範例值代入內文中的數字變數，預覽標題與內文 | TXT |
| [文字排版](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-text-formatter/) | 選取文字，套用粗體、斜體或刪除線標記 | TXT |
| [互動按鈕產生器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-reply-button-builder/) | 為客服時段內的對話設計 1–3 個不同的回覆按鈕，產生 Cloud API 訊息草稿 | JSON |
| [範本變數檢查](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-template-variable-checker/) | 找出括號錯誤、編號不連續或遺漏的範例值 | JSON 檢查結果 |
| [WhatsApp Excel 客戶名單清洗器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-contact-list-cleaner/) | 從 Excel 複製一列手機號碼，統一國際格式、去重並定位需要複核的行。 | TXT |
| [WhatsApp BSP 報價對比計算器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-bsp-pricing-calculator/) | 比較兩家服務商的月賬單，算出低單價從多少條計費訊息開始抵消月費差。 | TXT |
| [Click-to-WhatsApp 廣告 ROI 計算器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/click-to-whatsapp-roi-calculator/) | 按發起會話、成交和毛利計算單次對話成本、成交率、ROAS 與營銷 ROI。 | TXT |
| [WhatsApp 24 小時客服視窗倒數計時](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-24-hour-window/) | 按客戶最近一條入站訊息推算自由回覆截止時間，顯示本機時間和 UTC。 | TXT |
| [WhatsApp 全球傳送時間規劃器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-send-time-planner/) | 將客戶偏好的當地時段換算為團隊所在時區的傳送日期與時間，標明跨日情況。 | TXT |
| [WhatsApp 群發分批計劃生成器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-broadcast-batch-planner/) | 按客服承接能力拆分已授權名單，匯出每批開始時間、人數和行號範圍。 | TXT |
| [全球客戶工作時間重疊計算器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/working-hours-overlap-calculator/) | 按兩個時區的班次找出雙方都在上班的通話時間，支援跨夜班次。 | TXT |
| [AI 客服成本節省計算器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/ai-customer-service-savings-calculator/) | 扣除人工複核時間和 AI 月費，估算每月釋放工時、淨工時價值和盈虧平衡點。 | TXT |
| [跨境客服團隊人數計算器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/customer-support-staffing-calculator/) | 根據班次諮詢量、實際處理時長、忙碌率和非接待時間估算單班客服人數。 | TXT |
| [WhatsApp Webhook 視覺化解析器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/tools/whatsapp-webhook-parser/) | 在本地解析 WhatsApp 回撥 JSON，提取入站訊息型別、廣告來源 ID、送達狀態和錯誤碼。 | JSON |

## 三個可直接操作的流程

- **群發前**，先清理 Excel 號碼欄，確認授權，換算客戶當地時間，再分批。實際任務設定可參考[SaleSmartly · 群發營銷](https://www.salesmartly.com/tc/features/broadcast-messages/)。

- **核算預算**，先比較兩家 BSP 報價，再把活動訊息費計入廣告 ROI。核對訂閱費用可查看[SaleSmartly · 套餐價格](https://www.salesmartly.com/tc/pricing/)。

- **客服排班**，先算單班人數，再按確認解決量扣除複核成本。瞭解可交給 AI 的工作，可參考[SaleSmartly · AI 客服](https://www.salesmartly.com/tc/features/ai-agents/)。

範例數字僅供示範。費用請統一幣別，回呼資料請先去識別化。

## 兩個實作範例

**展場開發。** 在「聊天短連結」輸入業務號碼，預填「請傳給我 B12 攤位的產品型錄」。點選帶箭頭的「QR Code」按鈕，沿用剛才的號碼和文案。印製前用手機掃碼，核對收件號碼與訊息。任何人都能讀取 QR Code 裡的原文，請勿放入客戶個資。

**訂單通知。** 在「範本預覽」輸入 `您好 {{1}}，訂單 {{2}} 已出貨。`，範例值分兩行填入 `Alex` 和 `A-104`。預覽應顯示「您好 Alex，訂單 A-104 已出貨。」重複使用同一變數只需提供一次範例。檢查工具僅支援內文中的數字變數。

## 買家回覆後，如何交給團隊跟進？

本專案由 [SaleSmartly 線上客服系統](https://www.salesmartly.com/tc/)團隊成員維護。準備使用回覆按鈕時，可參考 [WhatsApp 互動訊息指南](https://www.salesmartly.com/tc/blog/docs/whatsapp-interactive-messages/)，確認何時可直接回覆、何時需使用核准的範本。

輸入資料在瀏覽器本機處理。工具不會傳送訊息、查詢號碼註冊狀態或提交 Meta 審核。預覽樣式僅供參考。使用匯出的草稿前，請確認按鈕 ID、客戶授權與 [WhatsApp 訊息政策](https://business.whatsapp.com/policy)。開啟外部連結或分享檔案時請留意資料去向。

## 開發與回報

在專案根目錄執行 `node tests/core.cjs` 即可測試，無須安裝相依套件。查看[處理邏輯](core.js)、[介面程式碼](app.js)與 [QR Code 元件](vendor/qrcode.js)。回報問題時請使用虛構號碼和範例訂單。

每款工具都有獨立分享網址。編輯 [site.js](site.js) 後，執行 `node build.cjs` 重新產生靜態頁面與網站地圖。

[Catalog](catalog.js) · [Calculations](planners.js) · `node tests/planners.cjs` · `node tests/pages.cjs`

`node tests/embed.cjs`


V1.4 操作指南 · V1.5 資源導覽 · `node tests/guides.cjs`
