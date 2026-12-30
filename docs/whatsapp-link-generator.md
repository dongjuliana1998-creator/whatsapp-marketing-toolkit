# WhatsApp 短链接生成器使用指南

[工具目录](README.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-link-generator/) · [嵌入预览](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-link-generator/#embed) · 导出 TXT

## 网站和展位用同一个 WhatsApp 号码，怎样区分询盘？

**为入口分配「网站报价 B」和「展会目录 A」等可读短语。需要按广告付费结算时，改查广告事件。**

## 复算示例

1. 号码填 +1 202 555 0147，正文填 A & B。
2. 生成 https://wa.me/12025550147?text=A%20%26%20B 。打开后草稿仍含 &，访客自行决定是否发送。
3. & 后文字消失时检查手工拼接。出现 %2520 往往说明重复编码。

## 使用边界

预填内容可以被修改，不作为独立归因证据。链接会公开号码与文案，不要写入个人资料或私密报价。

## 实现与选型

- [实现代码](../core.js) · `chat → number → encodeURIComponent`
- [选型依据：WhatsApp API 不同行业的询盘转化率怎么比较？](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/research/marketing/industry-inquiries/index.md)
- [相关资源](../awesome-whatsapp-tools/README.md) · 示例为测试输入，使用客户资料前先脱敏。
