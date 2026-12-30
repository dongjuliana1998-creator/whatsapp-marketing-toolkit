# WhatsApp 互动回复按钮生成器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-reply-button-builder/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-reply-button-builder/#embed) · 导出 JSON

## WhatsApp 回复按钮如何对应销售、售后与转人工？

**按下一步动作命名，并将每个按钮 ID 映射到队列。调整文案排序后要同步改路由。**

## 复算示例

1. 填测试号码，正文「需要哪项帮助？」，按钮逐行输入报价、查单、人工。
2. 检查 interactive.action.buttons 下的 choice_1、choice_2、choice_3。交换前两项后，choice_1 应改为查单。
3. 本工具接受 1–3 个不重复标题，每项最多 20 个字符。选项过多时先分业务类型。

## 使用边界

导出会话内交互消息 JSON 草稿，不自动创建队列，也不是已获批模板。

## 实现与选型

- [实现代码](../core.js) · `buttons → interactive.action.buttons`
- [选型依据：关键词自动回复、聊天机器人和 AI Agent 怎么分工？](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/ai/routing/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。
