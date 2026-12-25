---
sidebar_label: Idempotency
---

# Idempotency Plugin

This plugin makes it safe to send a request twice. If a client loses the connection after paying, it can try again with the same key. It then gets the first answer back, and your handler does not run again.

## Install

```bash
burger-api add idempotency
```

To update the copy later, run `burger-api add idempotency --force`.

## Register

Register it after your auth plugin:

```ts title="src/plugins.ts"
import type { PluginRegistrar } from "burger-api";
import { idempotency } from "../ecosystem/plugins/idempotency/idempotency";

export default (burger: PluginRegistrar) => {
  burger.usePlugin(idempotency());
};
```

The client sends a key of its own with each new action:

```bash
curl -X POST http://localhost:4000/api/orders \
  -H "Authorization: Bearer <token>" \
  -H "Idempotency-Key: 6f1c3a90-7d1d-4fc4" \
  -H "Content-Type: application/json" \
  -d '{"item":"burger"}'
```

A repeat gets the saved response with the header `Idempotency-Replayed: true`.

## Options

- `ttl`: how long answers are kept, in seconds. Default `86400` (24 hours).
- `required`: reject requests without a key. Default `false`.
- `methods`: default `["POST", "PATCH"]`.
- `scope`: a function that returns who the caller is.
- `store`: where answers are kept. Default is in memory, for one server.

The full list is in `ecosystem/plugins/idempotency/README.md`.

## Good to know

- Answers are kept per caller: the logged-in user, or the `Authorization` or `X-API-Key` header. When there is none of these, nothing is saved. With cookie logins, set `scope`.
- The same key with a different body gets `422`. A repeat while the first request still runs gets `409`.
- Server errors (5xx) are not saved, so the client can try again.

## Related

- [Hooks & Plugins](/docs/ecosystem/hooks-plugins)
- [Ecosystem](/docs/ecosystem/introduction)
