# Multi-number routing with a human fallback

[多号码分配与夜班兜底 · Examples](../README.md) · [Input](input.json) · [Implementation](index.cjs) · [Expected output](expected.json)

## Should an offline owner receive the next live chat?

Use a per-number list of eligible agents. Prefer an available owner, then the first eligible online agent. Preserve the permanent owner in the routing result.

## Replay locally

From the repository root, run the first command with Node.js 18+. For a second run, save a copy of the input as my-case.json and change one field.

```sh
node examples/number-routing/index.cjs
node examples/number-routing/index.cjs my-case.json
```

Synthetic fixture result

```json
[
  {
    "number": "N1",
    "owner": "A",
    "agent": "B"
  },
  {
    "number": "N2",
    "owner": "C",
    "agent": null
  },
  {
    "number": "N3",
    "owner": "B",
    "agent": null
  }
]
```

## What to check before deployment

No match means hold for review. Production routing needs load checks, authorization and escalation timers. These rules illustrate a proposed policy, not a vendor default.

[Source documentation](https://help.salesmartly.com/docs/team-management) · [Related buying study](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/en/whatsapp-business-app-coexistence/index.md)

This offline example runs a local rule on invented data. It does not send messages, authenticate callbacks or claim a provider passed a live test.
