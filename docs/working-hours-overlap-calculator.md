# 全球客户工作时间重叠计算器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/working-hours-overlap-calculator/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/working-hours-overlap-calculator/#embed) · 导出 TXT

## 伦敦买家和上海销售，哪几个小时适合谈报价？

**双方在岗时安排实时沟通，给翻译和准备留缓冲。没有交集时改为异步交接。**

## 复算示例

1. 客户日期 2026-12-30，Europe/London 9–17，Asia/Shanghai 9–19。
2. 重叠 2 小时，伦敦 09:00–11:00，上海 17:00–19:00。会议 45 分钟则上海最晚 18:15 开始。
3. 跨夜班可填 22 到 6，节假日另行排除。改为夏季会议时要按当天日期重算。

## 使用边界

按 15 分钟间隔求交集。若需要晚班中文售后，另向供应商确认服务时间。

## 实现与选型

- [实现代码](../planners.js) · `planners.run(6, inputs, 1)`
- [选型依据：WhatsApp BSP 有中文支持吗？怎样验收中文后台和售后？](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/cross-border-business/chinese-support/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。
