# Facebook and TikTok attribution for one WhatsApp inbox

[双广告入口与订单去重 · Examples](../README.md) · [Input](input.json) · [Implementation](index.cjs) · [Expected output](expected.json)

## Can two advertising platforms each claim the same order?

Use normalized, chronological touches from separate integrations. First and last are two views of one order. Unknown traffic does not erase the last observed ad.

## Replay locally

From the repository root, run the first command with Node.js 18+. For a second run, save a copy of the input as my-case.json and change one field.

```sh
node examples/ad-attribution/index.cjs
node examples/ad-attribution/index.cjs my-case.json
```

Synthetic fixture result

```json
[
  {
    "store": "S",
    "id": "7",
    "buyer": "B",
    "value": 90,
    "first": "facebook:42",
    "last": "tiktok:42"
  }
]
```

## What to check before deployment

This sample assumes matched customer IDs, a single attribution period and an agreed order value. A TikTok ID must come from its own integration, never from a missing Meta referral.

[Source documentation](https://help.salesmartly.com/docs/tiktok-ad/open) · [Related buying study](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/en/whatsapp-ad-attribution/index.md)

This offline example runs a local rule on invented data. It does not send messages, authenticate callbacks or claim a provider passed a live test.
