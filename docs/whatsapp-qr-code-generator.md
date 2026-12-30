# WhatsApp 二维码生成器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-qr-code-generator/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-qr-code-generator/#embed) · 导出 PNG

## WhatsApp 二维码印刷前怎样验证客户交接？

**长期印刷物优先用团队持有的号码。不同展位分开记录入口代号、版本和负责人。**

## 复算示例

1. 用链接生成器填测试号码与 Booth A，切换到二维码并下载 PNG。
2. 用两部手机扫描原图与印刷样张，核对号码和 Booth A。正式收发测试请换成企业控制的号码。
3. 原图可识别但样张失败时检查拉伸和白边。文本过长则缩短草稿。

## 使用边界

二维码内是固定地址，换号码不会更新旧海报。让第二班销售查找同一条测试询盘，确认交接可用。

## 实现与选型

- [实现代码](../app.js) · `qr → canvas → PNG`
- [选型依据：展会名单导入 WhatsApp 后，怎样避免重复营销和客户错分？](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/cross-border-business/handoff/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。
