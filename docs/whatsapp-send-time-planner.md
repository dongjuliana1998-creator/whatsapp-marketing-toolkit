# WhatsApp 全球发送时间规划器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-send-time-planner/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-send-time-planner/#embed) · 导出 TXT

## 巴西客户白天上班，上海团队几点安排 WhatsApp 发送？

**先用同类活动选择客户时段，再换算排期。缺少历史样本时先做分时小批量测试。**

## 复算示例

1. 客户日期 2026-12-30，America/Sao_Paulo，9 到 17，团队 Asia/Shanghai。
2. 上海时间 12 月 30 日 20:00 至 31 日 04:00，跨日共 8 小时，结束时刻不计入。
3. 按活动当天重新换算。多个时区的市场按城市分组，不能用首都时间覆盖全国。

## 使用边界

工具按 15 分钟间隔换算，不预测回复率。跨日发送前复查值班与客户静默要求。

## 实现与选型

- [实现代码](../planners.js) · `planners.run(4, inputs, 1)`
- [选型依据：WhatsApp 群发什么时间发？送达、已读与 AI 客服效果实证报告](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/field-reports/whatsapp-ai-2026/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。
