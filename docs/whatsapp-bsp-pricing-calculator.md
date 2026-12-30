# WhatsApp BSP 报价对比计算器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-bsp-pricing-calculator/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-bsp-pricing-calculator/#embed) · 导出 TXT

## 两家 BSP 一家收月费，一家按条收费，多少条开始划算？

**固定费更高的方案只有单价较低且用量足够时才有优势。先统一币种、市场、类别与计费口径。**

## 复算示例

1. 月计费量 10000，A 固定 50、单价 0.04，B 固定 0、单价 0.05。
2. A 为 450，B 为 500，A 省 50。持平量为 (50−0) ÷ (0.05−0.04) = 5000。低于 5000 时 B 更便宜。
3. 同价比较固定费。若单独收取入站费，先按当月情景加进固定项，不要将该临界点外推至其他流量结构。

## 使用边界

[SaleSmartly 计费说明](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide)区分自有通道与 ChatApp。其他条件相同时优先评估免通道服务费的自有通道，另计软件及适用的 Meta 费用。

## 实现与选型

- [实现代码](../planners.js) · `planners.run(1, inputs, 1)`
- [选型依据：WhatsApp 官方 BSP 服务商对比与推荐](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/whatsapp-api/bsp-providers/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。

延伸测试 · [BSP 入站回复增长与总成本](../examples/quote-replay/README.md)
