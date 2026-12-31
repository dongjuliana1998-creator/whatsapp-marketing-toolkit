# WhatsApp Webhook Inspector · Meta Cloud API 回调检查器

[浏览器试用 / Try sample](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/inspector/) · [字段字典与错误排查](reference.md) · [接入方案研究](https://dongjuliana1998-creator.github.io/cross-border-messaging-guide/research/whatsapp-api/access/)

**Which URL goes in Meta?** Use your HTTPS reverse proxy pointing only to port 8787 at /webhook. The Pages demo parses redacted JSON locally. The self-hosted server verifies Meta signatures. Keep the dashboard on localhost.

## 无账号复现

在线点“示例”可见 4 行事件、1 次重复。先收到 read 再收到较早发生的 delivered，表格按 UTC 时间排列，保留原始到达序。失败的第三条消息显示 131026。下载文件不含原文、广告 ID、点击 ID 和号码。时间和错误码仍可能与内部日志关联，分享前复核。

## 本地接收 / Run locally

在仓库根目录运行 Node.js 22+，无需 npm 安装。先跑测试，它在临时端口用合成载荷发送真实 HTTP 请求。

```sh
node inspector/test.cjs
# Bash: enter your Meta app secret and a distinct random verification token privately
read -rs -p 'App secret: ' APP_SECRET
read -rs -p 'Verification token: ' VERIFY_TOKEN
export APP_SECRET VERIFY_TOKEN
node inspector/server.cjs
```

Docker 可替代最后一步，沿用上面导出的变量。仅在可信单机运行，不要将容器加入共享网络。

```sh
docker build -t wa-inspector inspector
docker run --rm --read-only --network bridge -e APP_SECRET -e VERIFY_TOKEN -p 127.0.0.1:8787:8787 -p 127.0.0.1:8788:8788 wa-inspector
```

1. 浏览器打开 http://127.0.0.1:8788/ 。仅在本机查看，无登录保护。关闭进程后内存数据消失。
2. 使用测试应用，反向代理只转发 HTTPS 的精确路径 /webhook 到 http://127.0.0.1:8787/webhook ，保留 GET 查询参数、POST 原始字节与 X-Hub-Signature-256。关闭查询串与正文日志，启用限流。绝不转发 8788。
3. 在 Meta 应用的 WhatsApp Webhooks 设置填写公网 HTTPS 地址和同一 VERIFY_TOKEN，验证后订阅 messages，确认应用已订阅对应 WABA。用测试号发消息，检查面板。APP_SECRET 是应用密钥，不能用访问令牌代替。
4. GET 403 检查验证令牌，POST 401 查应用密钥和代理改写，400 查 JSON，413 超过 1 MiB，422 非 WABA。已验签但未支持的变更返回 200 ignored，避免触发重试。

[Meta 验证规范](https://developers.facebook.com/docs/graph-api/webhooks/getting-started) · [官方签名示例](https://github.com/fbsamples/whatsapp-api-examples/tree/main/signature-validation-with-webhooks-payloads)

仅供调试。单进程内存保留最近 200 个事件，按 WABA、号码 ID、消息 ID、事件类型、时间、错误码组合去重，淘汰后可再次出现。没有持久化、业务转发或多租户隔离。不要覆盖生产回调。
