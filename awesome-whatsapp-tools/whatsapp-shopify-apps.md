# Shopify 订单通知与 WhatsApp 客服

[资源目录](README.md) · 2026-12-30 按公开资料核对 · [维护者说明](README.md#维护与选择标准)

**只需要买家咨询入口时选轻量组件。客服要查单时优先试应用安装；以自动提醒为目标则用一笔已付款订单测试取消机制。**

| 产品或官方资料 | 适用起点 | 试用前核实 |
|---|---|---|
| [SaleSmartly](https://help.salesmartly.com/docs/shopify) | 独立站沟通与多人接待 | 单独嵌入 JavaScript 无法同步店铺订单；应用安装后另验消息触发 |
| [SL: WhatsApp Chat + Marketing](https://apps.shopify.com/whatsapp-chat-button) | 从单店的弃购和通知场景起步 | 核实实际使用的发送通道、费用、回复归属 |
| [Shopify Webhooks](https://shopify.dev/docs/apps/build/webhooks) | 跨店订单与履约逻辑由技术团队维护 | 事件订阅还需另接 WhatsApp 发送端，保留去重记录 |

## 用同一组条件验收

先让购物车进入提醒队列，再完成付款。若依然收到弃购提醒，要求供应商解释最后一次状态检查的时点。拆单时再验证每个包裹只通知一次。

[WhatsApp 消息模板预览器](../docs/whatsapp-template-preview.md) · [在线试算或预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-template-preview/) · [进一步比较](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/integrations/shopify-whatsapp/index.md)
