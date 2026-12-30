# WhatsApp lead mapping across brands

[CRM 建档与跨品牌去重 · Examples](../README.md) · [Input](input.json) · [Implementation](index.cjs) · [Expected output](expected.json)

## What happens when two brands receive a message from the same buyer?

Scope the contact by brand and normalized buyer ID. Deduplicate activities within each contact by message ID. A duty agent may reply without overwriting the original owner.

## Replay locally

From the repository root, run the first command with Node.js 18+. For a second run, save a copy of the input as my-case.json and change one field.

```sh
node examples/crm-upsert/index.cjs
node examples/crm-upsert/index.cjs my-case.json
```

Synthetic fixture result

```json
[
  {
    "brand": "A",
    "buyer": "U7",
    "owner": "Lin",
    "messages": [
      "M1",
      "M2"
    ]
  },
  {
    "brand": "B",
    "buyer": "U7",
    "owner": "Lee",
    "messages": [
      "M3"
    ]
  }
]
```

## What to check before deployment

Rows use [brand, buyer, message, duty agent] in arrival order. The first duty agent is the initial owner in this example. Explicit reassignment needs a separate event.

[Source documentation](https://help.salesmartly.com/docs/webhook-use) · [Related buying study](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/en/whatsapp-crm-integration/index.md)

This offline example runs a local rule on invented data. It does not send messages, authenticate callbacks or claim a provider passed a live test.
