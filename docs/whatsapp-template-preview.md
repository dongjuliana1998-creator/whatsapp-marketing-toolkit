# WhatsApp 消息模板预览器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-template-preview/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-template-preview/#embed) · 导出 TXT

## Shopify 发货通知如何避免订单号和包裹号填反？

**先用不同前缀的测试值核对字段，再连接订单系统。拆单时每个包裹单独验证。**

## 复算示例

1. 标题填「发货提醒」，正文填「订单 {{1}}，包裹 {{2}}」，示例分两行输入 O17 和 P2。
2. 下载文本第一行是发货提醒，第二行是订单 O17，包裹 P2。
3. 调换示例顺序也可能通过格式检查。让客服只看预览指出订单号，不能区分时加字段名。

## 使用边界

不读取店铺、不向 Meta 送审。正式发送前核实模板语言、订单状态和重复事件。

## 实现与选型

- [实现代码](../core.js) · `template → rendered`
- [选型依据：Shopify 怎么接 WhatsApp API？订单通知、弃购挽回与多人客服选型](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/integrations/shopify-whatsapp/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。

延伸测试 · [Shopify 付款拦截与拆包去重](../examples/shopify-events/README.md)
