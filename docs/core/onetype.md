---
sidebar_label: OneType (typed client)
---

# OneType: the Typed Client

OneType calls your API from your frontend with full types. Your editor knows every path, param, body field and response, and shows an error when a name is wrong. The types come from the `schema.ts` files you already have.

Your API stays a normal REST API, so mobile apps, `curl` and other languages keep working.

You need `burger-api` 1.0.0-beta.12 and the CLI 1.0.0-beta.13, or newer.

## Set it up

**1. Create the API types.** Run this once in your API project:

```bash
burger-api generate client
```

It creates `src/client.gen.ts`, a list of your routes. Commit the file, and don't edit it. `burger-api dev` updates it when you add, move or remove a route.

**2. Install `burger-api` in your frontend:**

```bash
bun add burger-api@latest
```

**3. Create the client:**

```ts title="web/src/api.ts"
import { onetype } from "burger-api/client";
import type { Api } from "../../api/src/client.gen";

export const api = onetype<Api>("http://localhost:4000");
```

The frontend must be able to read the API's files, so keep both in one repository. Only the small client reaches the browser, never your server code.

If the frontend runs on another address than the API, add the [CORS hook](/docs/ecosystem/cors) to the API. If both share one address, use `onetype<Api>("")`.

## Call a route

Write the path as it is in your API. The options are typed for that route:

```ts
await api.get("/api/users/:id", { params: { id: "1" } });
await api.get("/api/users", { query: { page: 2 } });
await api.post("/api/users", { body: { name: "Ada" } });
await api.post("/api/upload", { form: { title: "Photo", file } });
await api.get("/api/files/*", { wildcardParams: ["docs", "a.png"] });
```

There is a method for `get`, `post`, `put`, `patch` and `delete`.

| Option | What it does |
| --- | --- |
| `params` | Values for `[id]` folders |
| `wildcardParams` | Values for a `[...]` folder, one per path part |
| `query` | Query string. An array repeats the key |
| `body` | Sent as JSON |
| `form` | Sent as form data, also with files |
| `headers` | Extra headers for this request |
| `signal` | Cancels the request |
| `init` | Other `fetch` options, like `cache` |

## Use the response

You get `data` when it worked and `error` when it did not:

```ts
const { data, error } = await api.get("/api/users/:id", {
  params: { id: "1" },
});

if (error) {
  console.error(error.title);
} else {
  console.log(data.name);
}
```

An error status such as 404 does not throw. A request that gets no answer at all, for example when the network is down, throws like `fetch` does.

### Type the response

`data` gets its type from the `response` schema of the route. Without one, `data` is `unknown`.

```ts title="src/api/users/schema.ts"
import { z } from "zod";

const User = z.object({ id: z.string(), name: z.string() });

export const POST = {
  body: z.object({ name: z.string() }),
  response: {
    201: User,
    409: z.object({ taken: z.string() }),
  },
};
```

Each status has its own type:

```ts
const result = await api.post("/api/users", { body: { name: "Ada" } });

if (result.status === 409) {
  console.log(result.error.taken);
}
```

`result.response` is the original `Response`. Use it for files and [streams](/docs/core/streaming).

## Send a login token

Headers can be a function. It runs for every request, so the token is always current:

```ts
const api = onetype<Api>("https://api.example.com", {
  headers: () => ({ authorization: `Bearer ${getToken()}` }),
});
```

To send cookies to another address, pass `init: { credentials: "include" }`.

## Name a type

Use `ApiData` and `ApiBody` for props, variables and forms:

```ts
import type { ApiBody, ApiData } from "burger-api/client";

type User = ApiData<Api, "GET", "/api/users/:id">;
type NewUser = ApiBody<Api, "POST", "/api/users">;
```

## Typed tests

OneType also works with the [test helper](/docs/advanced/testing), without a port:

```ts
import { createTestApp } from "burger-api/testing";

const app = createTestApp(burger);
const api = onetype<Api>("http://localhost", { fetch: app.request });
```

## Good to know

- APIs written in JavaScript work too. Set `allowJs: true` in the frontend's `tsconfig.json`.
- WebSocket routes are not covered yet.

## Related

- [Response Validation](/docs/validation/response)
- [Generate Command](/docs/cli/generate)
- [CORS](/docs/ecosystem/cors)
