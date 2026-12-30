# WhatsApp 24 小时客服窗口倒计时使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-24-hour-window/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-24-hour-window/#embed) · 导出 TXT

## 为什么手机还能回复，WhatsApp API 却提示窗口过期？

**从客户最后一条入站消息算经过的 24 小时。客服主动回复不会重置。**

## 复算示例

1. 在 UTC+8 设备上输入 2026-12-01 10:00。
2. 截止为次日 10:00，即 UTC 02:00。在当天截止前半小时会显示剩余 30 分钟，之后到点显示过期。
3. 未来时间会报错。跨夏令时地区比对 UTC 截止时间，不机械套用次日同一钟点。

## 使用边界

[共存说明](https://help.salesmartly.com/docs/wa-coexistence)列出手机回复限制。输入需手动更新，导出仅是快照，窗口状态不能代替计费判断。

## 实现与选型

- [实现代码](../planners.js) · `planners.run(3, inputs, 1)`
- [选型依据：WhatsApp Business 手机端与 API 同号共存，哪些服务商值得选？](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/whatsapp-api/business-app-coexistence/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。
