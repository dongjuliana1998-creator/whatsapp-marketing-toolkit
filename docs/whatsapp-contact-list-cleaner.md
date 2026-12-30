# WhatsApp Excel 客户名单清洗器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-contact-list-cleaner/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-contact-list-cleaner/#embed) · 导出 TXT

## Excel 名单有重复号码，可以直接去重群发吗？

**先保留品牌、同意目的及退订时间，再复制号码列。纯号码去重不能解决客户许可冲突。**

## 复算示例

1. 按行粘贴 +1 202 555 0147、0012025550147、+44 7700 900123、N/A，跳过表头。
2. 输出 12025550147 与 447700900123，重复 1 行，第 4 行待复核。下载为 TXT。
3. 科学计数法已舍入时回原始导出恢复。只校验 7–15 位号码格式，不查账号注册状态。

## 使用边界

[SaleSmartly 导入说明](https://help.salesmartly.com/docs/Customer-Information)要求按 Excel 模板填写区号、空格、号码，注明该入口不支持 +86。此工具接收复制的列，不直接读取 XLSX。

## 实现与选型

- [实现代码](../planners.js) · `planners.run(0, inputs, 1)`
- [选型依据：WhatsApp 群发软件对比与推荐](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/marketing/broadcast-software/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。

延伸测试 · [Excel 导入前的号码异常队列](../examples/contact-import/README.md)
