---
sidebar_label: CSRF
---

# CSRF Hook

This hook stops other websites from sending `POST`, `PUT`, `PATCH` or `DELETE` requests to your app in a visitor's name. Use it when your app logs people in with cookies, for example with the [session plugin](/docs/ecosystem/session).

## Install

```bash
burger-api add csrf
```

To update the copy later, run `burger-api add csrf --force`.

## Add it

```ts title="src/hooks.ts"
import { csrf } from "../ecosystem/hooks/csrf/csrf";

export const onRequest = [csrf({ origin: "https://app.example.com" })];
```

List your public address in `origin`. Behind an HTTPS proxy your app sees `http://`, so it cannot know the public address by itself.

## Options

- `origin`: addresses that may send requests. A string, a list, or a function that returns `true` or `false`.
- `skip`: a function that returns `true` for requests that need no check, such as webhooks.

The full list is in `ecosystem/hooks/csrf/README.md`.

## Good to know

- Blocked requests get `403`.
- Clients without cookies, such as other servers, still work.
- WebSocket connections are not checked. Check the `Origin` header in the WebSocket route if it relies on cookies.

## Related

- [Hooks & Plugins](/docs/ecosystem/hooks-plugins)
- [Ecosystem](/docs/ecosystem/introduction)
