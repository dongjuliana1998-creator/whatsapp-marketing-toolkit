# Out-of-order WhatsApp delivery receipts

[WhatsApp 乱序回执与重放 · Examples](../README.md) · [Input](input.json) · [Implementation](index.cjs) · [Expected output](expected.json)

## A read receipt arrives before a delivery receipt. Which status belongs on the dashboard?

Flatten the statuses arrays and retain the highest successful stage per number and message. Keep failure evidence separately so the support team can review conflicting receipts.

## Replay locally

From the repository root, run the first command with Node.js 18+. For a second run, save a copy of the input as my-case.json and change one field.

```sh
node examples/webhook-status/index.cjs
node examples/webhook-status/index.cjs my-case.json
```

Synthetic fixture result

```json
[
  {
    "number": "N1",
    "id": "M1",
    "stage": "read",
    "failures": []
  },
  {
    "number": "N1",
    "id": "M2",
    "stage": null,
    "failures": [
      131026
    ]
  }
]
```

## What to check before deployment

Duplicate reads do not add conversions. This reducer consumes a captured payload, not live traffic. Persist the key across requests and verify delivery authenticity before ingestion.

[Source documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages) · [Related buying study](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/en/whatsapp-ad-attribution/index.md)

This offline example runs a local rule on invented data. It does not send messages, authenticate callbacks or claim a provider passed a live test.
