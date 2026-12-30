# Conversation and contact access audit

[会话与档案权限差异检查 · Examples](../README.md) · [Input](input.json) · [Implementation](index.cjs) · [Expected output](expected.json)

## Can a seller see a former customer after a handoff?

Compare observed access with a target where only the current owner and a supervisor may read each resource. A correct inbox view can hide a contact-directory leak.

## Replay locally

From the repository root, run the first command with Node.js 18+. For a second run, save a copy of the input as my-case.json and change one field.

```sh
node examples/visibility-audit/index.cjs
node examples/visibility-audit/index.cjs my-case.json
```

Synthetic fixture result

```json
[
  [
    "A",
    "profile",
    "excess"
  ],
  [
    "M",
    "profile",
    "untested"
  ]
]
```

## What to check before deployment

Use anonymized rows from a controlled test. Missing observations are reported separately and never counted as denials. This checker does not enforce permissions.

[Source documentation](https://www.salesmartly.com/blog/docs/whatsapp-api-agent-permissions) · [Related buying study](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/en/whatsapp-crm-integration/index.md)

This offline example runs a local rule on invented data. It does not send messages, authenticate callbacks or claim a provider passed a live test.
