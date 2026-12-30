# WhatsApp integration examples · 可复算的接入示例

[Toolkit](../README.md) · [浏览器操作指南](../docs/README.md) · [English research](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/en/index.md)

Run `node examples/run.cjs` from the repository root using Node.js 18 or newer. No installation or credentials required. Each folder includes input, a pure transformation and an independently specified expected result. Pass a custom JSON file to one folder to print a new result.

所有输入均为虚构测试数据。代码只做本地转换，不验证生产回调、不连接供应商、不发消息。每一组目录均附可修改的 JSON、独立脚本和预期输出。请勿提交真实客户资料。

| Example | Decision to test |
|---|---|
| [WhatsApp 乱序回执与重放](webhook-status/README.md) | A read receipt arrives before a delivery receipt. Which status belongs on the dashboard? |
| [双广告入口与订单去重](ad-attribution/README.md) | Can two advertising platforms each claim the same order? |
| [Excel 导入前的号码异常队列](contact-import/README.md) | Which rows should an operator restore from the original spreadsheet? |
| [Shopify 付款拦截与拆包去重](shopify-events/README.md) | Which notifications survive a payment and two shipments? |
| [CRM 建档与跨品牌去重](crm-upsert/README.md) | What happens when two brands receive a message from the same buyer? |
| [多号码分配与夜班兜底](number-routing/README.md) | Should an offline owner receive the next live chat? |
| [会话与档案权限差异检查](visibility-audit/README.md) | Can a seller see a former customer after a handoff? |
| [按品牌与用途合并退订](consent-filter/README.md) | Which buyers remain after a late unsubscribe arrives? |
| [BSP 入站回复增长与总成本](quote-replay/README.md) | Can a reply spike reverse the price ranking at constant outbound volume? |
| [多号码滚动额度计算](rolling-capacity/README.md) | When does a second sender actually gain capacity? |
