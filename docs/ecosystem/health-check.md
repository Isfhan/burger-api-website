---
sidebar_label: Health Check
---

# Health Check Hook

This hook adds two addresses that your hosting platform can ask: is the app alive, and is it ready for traffic?

## Install

```bash
burger-api add health-check
```

To update the copy later, run `burger-api add health-check --force`.

## Add it

Put it first in `onRequest`, so rate limits and logging do not affect it:

```ts title="src/hooks.ts"
import { healthCheck } from "../ecosystem/hooks/health-check/health-check";
import { db } from "./db";

export const onRequest = [
  healthCheck({
    checks: { db: async () => (await db.ping()) === true },
  }),
];
```

- `GET /livez` always answers `200`.
- `GET /readyz` answers `200` when every check returns `true`. Otherwise it answers `503`, also while the app is [stopping](/docs/deployment/bun#graceful-shutdown).

## Options

- `checks`: named functions that return `true` when something works.
- `timeout`: longest time for one check, in milliseconds. Default `5000`.
- `live` and `ready`: the two addresses. Defaults `/livez` and `/readyz`.

The full list is in `ecosystem/hooks/health-check/README.md`.

## Related

- [Hooks & Plugins](/docs/ecosystem/hooks-plugins)
- [Ecosystem](/docs/ecosystem/introduction)
