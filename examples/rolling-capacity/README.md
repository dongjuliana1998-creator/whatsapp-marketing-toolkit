# Rolling WhatsApp recipient capacity across senders

[多号码滚动额度计算 · Examples](../README.md) · [Input](input.json) · [Implementation](index.cjs) · [Expected output](expected.json)

## When does a second sender actually gain capacity?

Within a single portfolio, count distinct recipients of delivered messages outside service windows during the preceding 24 hours. Rows use [sender, recipient, UTC time]. Retain the latest touch for each recipient.

## Replay locally

From the repository root, run the first command with Node.js 18+. For a second run, save a copy of the input as my-case.json and change one field.

```sh
node examples/rolling-capacity/index.cjs
node examples/rolling-capacity/index.cjs my-case.json
```

Synthetic fixture result

```json
[
  {
    "at": "2026-12-30T09:00Z",
    "used": 3,
    "available": 0
  },
  {
    "at": "2026-12-30T10:01Z",
    "used": 3,
    "available": 0
  },
  {
    "at": "2026-12-30T12:01Z",
    "used": 1,
    "available": 2
  }
]
```

## What to check before deployment

Use offset-qualified timestamps. The model excludes the left boundary. It cannot read account limits or predict delivery. Supply only qualifying events and verify remaining capacity in the account.

[Source documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits) · [Related buying study](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/en/whatsapp-messaging-limits/index.md)

This offline example runs a local rule on invented data. It does not send messages, authenticate callbacks or claim a provider passed a live test.
