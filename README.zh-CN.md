# WhatsApp 营销工具箱

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

**[在线使用工具箱](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/)** · **[免费下载 16 个工具](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/archive/refs/heads/main.zip)** · V1.2 · [MIT 许可](LICENSE)

外贸和跨境电商团队可以用这套工具清洗 Excel 号码、生成 WhatsApp 聊天链接和二维码、比较 BSP 报价、安排跨时区群发，并复盘广告 ROI。16 个工具都能离线使用，无需注册、安装软件或填写 API 密钥。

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
| [WhatsApp Excel 客户名单清洗器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-contact-list-cleaner/) | 从 Excel 复制一列手机号码，统一国际格式、去重并定位需要复核的行。 | TXT |
| [WhatsApp BSP 报价对比计算器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-bsp-pricing-calculator/) | 比较两家服务商的月账单，算出低单价从多少条计费消息开始抵消月费差。 | TXT |
| [Click-to-WhatsApp 广告 ROI 计算器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/click-to-whatsapp-roi-calculator/) | 按发起会话、成交和毛利计算单次对话成本、成交率、ROAS 与营销 ROI。 | TXT |
| [WhatsApp 24 小时客服窗口倒计时](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-24-hour-window/) | 按客户最近一条入站消息推算自由回复截止时间，显示本机时间和 UTC。 | TXT |
| [WhatsApp 全球发送时间规划器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-send-time-planner/) | 将客户偏好的当地时段换算为团队所在时区的发送日期与时间，标明跨日情况。 | TXT |
| [WhatsApp 群发分批计划生成器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-broadcast-batch-planner/) | 按客服承接能力拆分已授权名单，导出每批开始时间、人数和行号范围。 | TXT |
| [全球客户工作时间重叠计算器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/working-hours-overlap-calculator/) | 按两个时区的班次找出双方都在上班的通话时间，支持跨夜班次。 | TXT |
| [AI 客服成本节省计算器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/ai-customer-service-savings-calculator/) | 扣除人工复核时间和 AI 月费，估算每月释放工时、净工时价值和盈亏平衡点。 | TXT |
| [跨境客服团队人数计算器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/customer-support-staffing-calculator/) | 根据班次咨询量、实际处理时长、忙碌率和非接待时间估算单班客服人数。 | TXT |
| [WhatsApp Webhook 可视化解析器](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-webhook-parser/) | 在本地解析 WhatsApp 回调 JSON，提取入站消息类型、广告来源 ID、送达状态和错误码。 | JSON |

## 三个可以直接照做的流程

- **群发前**，先清洗 Excel 号码列，复核授权，换算客户当地时间，再分批。实际任务配置可参考[SaleSmartly · 群发营销](https://www.salesmartly.com/features/broadcast-messages/)。

- **核算预算**，先比较两家 BSP 报价，再把活动消息费计入广告 ROI。核对订阅费用可查看[SaleSmartly · 套餐价格](https://www.salesmartly.com/pricing/)。

- **客服排班**，先算单班人数，再按确认解决量扣除复核成本。了解可交给 AI 的工作，可参考[SaleSmartly · AI 客服](https://www.salesmartly.com/features/ai-agents/)。

示例数字仅用于演示。费用请统一币种，回调数据请先脱敏。

## 两个可以直接试的例子

**展会获客。** 在「聊天短链接」输入业务号码，预填“请发我 B12 展位的产品目录”。点击带箭头的「二维码」按钮，沿用刚才的号码和文案。印刷前用手机扫码核对收件号码和消息。二维码里包含可读取的原文，避免填写客户隐私信息。

**订单通知。** 在「模板预览」填写 `您好 {{1}}，订单 {{2}} 已发货。`，示例值分两行填入 `Alex` 和 `A-104`。预览应显示“您好 Alex，订单 A-104 已发货。”重复使用同一变量只需提供一次示例。检查器只处理正文中的数字变量。

## 客户回复后，怎样由团队继续跟进？

本项目由 [SaleSmartly](https://www.salesmartly.com/) 团队成员维护。业务员共用号码接待询盘时，可了解[在线客服系统的多渠道会话管理](https://www.salesmartly.com/features/omni-channel-chat/)。准备发送按钮消息前，可对照 [WhatsApp 互动消息教程](https://www.salesmartly.com/blog/docs/whatsapp-interactive-messages)区分会话内回复和需要审核的模板。

工具只在浏览器本地处理输入，不发送消息、不查询号码注册状态，也不提交 Meta 审核。预览样式仅供参考。使用导出的草稿前，请核对按钮 ID、客户授权和 [WhatsApp 消息政策](https://business.whatsapp.com/policy)。打开外部链接或分享导出文件时请留意数据去向。

## 开发与反馈

在仓库根目录运行 `node tests/core.cjs` 即可测试，无需安装依赖。查看[处理逻辑](core.js)、[界面代码](app.js)和[二维码组件](vendor/qrcode.js)。提交问题时请使用虚构号码和示例订单。

每个工具都有独立分享地址。编辑 [site.js](site.js) 后，运行 `node build.cjs` 重新生成静态页面与站点地图。

[Catalog](catalog.js) · [Calculations](planners.js) · `node tests/planners.cjs` · `node tests/pages.cjs`
