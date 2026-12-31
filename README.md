# WhatsApp Marketing Toolkit

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

**[Open the toolkit online](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/)** · **[Download the free toolkit](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/archive/refs/heads/main.zip)** · V2.0 · [MIT](LICENSE)

Clean a phone list, create WhatsApp links and QR codes, compare BSP quotes and measure ad ROI. All 16 tools run in a browser without a login, API key or installation.

**WhatsApp Webhook Inspector** · [Inspect a sample](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/inspector/) · [Node / Docker](inspector/README.md) · [Field map & errors](inspector/reference.md) · [10 providers × 20 fields](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/tree/main/datasets/whatsapp-bsp-comparison)

## Run 10 offline integration examples

[Source, synthetic input and expected output](examples/README.md) · [English decision studies](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/en/index.md)

Run `node examples/run.cjs` with Node.js 18+ from the repository root. Start with [Shopify split shipments](examples/shopify-events/README.md), [CRM duplicates](examples/crm-upsert/README.md) or [BSP price sensitivity](examples/quote-replay/README.md). No credentials or live sends.

## Guides and product directory · Chinese

[16 worked examples](docs/README.md) · [7 software categories](awesome-whatsapp-tools/README.md) · [Compare integration paths](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/whatsapp-api/access/index.md)

Start with a task. Compare fixed fees and message charges, check an import list or trace a referral. Examples use test data. The directory is maintained by a SaleSmartly contributor.

[WhatsApp BSP quote comparison calculator](docs/whatsapp-bsp-pricing-calculator.md) · [WhatsApp contact list cleaner for Excel](docs/whatsapp-contact-list-cleaner.md) · [WhatsApp Webhook JSON parser](docs/whatsapp-webhook-parser.md)

## Embed any of the 16 tools

