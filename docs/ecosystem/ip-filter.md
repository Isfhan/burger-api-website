---
sidebar_label: IP Filter
---

# IP Filter Hook

This hook allows or blocks requests by IP address.

## Install

```bash
burger-api add ip-filter
```

To update the copy later, run `burger-api add ip-filter --force`.

## Add it

```ts title="src/hooks.ts"
import { ipFilter } from "../ecosystem/hooks/ip-filter/ip-filter";

export const onRequest = [ipFilter({ allow: ["10.0.0.0/8", "203.0.113.7"] })];
```

## Options

- `allow`: only these addresses get in.
- `deny`: these addresses never get in, even when `allow` lists them.
- `getIp`: a function that returns the client address. Default `ctx.ip`.

Both lists take IPv4 and IPv6 addresses, and ranges such as `10.0.0.0/8`. The full list is in `ecosystem/hooks/ip-filter/README.md`.

## Good to know

- Blocked requests get `403`. So do requests with an unknown address.
- Behind a proxy, `ctx.ip` is the proxy's address. Use `getIp` to read the header your proxy sets, and only if the proxy overwrites it on every request.

## Related

- [Hooks & Plugins](/docs/ecosystem/hooks-plugins)
- [Ecosystem](/docs/ecosystem/introduction)
