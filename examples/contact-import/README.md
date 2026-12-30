# Spreadsheet phone import with an exception queue

[Excel 导入前的号码异常队列 · Examples](../README.md) · [Input](input.json) · [Implementation](index.cjs) · [Expected output](expected.json)

## Which rows should an operator restore from the original spreadsheet?

Export a text column from Excel and pass the cells as JSON strings. This deliberately rejects scientific notation and ambiguous local numbers. Country codes are mandatory.

## Replay locally

From the repository root, run the first command with Node.js 18+. For a second run, save a copy of the input as my-case.json and change one field.

```sh
node examples/contact-import/index.cjs
node examples/contact-import/index.cjs my-case.json
```

Synthetic fixture result

```json
{
  "groups": {
    "12025550147": [
      1,
      2
    ],
    "447700900123": [
      5
    ]
  },
  "review": [
    3,
    4
  ]
}
```

## What to check before deployment

The output is a matching key. Keep the original rows for consent reconciliation before import. The SaleSmartly Excel template has its own spacing and regional restrictions.

[Source documentation](https://help.salesmartly.com/docs/Customer-Information) · [Related buying study](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/en/whatsapp-integration-options/index.md)

This offline example runs a local rule on invented data. It does not send messages, authenticate callbacks or claim a provider passed a live test.
