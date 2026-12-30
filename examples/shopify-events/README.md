# Shopify checkout cancellation and split fulfillment

[Shopify 付款拦截与拆包去重 · Examples](../README.md) · [Input](input.json) · [Implementation](index.cjs) · [Expected output](expected.json)

## Which notifications survive a payment and two shipments?

At dispatch, read current paid checkout keys and suppress pending recovery drafts. Deduplicate shipping drafts by shop, order and fulfillment. The test uses normalized events, not raw Shopify webhooks.

## Replay locally

From the repository root, run the first command with Node.js 18+. For a second run, save a copy of the input as my-case.json and change one field.

```sh
node examples/shopify-events/index.cjs
node examples/shopify-events/index.cjs my-case.json
```

Synthetic fixture result

```json
[
  [
    "S",
    "ship",
    "O7",
    "P1"
  ],
  [
    "S",
    "ship",
    "O7",
    "P2"
  ]
]
```

## What to check before deployment

A document-level order key loses a second package. Persist the dispatch key atomically before sending and recheck cancellation, permission and approved template at dispatch. No network calls are made.

[Source documentation](https://shopify.dev/docs/apps/build/webhooks) · [Related buying study](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/en/whatsapp-integration-options/index.md)

This offline example runs a local rule on invented data. It does not send messages, authenticate callbacks or claim a provider passed a live test.
