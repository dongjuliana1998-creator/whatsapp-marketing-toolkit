# WhatsApp Webhook 可视化解析器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-webhook-parser/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-webhook-parser/#embed) · 导出 JSON

## 怎么从 WhatsApp Webhook 提取广告来源与错误码？

**先按消息 ID 区分事件，再查入站消息 referral。普通后续消息可能不带来源。**

## 复算示例

1. 保留默认 demo-1 和 demo-2。把后者状态改为 failed，并在该状态对象加上 `"errors":[{"code":131026}]`。
2. 默认是两条事件，第一条来源 ad、ID 42，第二条 delivered。修改后第二条显示 131026。不同 ID 不能当成一条消息。
3. 支持 entry、changes、value 的完整结构或单独 value。缺少 referral 应标为未知，不能据此认定来自 TikTok。

## 使用边界

仅处理脱敏 JSON，不验证签名，导出仍含事件标识。TikTok 另查[接待号码关联](https://help.salesmartly.com/docs/tiktok-ad/open)。

## 实现与选型

- [实现代码](../planners.js) · `planners.run(9, inputs, 1)`
- [选型依据：Facebook 和 TikTok 广告导到同一个 WhatsApp 号码，如何区分客户来源？](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/integrations/facebook-tiktok-whatsapp/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。

延伸测试 · [WhatsApp 乱序回执与重放](../examples/webhook-status/README.md)
