# WhatsApp 群发分批计划生成器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-broadcast-batch-planner/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-broadcast-batch-planner/#embed) · 导出 TXT

## 530 位授权客户分三批，如何避免重发或漏发？

**冻结名单再按行号分批。临时退订需发送前排除，不要重新排序后沿用旧行号。**

## 复算示例

1. 人数 530，每批 200，间隔 30 分钟，设备时间 2026-12-30 09:00 开始。
2. 09:00 对应 1–200 行，09:30 对应 201–400 行，10:00 对应 401–530 行。尾批 130 人，表头不占行号。
3. 第二批部分失败时按成功记录排除已发联系人，不能整批重跑。

## 使用边界

计划不执行发送，不能扩大组合额度。使用前核对[群发任务](https://help.salesmartly.com/docs/whatsapp-bulk-messaging)。

## 实现与选型

- [实现代码](../planners.js) · `planners.run(5, inputs, 1)`
- [选型依据：WhatsApp API 一天能群发多少客户？额度、吞吐量与送达量怎么算](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/marketing/messaging-limits/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。

延伸测试 · [多号码滚动额度计算](../examples/rolling-capacity/README.md)
