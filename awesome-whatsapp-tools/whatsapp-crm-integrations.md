# WhatsApp CRM 集成与连接器

[资源目录](README.md) · 2026-12-30 按公开资料核对 · [维护者说明](README.md#维护与选择标准)

**销售必须留在 CRM 回消息，先查原生收件箱；只需同步线索可试连接器；多个来源统一写入自研 CRM 时再安排接口开发。**

| 产品或官方资料 | 适用起点 | 试用前核实 |
|---|---|---|
| [HubSpot](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox) | 已有 HubSpot 团队 | 核对订阅资格与联系人页回复入口 |
| [Zoho CRM](https://help.zoho.com/portal/en/kb/crm/connect-with-customers/business-messaging/articles/business-messaging-using-whatsapp-for-business-integration-with-zoho-crm) | 已有 Zoho 销售流程 | 验证线索转联系人后的会话归属 |
| [Zapier](https://zapier.com/apps/hubspot/integrations/whatsapp-business/255699636/create-hubspot-leads-from-new-whatsapp-messages) | 单向更新联系人 | 核实示例依赖邮箱时的替代匹配键 |
| [SaleSmartly Webhook](https://help.salesmartly.com/docs/webhook-use) | 工作台接待，内部系统存事件 | 另查套餐、接收端和出站接口，不能仅凭推送认定双向收发 |

## 用同一组条件验收

用没有邮箱的同一买家连续咨询两次，再把第一次事件重放。目标为一个联系人、两条有效消息。若还需 CRM 内回复，额外验证出站和失败回执。

[WhatsApp Webhook 可视化解析器](../docs/whatsapp-webhook-parser.md) · [在线试算或预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-webhook-parser/) · [进一步比较](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/integrations/facebook-tiktok-whatsapp/index.md)

延伸测试 · [CRM 建档与跨品牌去重](../examples/crm-upsert/README.md)
