---
sidebar_label: Webhook Signature
---

# Webhook Signature Hook

This hook checks that a webhook really comes from the service that claims to send it. It supports Stripe, GitHub, Slack and [Standard Webhooks](https://www.standardwebhooks.com).

## Install

```bash
burger-api add webhook-signature
```

To update the copy later, run `burger-api add webhook-signature --force`.

## Add it

Add it to the webhook's own route:

```ts title="src/api/webhooks/stripe/hooks.ts"
import { webhookSignature } from "../../../../ecosystem/hooks/webhook-signature/webhook-signature";

export const beforeRoute = [
  webhookSignature({
    provider: "stripe",
    secret: process.env.STRIPE_WEBHOOK_SECRET!,
  }),
];
```

If you use an auth plugin, open the route with `auth: false` in its `config.ts`. The signature is the check.

## Options

- `provider`: `"stripe"`, `"github"`, `"slack"` or `"standard"`.
- `secret`: the signing secret. Pass a list while you change to a new one.
- `tolerance`: how old a webhook may be, in seconds. Default `300`. GitHub sends no time, so it does not apply there.
- `verify`: your own check for any other service. It gets `ctx` and the raw body.

The full list is in `ecosystem/hooks/webhook-signature/README.md`.

## Good to know

A missing or wrong signature gets `401`. Your handler can still read the body as usual.

## Related

- [Hooks & Plugins](/docs/ecosystem/hooks-plugins)
- [Ecosystem](/docs/ecosystem/introduction)
