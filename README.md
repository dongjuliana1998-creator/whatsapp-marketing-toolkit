# WhatsApp Marketing Toolkit

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

**[Open the toolkit online](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/)** · **[Download the free toolkit](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/archive/refs/heads/main.zip)** · V1.1 · [MIT](LICENSE)

Prepare a trade show QR code, check an order update or draft reply buttons for a WhatsApp conversation. All six tools run in a browser without a login, API key or installation.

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

## Two practical examples

**Trade show.** Enter your business number and “Please send the booth B12 catalog”. Switch from Chat link to QR code with the arrow button. Scan the downloaded PNG and confirm both the number and draft. Anyone with the code can read the embedded data.

**Order update.** Enter `Hi {{1}}, order {{2}} has shipped.` and put `Alex` and `A-104` on separate lines. The preview reads “Hi Alex, order A-104 has shipped.” Reusing `{{1}}` needs no additional line. This checker supports numbered body variables only.

## From draft to customer conversation

A contributor from [SaleSmartly](https://www.salesmartly.com/en/) maintains this independent project. For the difference between in-session replies and approved templates, see the [interactive WhatsApp messages guide](https://www.salesmartly.com/en/blog/docs/whatsapp-interactive-messages).

The tools do not send messages, check account registration or submit templates. Preview styling is approximate. Review IDs, consent and [WhatsApp's messaging policy](https://business.whatsapp.com/policy) before using exported drafts. Data stays in the browser while editing. Opening external links or sharing files takes data outside the toolkit.

## Development

Run `node tests/core.cjs` from the repository root. No package installation is needed. See [core.js](core.js) for transformations and [app.js](app.js) for the interface. The bundled [QR encoder](vendor/qrcode.js) is qrcode-generator 2.0.4 by Kazuhiko Arase. Please use fictitious numbers and sample orders in issues.

Each tool has its own shareable URL. After editing [site.js](site.js), run `node build.cjs` to regenerate the static pages and sitemap.
