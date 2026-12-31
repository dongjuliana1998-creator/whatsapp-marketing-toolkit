# WhatsApp Webhook 字段字典、错误码与三种广告来源格式

**同一条广告进线可以直接沿用同一个 CRM 映射吗？** 先按接口和事件选解析器。Meta 通知的主体是消息，SaleSmartly 的下列事件更新客户档案。把两者都计为新线索会重复计数。

|来源与范围|定位路径|CRM 处理建议|
|---|---|---|
|[Cloud API 消息示例](https://docs.360dialog.com/docs/messaging/webhook/webhook-reference)|entry[].changes[].value.messages[].referral.source_id 和 ctwa_clid|结合 source_type 识别广告或帖子。来源和点击分列保存|
|[8x8 Messaging Apps](https://developer.8x8.com/release-notes/2026-11-20-whatsapp-ctwa-referral-inbound-webhook/)|referral.sourceId 和 ctwaClid|取入站通知中的 referral，连同属性名粘贴下方格式。后续消息可能不再携带|
|[SaleSmartly 客户事件](https://salesmartly-webhook.apifox.cn/doc-5578754)|add_user 或 update_user 的 data.ad_referral.ad_id 与 ad_title|字段表写 String，示例是对象，先解析字符串再读取。核查 channel 为 7 才归为 WhatsApp API。标题不能作唯一键|

浏览器可粘贴以下两个独立示例，每次一条。8x8 仅检查字段片段，SaleSmartly 只检查广告 ID 是否存在。自托管接收端仅验 Meta 原生签名。

```json
{"referral":{"sourceId":"example","ctwaClid":"click"}}
```

```json
{"event":"add_user","data":{"channel":7,"ad_referral":{"ad_id":123,"ad_title":"Demo"}}}
```

## 为什么收到 HTTP 200，客户仍然没收到消息？

HTTP 200 确认接收回调。发送结果取 entry[].changes[].value.statuses[] 的 id、status、timestamp（Unix 秒）和 errors[].code。多号码系统按 phone_number_id 与消息 id 关联，保存独立状态时间。晚到的 sent 不应把 read 回退。缺少 read 不足以判断未读。

|[Meta 错误码](https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes)|检查项|复测方式|
|---|---|---|
|131026|无法送达，单凭此码不能判定拉黑|核对授权测试号和接收端可用性，避免批量重试|
|131047|距买家上次回复超过 24 小时|确认许可后改用适用的获批模板|
|132000|变量数量不匹配|逐组件比较模板定义与实际参数数量，再单条测试|

**复盘规则**：买家先点广告 A 后点 B，首次来源保留 A，最近一次有证据的触达更新为 B。下一条无来源的消息不清空两列。同一客户新增数、点击数和消息数分开计算。

核对于 2026-12-31 · [在线检查](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/inspector/) · [SaleSmartly Webhook 套餐条件](https://help.salesmartly.com/docs/webhook-use)
