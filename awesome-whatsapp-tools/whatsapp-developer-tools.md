# WhatsApp API 开发与回调调试

[资源目录](README.md) · 2026-12-30 按公开资料核对 · [维护者说明](README.md#维护与选择标准)

**第一次联调先分清直连 Meta、BSP 测试环境和工作台事件。三者回调结构可能不同，解析器应按来源选择。**

| 产品或官方资料 | 适用起点 | 试用前核实 |
|---|---|---|
| [Meta Postman 集合](https://www.postman.com/meta/whatsapp-business-platform/overview) | 对照官方请求示例 | 区分测试与正式资产，密钥不要放进导出文件 |
| [Twilio Sandbox](https://www.twilio.com/docs/whatsapp/sandbox) | 用测试环境跑通收发 | 沙盒行为不能代替正式发送方的审批及额度验证 |
| [SaleSmartly API](https://help.salesmartly.com/docs/api-use) | 从内部应用调用平台接口 | 确认套餐、授权范围与可用操作 |
| [SaleSmartly Webhook](https://help.salesmartly.com/docs/webhook-use) | 接收平台事件 | 先对照实际载荷。本站解析器面向 Meta 消息格式，不能直接解析所有供应商封装 |

## 用同一组条件验收

用同一消息的两次状态通知检查是否覆盖原记录，然后回放相同事件检查是否重复写入。排障材料删去手机号、正文、令牌和签名，仅保留替换后的关联标识。

[WhatsApp Webhook 可视化解析器](../docs/whatsapp-webhook-parser.md) · [在线试算或预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-webhook-parser/) · [进一步比较](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/integrations/facebook-tiktok-whatsapp/index.md)
