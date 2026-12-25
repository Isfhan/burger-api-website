---
sidebar_label: Server Timing
---

# Server Timing Hook

This hook shows how long a request took, and which part was slow, in the Network tab of your browser.

## Install

```bash
burger-api add server-timing
```

To update the copy later, run `burger-api add server-timing --force`.

## Add it

```ts title="src/hooks.ts"
import { serverTiming } from "../ecosystem/hooks/server-timing/server-timing";

export const onRequest = [serverTiming()];
```

Time a part of a handler with `timing()`:

```ts title="src/api/users/route.ts"
import type { BurgerContext } from "burger-api";
import { timing } from "../../../ecosystem/hooks/server-timing/server-timing";

export async function GET(ctx: BurgerContext) {
  const users = await timing(ctx, "db", () => ctx.services.db.listUsers());
  return Response.json(users);
}
```

## Options

- `enabled`: `true`, `false`, or a function that decides per request. Default `true`.

The full list is in `ecosystem/hooks/server-timing/README.md`.

## Good to know

Timings tell visitors something about how your app works. To show them only in development, pass `enabled: process.env.NODE_ENV === "development"`.

## Related

- [Hooks & Plugins](/docs/ecosystem/hooks-plugins)
- [Ecosystem](/docs/ecosystem/introduction)
