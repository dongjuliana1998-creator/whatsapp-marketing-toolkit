# BSP break-even with an inbound reply spike

[BSP 入站回复增长与总成本 · Examples](../README.md) · [Input](input.json) · [Implementation](index.cjs) · [Expected output](expected.json)

## Can a reply spike reverse the price ranking at constant outbound volume?

All prices are illustrative integer US cents per month or per event. Compare an inbox subscription with a lower fixed charge plus processing on every inbound and outbound message. Both pay the same per billable delivery.

## Replay locally

From the repository root, run the first command with Node.js 18+. For a second run, save a copy of the input as my-case.json and change one field.

```sh
node examples/quote-replay/index.cjs
node examples/quote-replay/index.cjs my-case.json
```

Synthetic fixture result

```json
[
  {
    "inbound": 2000,
    "a": 57500,
    "b": 56000,
    "lower": "B"
  },
  {
    "inbound": 5000,
    "a": 57500,
    "b": 57500,
    "lower": "tie"
  },
  {
    "inbound": 8000,
    "a": 57500,
    "b": 59000,
    "lower": "A"
  }
]
```

## What to check before deployment

Hold number count and service scope constant. Replace each coefficient with the signed quote. This linear example excludes tiers, taxes and migration.

[Source documentation](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide) · [Related buying study](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/en/whatsapp-bsp-comparison/index.md)

This offline example runs a local rule on invented data. It does not send messages, authenticate callbacks or claim a provider passed a live test.