[Open the embed builder](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/#embed) · [Try the BSP calculator](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-bsp-pricing-calculator/#embed)

On any tool page, select **Copy embed code** and paste it into a custom HTML block. Use **Preview & settings** to choose the language, height and attribution. The width follows the container.

Example for a BSP pricing article

```html
<iframe src="https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/embed/?tool=whatsapp-bsp-pricing-calculator&amp;lang=en" title="WhatsApp BSP quote comparison calculator" lang="en" loading="lazy" referrerpolicy="no-referrer" allow="clipboard-write" width="100%" height="760" style="display:block;width:100%;border:0"></iframe>
<small lang="en">Source · <a href="https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-bsp-pricing-calculator/" target="_blank" rel="nofollow noopener noreferrer">Message Kit — WhatsApp BSP quote comparison calculator</a> · <a href="https://www.salesmartly.com/en/pricing/" target="_blank" rel="nofollow noopener noreferrer">SaleSmartly Plan pricing</a></small>
```

The optional credit links to the original tool and a relevant SaleSmartly resource. Both links use nofollow. The iframe loads hosted assets from GitHub Pages and starts with sample data. Your current inputs stay out of the snippet. No host script or API key is needed.

If your editor filters iframes, link to the tool instead. For sites with a frame-src allowlist, check that it includes https://dongjuliana1998-creator.github.io. On narrow screens increase the height or scroll inside the frame.

## Get started

Use the tool links below to start immediately. For offline use, follow these steps.

1. Download and extract the ZIP. Keep the files and the `vendor` folder together.
2. Open `index.html` in a browser. Choose English, 简体中文 or 繁體中文.
3. Replace the sample data. Copy your result or save it locally.

| Tool | What to try | Export |
|---|---|---|
| [WhatsApp link generator](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-link-generator/) | Enter an international number and a prefilled message. The visitor decides whether to send it. | wa.me link · TXT |
| [QR code generator](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-qr-code-generator/) | Turn the same draft into a printable code. Check the destination on a phone before printing. | PNG |
| [Message template preview](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-template-preview/) | Replace numbered placeholders with examples and preview a heading and body. | TXT |
| [Text formatter](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-text-formatter/) | Select text to apply bold, italic or strikethrough markers. | TXT |
| [Interactive reply buttons](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-reply-button-builder/) | Add 1–3 distinct titles to a Cloud API message draft for an active service conversation. | JSON |
| [Template variable checker](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-template-variable-checker/) | Find malformed braces, gaps in numbering and missing examples. | JSON report |
| [WhatsApp contact list cleaner for Excel](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-contact-list-cleaner/) | Paste a phone column to remove duplicates and flag rows that need review. | TXT |
| [WhatsApp BSP quote comparison calculator](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-bsp-pricing-calculator/) | Compare two monthly bills and see when a lower unit price offsets a higher fixed fee. | TXT |
| [Click-to-WhatsApp ad ROI calculator](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/click-to-whatsapp-roi-calculator/) | Measure cost per conversation, purchase conversion, ROAS and return after variable costs. | TXT |
| [WhatsApp 24-hour service window countdown](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-24-hour-window/) | Estimate the deadline for a free-form reply from the last incoming customer message. | TXT |
| [WhatsApp international send time planner](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-send-time-planner/) | Convert a recipient’s preferred local hours into a dated sending schedule in your time zone. | TXT |
| [WhatsApp broadcast batch planner](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-broadcast-batch-planner/) | Split an opted-in list into timed batches and export the start time and row range for each group. | TXT |
| [Working hours overlap calculator](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/working-hours-overlap-calculator/) | Find shared business hours for sales calls in two time zones, including overnight shifts. | TXT |
| [AI customer service savings calculator](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/ai-customer-service-savings-calculator/) | Estimate monthly hours released and the value left after AI fees and review time. | TXT |
| [Customer support staffing calculator](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/customer-support-staffing-calculator/) | Estimate agents per shift from workload, occupancy and time away from the queue. | TXT |
| [WhatsApp Webhook JSON parser](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/tools/whatsapp-webhook-parser/) | Inspect inbound messages, referral IDs, delivery events and error codes in a local JSON payload. | JSON |

## Three workflows to try

- **Before a broadcast** — Clean the Excel column, check consent, convert local hours and split the list. For campaign setup see [SaleSmartly · Broadcast planning](https://www.salesmartly.com/en/features/broadcast-messages/).

- **Budget review** — Compare two BSP quotes and add messaging costs to ad ROI. Check subscription costs at [SaleSmartly · Plan pricing](https://www.salesmartly.com/en/pricing/).

- **Support planning** — Estimate staffing, then value verified AI resolutions after review time. Explore [SaleSmartly · AI agents](https://www.salesmartly.com/en/features/ai-agents/).

Sample inputs are illustrative. Use one currency. Redact webhook data before pasting.

## Two practical examples

**Trade show.** Enter your business number and “Please send the booth B12 catalog”. Switch from Chat link to QR code with the arrow button. Scan the downloaded PNG and confirm both the number and draft. Anyone with the code can read the embedded data.

**Order update.** Enter `Hi {{1}}, order {{2}} has shipped.` and put `Alex` and `A-104` on separate lines. The preview reads “Hi Alex, order A-104 has shipped.” Reusing `{{1}}` needs no additional line. This checker supports numbered body variables only.

## From draft to customer conversation

A contributor from [SaleSmartly](https://www.salesmartly.com/en/) maintains this independent project. For the difference between in-session replies and approved templates, see the [interactive WhatsApp messages guide](https://www.salesmartly.com/en/blog/docs/whatsapp-interactive-messages).

The tools do not send messages, check account registration or submit templates. Preview styling is approximate. Review IDs, consent and [WhatsApp's messaging policy](https://business.whatsapp.com/policy) before using exported drafts. Data stays in the browser while editing. Opening external links or sharing files takes data outside the toolkit.

## Development

Run `node tests/core.cjs` from the repository root. No package installation is needed. See [core.js](core.js) for transformations and [app.js](app.js) for the interface. The bundled [QR encoder](vendor/qrcode.js) is qrcode-generator 2.0.4 by Kazuhiko Arase. Please use fictitious numbers and sample orders in issues.

Each tool has its own shareable URL. After editing [site.js](site.js), run `node build.cjs` to regenerate the static pages and sitemap.

[Catalog](catalog.js) · [Calculations](planners.js) · `node tests/planners.cjs` · `node tests/pages.cjs`

`node tests/embed.cjs`


V1.4 · Guides / V1.5 · Directory · `node tests/guides.cjs`
