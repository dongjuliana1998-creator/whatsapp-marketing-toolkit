# Brand and purpose specific opt-out reconciliation

[按品牌与用途合并退订 · Examples](../README.md) · [Input](input.json) · [Implementation](index.cjs) · [Expected output](expected.json)

## Which buyers remain after a late unsubscribe arrives?

Events use [brand, buyer, purpose, sequence, action]. Compare sequence numbers instead of file order. A denial wins a tie. Return only explicit grants in the requested scope.

## Replay locally

From the repository root, run the first command with Node.js 18+. For a second run, save a copy of the input as my-case.json and change one field.

```sh
node examples/consent-filter/index.cjs
node examples/consent-filter/index.cjs my-case.json
```

Synthetic fixture result

```json
[
  "U3"
]
```

## What to check before deployment

Apply global suppression lists before this scoped example. Sequence numbers must be comparable. Evidence quality, retention rules and legal eligibility need separate review.

[Source documentation](https://business.whatsapp.com/policy) · [Related buying study](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/en/whatsapp-messaging-limits/index.md)

This offline example runs a local rule on invented data. It does not send messages, authenticate callbacks or claim a provider passed a live test.
