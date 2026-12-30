# Click-to-WhatsApp 广告 ROI 计算器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/click-to-whatsapp-roi-calculator/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/click-to-whatsapp-roi-calculator/#embed) · 导出 TXT

## 广告 ROAS 达 4 倍，WhatsApp 活动一定赚钱吗？

**把同周期归因收入换成毛利再扣营销成本，已经扣过的项目不能重复计费。**

## 复算示例

1. 广告费 1000，其他费用 100，会话 400，成交会话 20，收入 4000，毛利率 40%。
2. ROAS 为 4，净贡献 4000 × 40% − 1100 = 500，ROI 约 45.45%。毛利率低于 27.5% 就会亏损。
3. 同一会话买两单只算一次成交会话。按订单键合并人工与系统回传，避免重复归因。

## 使用边界

单次会话广告费 2.5 不等于付费客户获取成本。工具不连接广告账户，不能证明因果增量。

## 实现与选型

- [实现代码](../planners.js) · `planners.run(2, inputs, 1)`
- [选型依据：WhatsApp 广告转化回传工具怎么选？Meta 线索、订单与付款事件对账](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/integrations/whatsapp-conversion-tools/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。

延伸测试 · [双广告入口与订单去重](../examples/ad-attribution/README.md)
