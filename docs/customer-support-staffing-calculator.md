# 跨境客服团队人数计算器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/customer-support-staffing-calculator/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/customer-support-staffing-calculator/#embed) · 导出 TXT

## 群发后每班 300 个咨询，需要多少名客服？

**先用有效操作分钟算工作量，再扣离席和忙碌缓冲。另测最忙一小时。**

## 复算示例

1. 每班 300 个会话，每次实际操作 6 分钟，8 小时班次，非接待时间 20%，忙碌率 75%。
2. 工作量 30 小时，人均有效工时 8 × 80% × 75% = 4.8 小时，30 ÷ 4.8 向上取整为 7 人。
3. 若首小时集中 100 个咨询，同样比例下需要 17 人在该小时处理完。可调整群发节奏。

## 使用边界

等待客户时长不计入操作分钟。估算不能保证首响，另查[团队排班](https://help.salesmartly.com/docs/team-management)。

## 实现与选型

- [实现代码](../planners.js) · `planners.run(8, inputs, 1)`
- [选型依据：WhatsApp 群发和客户回复能在一个后台管理吗？三款工具与高峰接待对比](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/marketing/broadcast-shared-inbox/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。
