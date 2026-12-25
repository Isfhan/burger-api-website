---
slug: burger-api-v1.0.0-beta-release
title: BurgerAPI v1.0.0-beta Released
authors: [isfhan]
tags: [release, beta, 1.0, typescript, javascript, wintercg, cli, benchmarks]
---

**Today we release a new BurgerAPI. `burger-api` and `@burger-api/cli` 1.0.0-beta are rebuilt from the ground up: a new core, a new request lifecycle, and a new CLI. They follow `burger-api@0.9.7` and `@burger-api/cli@0.9.9`, but they are not an update to them. Alongside them, `@burger-api/node-server` 0.1.0 is our first official Node.js server.**

`bun add burger-api` and `bun add -g @burger-api/cli` install the beta by default. Coming from `0.9.x`? The [migration guide](/docs/migration) covers every breaking change, and the `0.9.x` line stays on npm. Please try the beta and [open an issue](https://github.com/isfhan/burger-api/issues) if anything breaks or feels wrong.

{/* truncate */}

## Where we started

0.9.x was a good first chapter. You dropped a `route.ts` into a folder and it became an endpoint. Requests arrived as a `BurgerRequest`. Logic shared across routes went into a middleware array: pass `globalMiddleware` to `new Burger({...})` for app-wide work, or export a `middleware` array from `route.ts` for one route. Zod schemas lived in the same file as the handlers.

It worked. But as apps grew, the middleware shape started to strain.

One type had to do three jobs: stop the request, decorate it, or transform the response later. The "transform later" part returned a function that ran in reverse order, which was easy to get backwards. There was no named slot for "after validation, before the handler", so auth checks and data loading all piled into the same list. Every route carried middleware types even when it just wanted to log a line, and config lived in the same file as the handler.

We also wanted to stop borrowing patterns from previous generations of servers. Bun gives a framework native routing, fast request objects, and real WebSockets. 0.9.x was designed before we knew how far we could lean on that.

## What we wanted

Four goals shaped the rewrite:

- **Simple DX.** A route is a folder of clearly named files. No registration, no ceremony.
- **Fast on Bun.** Use Bun's native router and per-method dispatch instead of routing through a catch-all handler.
- **Runs everywhere.** The same app should build for Bun, Node.js, Cloudflare Workers, Deno, and Vercel.
- **TypeScript and JavaScript as equals.** The same conventions in `.ts`, `.js`, and `.mjs`.

## What 1.0.0-beta brings

### Hooks replace middleware

Six named lifecycle points, each with one job: `onRequest`, `transform`, `beforeRoute`, `afterRoute`, `mapResponse`, `onError`. Hooks are not a renamed middleware stack. They are stages, and each stage returns a defined shape: a `Response` to stop, `undefined` to continue, or a mapper function to change the final response.

Global hooks live in `src/hooks.ts`. Route hooks live in a `hooks.ts` next to `route.ts`. Authentication belongs in `transform`, which runs before validation:

```ts
// src/api/products/hooks.ts
import { UnauthorizedError } from "burger-api";
import type { BurgerContext } from "burger-api";

export const transform = {
    user: async (ctx: BurgerContext) => {
        if (!ctx.headers.get("authorization")) {
            throw new UnauthorizedError("Unauthorized");
        }
        return { id: "42" };
    },
};
```

Plugins are a separate concept: they extend the app, and they may register hooks. See the [hook system](/docs/hooks/system).

### One context: BurgerContext

`BurgerRequest` is gone. Every hook and handler receives `BurgerContext` (`ctx`), with lazy `ctx.query` and `ctx.cookies`, plus `ctx.params`, `ctx.validated`, `ctx.set`, `ctx.services`, and `ctx.ip`. Handlers return a standard Web `Response`.

`defineRoute(schema, handler)` infers `ctx.validated` straight from a route's `schema.ts`, so there is no generic to write by hand. `defineHooks(schema, hooks)` does the same for a route's `hooks.ts`.

```ts
// src/api/products/route.ts
import { defineRoute } from "burger-api";
import { GET as GetSchema } from "./schema";

export const GET = defineRoute(GetSchema, (ctx) => {
    const { limit } = ctx.validated.query; // typed from schema.ts
    return Response.json({ limit });
});
```

### Validation and OpenAPI

Validation is Standard Schema, with Zod as the default and Valibot and ArkType supported. Query, params, headers, cookies, and body are all first-class slots, plus optional response validation. Failures return RFC 9457 Problem Details with a `422`.

The OpenAPI spec and the docs UI are generated from the same schemas. When a schema library can describe itself as JSON Schema (Zod and ArkType can), BurgerAPI uses that output directly. `/openapi.json` serves the spec, `/docs` serves the UI, and Swagger UI, Scalar, and Redoc are all built in.

```ts
// src/api/products/schema.ts
import { z } from "zod";

export const GET = {
    query: z.object({ limit: z.coerce.number().optional() }),
};
```

### Plugins and providers

Plugins extend the app: they register hooks, inject context values, and keep concerns like auth out of core. Providers register shared services on `ctx.services`. Both live in their own convention files.

```ts
// src/plugins.ts
import type { PluginRegistrar } from "burger-api";
import { jwtAuth } from "../ecosystem/plugins/jwt-auth/jwt-auth";

export default (burger: PluginRegistrar) => {
    burger.usePlugin(jwtAuth({ secret: process.env.JWT_SECRET }));
};
```

### WebSocket and pages

WebSocket routes are file-based under `src/websocket/`, with the same convention files as API routes. Page routes and static assets live under `src/pages/`.

```ts
// src/websocket/chat/ws.ts
import type { BurgerWS } from "burger-api";

export function message(ws: BurgerWS, message: string | Buffer) {
    ws.send(message); // echo
}
```

### JavaScript is first-class

Every convention works in `.js` and `.mjs`: routes, schemas, hooks, OpenAPI, config, and the app-level files. `burger-api create --lang js` scaffolds a `jsconfig.json` with `checkJs` and JSDoc-typed files. The scanner fails loud when a route directory mixes extensions, like `route.ts` next to `route.js`.

### Deploy anywhere

`burger-api build --target=bun|node|cloudflare|deno|vercel` generates the right entry for each platform. Bun and Node get self-contained bundles. Edge targets get a portable `export default { fetch: toFetchHandler(app) }` entry plus platform config. The core no longer imports Bun in shared types, so the same package works on every target. On plain Node.js, `@burger-api/node-server` bridges `node:http` and wires WebSocket routes automatically.

### CLI

The CLI grew up with the framework:

- `create` now takes flags: `--lang ts|js`, `--yes`, `--pages`, `--ws`, `--no-api`, `--api-dir`, `--api-prefix`, `--no-skills`.
- `generate route|ws|hook|plugin` scaffolds in the project's language.
- `inspect` prints the project's shape, with `--json` for tooling.
- `doctor` validates the project shape, fails on legacy files, and checks your Bun and Node versions, with `--json` too.
- `skills` installs AI agent skills for agentic IDEs.
- New projects use TypeScript 7 and type-check with `bun check`.

## Requirements

- **Bun 1.4.4 or later.**
- **Node.js 24.22.1+ or 26.12.1+** when you deploy to Node.

These are the October 2026 security releases of each runtime, so we made them the minimum.

## Faster than before

The performance work is architectural, not a hand-tuned hot loop:

- Routes register with Bun as per-method native handlers, so there is no per-request method lookup.
- Each route and method compiles to one flattened function. Routes without hooks call the handler directly, with no extra `async` layers.
- Dynamic params come from Bun's already-decoded `req.params`.
- `ctx.services` is built once per app as a shared, frozen object, and `ctx.ip` is resolved lazily on first read.
- Hooks, transforms, and validation run sync-first: `await` only happens when a step really returns a promise.
- Query strings parse in one pass. `ctx.set` tracks what changed, so untouched responses are returned as they are.
- The fetch path used by Node, Cloudflare, Deno, and Vercel matches hard cases with a radix matcher instead of walking every segment.

Measured numbers, the harness, and dated reports live in [burger-api-benchmarks](https://github.com/isfhan/burger-api-benchmarks), the single home for BurgerAPI performance data. The architectural summary is on the [benchmarks page](/docs/advanced/benchmarks). We keep numbers out of this post on purpose: run `bun run battle --profile ci` in that repository and see for yourself.

## Verification

Before calling this a beta rather than a draft, we ran it, not just compiled it:

- **Nearly 1,500 tests pass, 0 failures**, on Windows and Linux: routing, lifecycle, context, validation, the compiler, every adapter, providers, and WebSocket, plus the CLI's own suite.
- The CLI's end-to-end tests create real projects and build them for Bun, Node, Cloudflare Workers, and Deno.
- Typecheck is clean on TypeScript 5 and 7, and production builds are clean.
- Every npm package is published with provenance.
- `@burger-api/node-server`'s adapter is verified against a real `node:http` server and a real two-client WebSocket broadcast, running under plain Node, not simulated.
- `bun audit`: no known vulnerabilities in the dependency tree.

## Upgrading from 0.9.x

This is a breaking rewrite: middleware became hooks, `BurgerRequest` became `BurgerContext`, and configuration moved into convention files. The [migration guide](/docs/migration) walks through every change with before and after code, including routes, auth, validation, and `burger.config.ts`. The `0.9.x` line stays on npm while you work through it.

## Known limitations in this beta

We'd rather list these than have you discover them:

- **Pages (`src/pages/`) are mostly Bun-only.** `serve()` on Bun covers every page feature. On other runtimes, `toFetchHandler` serves function pages and embedded assets; HTML-import pages stay Bun-only. API routes are fully portable across all targets.
- **WebSocket pub/sub is Bun-only.** `ws.subscribe()`, `ws.publish()`, and `ctx.publish()` use Bun's server. On other runtimes, keep your own list of connections.

## What's next

The beta is how we find the things our own tests cannot: your routes, your edge cases, your runtime. Report what breaks, and it gets fixed. Your feedback shapes the beta, and we read every issue.

## Updates during the beta

We add each beta release here. The full list of changes is in the changelogs for [burger-api](https://github.com/isfhan/burger-api/blob/main/packages/burger-api/CHANGELOG.md), [the CLI](https://github.com/isfhan/burger-api/blob/main/packages/cli/CHANGELOG.md), [node-server](https://github.com/isfhan/burger-api/blob/main/packages/node-server/CHANGELOG.md) and [the MCP server](https://github.com/isfhan/burger-api/blob/main/packages/mcp/CHANGELOG.md).

To update:

```bash
bun add burger-api@latest
bun add -g @burger-api/cli@latest
burger-api doctor
```

Hooks and plugins you added with `burger-api add` are copies in your project, so updating does not change them. `burger-api doctor` tells you which ones to refresh and prints the command.

### December 26: burger-api 1.0.0-beta.13

- Fixed: `ctx.params` could be empty in a route when its code was on one line with a URL in it. Minified builds could hit this. Please update.
- Removed the `jit` option, which did nothing, and the `engine` option. If you set one of them in `new Burger({ ... })`, delete that line.

### December 26: burger-api 1.0.0-beta.12, CLI 1.0.0-beta.14, MCP server 0.1.1

- New: [OneType](/docs/core/onetype), a typed client for your frontend. Your editor knows every path, body and response of your API, and shows an error when a name is wrong. Start with `burger-api generate client`.
- New projects and `burger-api generate route` add a `response` schema to the starter route, so its reply is typed too.
- The agent skill, `AGENTS.md` and the MCP server now tell your coding agent about the typed client, streaming and test helpers.
- Fixed: some agents could not load the burger-api skill. To update it, run `burger-api skills install burger-api --force`.

### December 26: burger-api 1.0.0-beta.11

- Fixed: streams from `sse()` that sent nothing for about 12 seconds were closed. They now stay open.
- Fixed: the webhook signature hook and the idempotency plugin failed the type check in new projects. If you added one, get the fixed copy with `burger-api add <name> --force`.

### December 26: burger-api 1.0.0-beta.10, CLI 1.0.0-beta.12, node-server 0.2.0

- Faster routing, faster hooks and a faster start, on every runtime.
- Your app now stops cleanly: running requests finish first, and services can close. See [Graceful shutdown](/docs/deployment/bun#graceful-shutdown).
- Stream AI replies and live updates with `sse()`. See [Streaming](/docs/core/streaming).
- Easier tests with `createTestApp()`. See [Testing](/docs/advanced/testing).
- New hooks: [CSRF](/docs/ecosystem/csrf), [IP filter](/docs/ecosystem/ip-filter), [webhook signature](/docs/ecosystem/webhook-signature), [health check](/docs/ecosystem/health-check) and [server timing](/docs/ecosystem/server-timing).
- New [idempotency](/docs/ecosystem/idempotency) plugin: a request sent twice runs only once.
- Rate limits and sessions can be shared between servers with Redis or SQLite. Compression supports Brotli and Zstandard.
- New options for `serve()` on Bun: `idleTimeout`, `reusePort` and `http2`.
- When you update: `ctx.isStopping` is new, so a `transform` hook can no longer use that name.

### December 24: burger-api 1.0.0-beta.9

- Faster compiled apps. If you build with `--aot`, your app handles requests faster. Update and build again.
- No API changes, and nothing changes for other builds.

### December 24: CLI 1.0.0-beta.11

- Smaller executables. Add `--trim` to `burger-api build:exec` or `burger-api build --compile` to leave out the parts of Bun your app does not use. Needs Bun 1.5.
- New experimental `--aot` option. It compiles your app to machine code, for an even smaller file that uses less memory. Needs Bun 1.5.
- The standalone CLI files now include Bun 1.5.0, with its security fixes.

### December 22: CLI 1.0.0-beta.10

- New routes from `burger-api generate route` follow your app's auth. Before, they were public by default. To make a route public, turn on the `auth: false` line in its `config.ts`.
- `burger-api doctor` now catches a `middleware`, `use` or `webhook` file. Before, it passed a project that could not start. Its report is also clearer.
- `burger-api build` says what your bundle holds. An app with pages is one file, so you no longer need to deploy the whole folder.
- `burger-api list` shows a short, complete description for every hook and plugin.

### December 19: burger-api 1.0.0-beta.8

- Faster requests. Routing, JSON body validation, 404 responses and the Bun server all do less work per request. Apps without WebSocket routes no longer pay for WebSocket support on every request.
- A smaller package: shared code replaces duplicate code.
- No API changes. Update and your app is faster.

### December 17: burger-api 1.0.0-beta.7, Docs MCP server

- The docs that ship in the package (`dist/docs`) were checked against the code and updated. No code changes.
- New Docs MCP server at `https://burger-api.com/mcp`. Your coding agent can search and read these docs. See [MCP Server](/docs/ai-assistance/mcp#docs-mcp-server).

### December 17: CLI 1.0.0-beta.9, new @burger-api/mcp 0.1.0

- New MCP server, `@burger-api/mcp`. Your coding agent can list routes, run doctor checks, read the dev server logs and the OpenAPI spec, and call your routes on the local dev server. New projects get a `.mcp.json` that starts it. See [MCP Server](/docs/ai-assistance/mcp).
- `burger-api dev` no longer restarts once right after it starts on Windows.

### December 14: burger-api 1.0.0-beta.6, CLI 1.0.0-beta.8

- BurgerAPI is now AI-native. The package carries docs for its own version in `node_modules/burger-api/dist/docs/`, and the `AGENTS.md` that `create` writes tells coding agents to read them first. See [Working with Coding Agents](/docs/ai-assistance/ai-native).
- Every docs page is also available as Markdown: add `.md` to its URL.

### December 12: burger-api 1.0.0-beta.5

- `serve()` returns the port it is listening on. Use `serve(0)` to get a free port, for example in tests. See [serve()](/docs/core/burger-class#serveport-callback).
- burger-api errors and warnings are plain sentences, without dashes.

### December 12: burger-api 1.0.0-beta.4, CLI 1.0.0-beta.7

- Forms and file uploads: a new `form` schema checks form fields and files. See [Forms and File Uploads](/docs/validation/forms).
- CLI messages are plain sentences, without dashes.

### November 28: burger-api 1.0.0-beta.3, CLI 1.0.0-beta.6

- New `tls` option: your app can serve HTTPS itself on Bun. See [HTTPS](/docs/deployment/bun#https).
- `build:exec --no-minify` turns minifying off.

### November 27: CLI 1.0.0-beta.5

- On Linux, `dev` keeps noticing changes to `burger.build.ts` after an editor saves it by replacing the file.

### November 27: CLI 1.0.0-beta.4, node-server 0.1.2

- `doctor` finds auth plugins that still need the November 26 security update.
- On Node, body-size-limiter no longer answers `411` to a POST, PUT or DELETE without a body.
- `start` and `dev` notice changes in `ecosystem/` and `burger.build.ts`.

### November 26: burger-api 1.0.0-beta.2, CLI 1.0.0-beta.3

- **Security:** the auth plugins check credentials before validation, so a request without credentials gets `401` instead of `422`. Refresh your copies with `burger-api add <name> --force`.
- `HTTPError` can carry response headers, for example `WWW-Authenticate`.
- Ctrl+C on `dev` and `start` stops the server too, and exits with code `130`.

### November 23: burger-api 1.0.0-beta.1, CLI 1.0.0-beta.2, node-server 0.1.1

- **Security:** server errors no longer show their message to clients in production, and auth plugins enforce `config.auth.roles`.
- **Security (Node):** the `Host` header can no longer change which route runs.
- Bun and the other runtimes answer the same way for `405`, trailing slashes and WebSocket routes.

## Try it and tell us

```bash
bun add burger-api
bun add -g @burger-api/cli
burger-api create my-app
```

Read the docs at [burger-api.com](https://burger-api.com), file issues on [GitHub](https://github.com/isfhan/burger-api/issues), and if you hit something this beta did not catch, that is exactly what a beta is for. Thank you to everyone who tested early builds, reported bugs, and asked hard questions along the way.
