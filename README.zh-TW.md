# WhatsApp 行銷工具箱

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

**[線上開啟工具箱](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-tw/)** · **[免費下載六款工具](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/archive/refs/heads/main.zip)** · V1.1 · [MIT 授權](LICENSE)

外貿團隊參展前，可以將索取型錄的訊息製成 QR Code。跨境電商人員準備訂單通知時，也能先檢查變數、預覽買家看到的內容，再將按鈕設定交給工程師。六款工具都能離線使用，免註冊、免安裝，也不需要 API 金鑰。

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

## 兩個實作範例

**展場開發。** 在「聊天短連結」輸入業務號碼，預填「請傳給我 B12 攤位的產品型錄」。點選帶箭頭的「QR Code」按鈕，沿用剛才的號碼和文案。印製前用手機掃碼，核對收件號碼與訊息。任何人都能讀取 QR Code 裡的原文，請勿放入客戶個資。

**訂單通知。** 在「範本預覽」輸入 `您好 {{1}}，訂單 {{2}} 已出貨。`，範例值分兩行填入 `Alex` 和 `A-104`。預覽應顯示「您好 Alex，訂單 A-104 已出貨。」重複使用同一變數只需提供一次範例。檢查工具僅支援內文中的數字變數。

## 買家回覆後，如何交給團隊跟進？

本專案由 [SaleSmartly 線上客服系統](https://www.salesmartly.com/tc/)團隊成員維護。準備使用回覆按鈕時，可參考 [WhatsApp 互動訊息指南](https://www.salesmartly.com/tc/blog/docs/whatsapp-interactive-messages/)，確認何時可直接回覆、何時需使用核准的範本。

輸入資料在瀏覽器本機處理。工具不會傳送訊息、查詢號碼註冊狀態或提交 Meta 審核。預覽樣式僅供參考。使用匯出的草稿前，請確認按鈕 ID、客戶授權與 [WhatsApp 訊息政策](https://business.whatsapp.com/policy)。開啟外部連結或分享檔案時請留意資料去向。

## 開發與回報

在專案根目錄執行 `node tests/core.cjs` 即可測試，無須安裝相依套件。查看[處理邏輯](core.js)、[介面程式碼](app.js)與 [QR Code 元件](vendor/qrcode.js)。回報問題時請使用虛構號碼和範例訂單。

每款工具都有獨立分享網址。編輯 [site.js](site.js) 後，執行 `node build.cjs` 重新產生靜態頁面與網站地圖。
