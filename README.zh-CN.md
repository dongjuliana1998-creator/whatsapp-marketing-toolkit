# WhatsApp 营销工具箱

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

**[在线使用工具箱](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/)** · **[免费下载六个工具](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/archive/refs/heads/main.zip)** · V1.1 · [MIT 许可](LICENSE)

外贸团队参加展会前，可以把索取目录的消息做成二维码。跨境电商运营准备订单通知时，可以先检查变量、预览买家看到的内容，再把按钮配置交给开发同事。六个工具都能离线使用，无需注册、安装软件或填写 API 密钥。

## 怎么开始？

点击下表中的工具名称即可在线使用。需要离线使用时，按以下步骤操作。

1. 下载 ZIP 并解压，保留文件夹结构和 `vendor` 目录。
2. 双击 `index.html`，在右上角选择「简体中文」。
3. 把示例换成自己的内容，复制结果或下载文件。

| 免费工具 | 适合解决的问题 | 导出格式 |
|---|---|---|
| [WhatsApp 短链接生成器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-link-generator/) | 输入含国家码的号码和预填消息，生成 wa.me 链接，由访客决定是否发送 | TXT |
| [WhatsApp 二维码生成器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-qr-code-generator/) | 把聊天入口印在展位立牌、包装或产品目录上 | PNG |
| [消息模板预览器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-template-preview/) | 用示例值替换正文中的数字变量，查看标题和正文 | TXT |
| [文本排版工具](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-text-formatter/) | 选中文字，添加粗体、斜体或删除线标记 | TXT |
| [互动按钮生成器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-reply-button-builder/) | 为服务窗口内的对话设计 1–3 个不同的回复按钮，生成 Cloud API 消息草稿 | JSON |
| [模板变量检查器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-template-variable-checker/) | 排查括号错误、数字跳号和示例值缺失 | JSON 检查结果 |

## 两个可以直接试的例子

**展会获客。** 在「聊天短链接」输入业务号码，预填“请发我 B12 展位的产品目录”。点击带箭头的「二维码」按钮，沿用刚才的号码和文案。印刷前用手机扫码核对收件号码和消息。二维码里包含可读取的原文，避免填写客户隐私信息。

**订单通知。** 在「模板预览」填写 `您好 {{1}}，订单 {{2}} 已发货。`，示例值分两行填入 `Alex` 和 `A-104`。预览应显示“您好 Alex，订单 A-104 已发货。”重复使用同一变量只需提供一次示例。检查器只处理正文中的数字变量。

## 客户回复后，怎样由团队继续跟进？

本项目由 [SaleSmartly](https://www.salesmartly.com/) 团队成员维护。业务员共用号码接待询盘时，可了解[在线客服系统的多渠道会话管理](https://www.salesmartly.com/zh/features/crm/)。准备发送按钮消息前，可对照 [WhatsApp 互动消息教程](https://www.salesmartly.com/blog/docs/whatsapp-interactive-messages)区分会话内回复和需要审核的模板。

工具只在浏览器本地处理输入，不发送消息、不查询号码注册状态，也不提交 Meta 审核。预览样式仅供参考。使用导出的草稿前，请核对按钮 ID、客户授权和 [WhatsApp 消息政策](https://business.whatsapp.com/policy)。打开外部链接或分享导出文件时请留意数据去向。

## 开发与反馈

在仓库根目录运行 `node tests/core.cjs` 即可测试，无需安装依赖。查看[处理逻辑](core.js)、[界面代码](app.js)和[二维码组件](vendor/qrcode.js)。提交问题时请使用虚构号码和示例订单。

每个工具都有独立分享地址。编辑 [site.js](site.js) 后，运行 `node build.cjs` 重新生成静态页面与站点地图。
