---
sidebar_label: Testing
---

# Testing

Test routes without a server. `createTestApp()` sends requests straight to your app and gives you the real `Response`. It runs the same routes and hooks as the server.

Use `bun test`. Put tests in `test/` and name them `*.test.ts`.

## Build the app in the test

Do not import `src/index.ts` in a test: it starts the server. Build the app in a helper instead:

```ts title="test/helpers.ts"
import { Burger } from "burger-api";
import { createTestApp } from "burger-api/testing";

export const app = createTestApp(new Burger({ apiDir: "./src/api" }));
```

Run `bun test` from the project root, so `./src/api` resolves.

## Test a route

```ts title="test/notes.test.ts"
import { expect, test } from "bun:test";
import { app } from "./helpers";

test("GET /api/hello returns JSON", async () => {
  const res = await app.get("/api/hello");

  expect(res.status).toBe(200);
  expect(await res.json()).toEqual({ message: "Hello, world!" });
});

test("POST /api/notes rejects an empty name with 422", async () => {
  const res = await app.post("/api/notes", { name: "" });

  expect(res.status).toBe(422);
});
```

These tests assume a `hello` route and a `notes` route with a `body` schema. `app.post("/api/notes", ...)` sends a request to that address, and your `route.ts` answers it. Objects are sent as JSON.

There are also `put`, `patch` and `delete`. For anything else, use `app.request(path, init)`.

## Test with a plugin or a fake service

For a focused test, pass the routes yourself with `apiRoutes`. Then the app does not scan files. Add plugins with `pluginsModule` and fake services with `providersModule`:

```ts title="test/secret.test.ts"
import { expect, test } from "bun:test";
import { Burger } from "burger-api";
import { createTestApp } from "burger-api/testing";
import type { PluginRegistrar, ProviderRegistrar } from "burger-api";
import { apiKey } from "../ecosystem/plugins/api-key/api-key";
import { GET } from "../src/api/users/route";

const burger = new Burger({
  apiRoutes: [{ path: "/api/users", handlers: { GET } }],
  pluginsModule: {
    default: (burger: PluginRegistrar) =>
      burger.usePlugin(apiKey({ keys: ["test-key"] })),
  },
  providersModule: {
    default: (burger: ProviderRegistrar) =>
      burger.provide("db", { listUsers: async () => [{ id: 99, name: "Test User" }] }),
  },
});

const app = createTestApp(burger);

test("rejects a request without a key", async () => {
  const res = await app.get("/api/users");
  expect(res.status).toBe(401);
});

test("reads users from the fake db", async () => {
  const res = await app.get("/api/users", { headers: { "X-API-Key": "test-key" } });
  expect(res.status).toBe(200);
});
```

If the route validates input, add its `schema` to the `apiRoutes` entry too.

If a test fails with an unexpected status, log `await res.text()` to see the error.

## Test over HTTP

To test with a real server, call `serve(0)`. The system picks a free port, and `serve()` returns it:

```ts title="test/server.test.ts"
import { afterAll, expect, test } from "bun:test";
import { Burger } from "burger-api";

const app = new Burger({ apiDir: "./src/api" });
const port = await app.serve(0);

afterAll(() => app.stop());

test("GET /api/hello over HTTP", async () => {
  const res = await fetch(`http://localhost:${port}/api/hello`);
  expect(res.status).toBe(200);
});
```

## Related

- [Providers](/docs/core-concepts/providers)
- [Validation](/docs/core-concepts/validation)
- [Hooks and Plugins](/docs/ecosystem/hooks-plugins)
- [Configuration](/docs/core/configuration)
