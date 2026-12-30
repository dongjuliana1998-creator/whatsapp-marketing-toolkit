# WhatsApp 模板变量检查器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-template-variable-checker/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-template-variable-checker/#embed) · 导出 JSON

## 模板变量重复出现需要几行示例？

**按不同数字变量准备示例，同一编号复用同一个值。先验变量顺序，再验业务数据。**

## 复算示例

1. 正文「{{1}}，订单 {{2}} 已发出。谢谢 {{1}}」，示例分两行输入 Alex、O17。
2. 得到两个示例值，Alex 在预览中出现两次。JSON 保留正文及 exampleValues。
3. 把 {{2}} 改成 {{3}} 应提示跳号。单层括号、额外示例和内部空行也会导致失败。

## 使用边界

只检查正文数字变量，无法判断命名变量、消息类别及审核结果。

## 实现与选型

- [实现代码](../core.js) · `template → exampleValues`
- [选型依据：WhatsApp 群发为什么没有送达？从许可名单查到客户回复](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/marketing/campaign-audit/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。
