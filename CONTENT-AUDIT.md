# Content audit: homepage and shared copy

Every technical claim on the redesigned homepage, where it was checked, and
how. Checked against `burger-api` main (burger-api 1.0.0-beta.7, CLI
1.0.0-beta.9, MCP 0.1.0) on December 17, 2026.

"Ran it" means the claim was tested in a scratch project with the published
npm packages (`burger-api@1.0.0-beta.7`, `@burger-api/cli@latest`).

December 20, 2026: the homepage samples (file explorer, OpenAPI, WebSocket)
were run again against `burger-api@1.0.0-beta.8` from npm. They typecheck with
`tsc --strict`, and every response matches the page exactly.

December 28, 2026: the same samples were run again against
`burger-api@1.0.0-beta.13` and `@burger-api/cli@1.0.0-beta.14` from npm, on
Bun 1.5.0, with the new OneType and streaming samples.

## Framework

| Claim | Source of verification | Status |
|---|---|---|
| Folders under `apiDir` become URL paths; `route.ts` exports one function per HTTP method | `packages/burger-api/src/compiler/conventions.ts`; ran it: `src/api/products/route.ts` answered `GET /api/products` | Verified |
| A route folder can hold `route.ts`, `schema.ts`, `openapi.ts`, `hooks.ts` and `config.ts` (docs). The hero burger labels the bun halves as Bun and the filling as features: validation, OpenAPI docs, lifecycle hooks, file routing | `AGENTS.md` route convention table; ran `burger-api generate route users/[id]`, which wrote exactly these five files | Verified |
| `[id]` folders are dynamic segments, read from `ctx.validated.params` when a schema exists | Ran it: `GET /api/users/<uuid>` returned the id | Verified |
| `[...]` wildcard folders and `(group)` folders | `docs/routing/*` pages; `examples/wildcard-routes`, `examples/routing` | Verified |
| `schema.ts` exports one schema per method; slots `params`, `query`, `body`, `form`, `headers`, `response` | `src/types/inference.ts`; burger-api CHANGELOG beta.4 (`form`) | Verified |
| `defineRoute(schema, (ctx) => ...)` types `ctx.validated.*` from the schema | `src/router/define.ts`; homepage example typechecked with `tsc --strict` against beta.8 | Verified |
| Zod 4 and any Standard Schema library | `AGENTS.md` (Zod ^4 / Standard Schema); `src/validation/validator.ts` | Verified |
| Invalid input returns `422` with `application/problem+json` (RFC 9457), errors grouped by slot | Ran it: `PATCH /api/users/42 {"name":"A"}` returned the exact body shown on the homepage | Verified |
| Lifecycle order: `onRequest`, then `transform` → validation → `beforeRoute` → handler → response validation → `afterRoute` → `mapResponse`; a throw goes to `onError` | `src/lifecycle/executor.ts` (lines 81-82 comment and the code that follows); `onRequest` runs before routing (`docs/hooks/system.md`) | Verified |
| Six lifecycle hooks | Same as above: `onRequest`, `transform`, `beforeRoute`, `afterRoute`, `mapResponse`, `onError` | Verified |
| OpenAPI 3.1 spec at `/openapi.json`, docs UI at `/docs` by default | `src/index.ts` lines 818-819; ran it: `/openapi.json` returned `"openapi":"3.1.0"`, `/docs` returned 200 | Verified |
| Swagger UI is the default docs UI; Scalar and Redoc are built in | `src/core/docs-providers.ts` (`swaggerDocs` "default docs UI", `scalarDocs`, `redocDocs` exported) | Verified |
| WebSocket handlers live in `src/websocket/<name>/ws.ts` with `open`/`message`/`close` | `examples/websocket-chat/src/websocket/chat/ws.ts`; `wsDir` option in `src/types/index.ts` | Verified |
| Pub/sub (`ws.subscribe`, `ctx.publish`) is Bun only | `packages/node-server/README.md` line 69 | Verified |
| Plugins in `src/plugins.ts`, providers (services) in `src/providers.ts` | `src/index.ts` lines 687-700 | Verified |
| Page routing from `pageDir` | `pageDir` option in `src/types/index.ts`; `examples/page-routing` | Verified |
| Runtime targets: Bun, Node.js, Cloudflare Workers, Deno, Vercel | `src/runtime/capabilities.ts` (`RuntimeTarget`); `examples/deploy-cloudflare`, `deploy-deno`, `deploy-vercel`; `packages/node-server` | Verified |
| Requires Bun 1.4.4+; Node 24.22.1+ via `@burger-api/node-server` | `packages/burger-api/package.json` engines; node-server README | Verified |
| `serve()` returns the port; `serve(0)` picks a free one | burger-api CHANGELOG beta.5 | Verified |
| Routes, hooks and validation are prepared once at startup, and a request runs only the steps its route has | `src/router/compiler.ts`, `src/lifecycle/executor.ts` | Verified |
| OneType types the call from `schema.ts`; a wrong name is an editor error | Ran `burger-api generate client` and the homepage call: it printed `Ada`. With `nam`, `tsc --strict` gave error TS2561 with the text on the page (the start of the message, "Object literal may only specify known properties, but", is left out) | Verified |
| `sse()` sends each `yield` right away and stops when the visitor leaves | Ran the homepage sample: words arrived at 5, 205, 406 and 607 ms; stopping is covered by the framework's tests and `docs/core/streaming.md` | Verified |
| 13 official hooks and 7 official plugins | Folders in `ecosystem/hooks` and `ecosystem/plugins` | Verified |
| MIT license | `LICENSE` in the repo | Verified |
| Public beta | burger-api 1.0.0-beta.8 on npm; beta blog post | Verified |

## CLI

| Claim | Source of verification | Status |
|---|---|---|
| Install and create: `bunx @burger-api/cli create my-api` | `packages/cli/README.md` line 20; ran it | Verified |
| Commands: `create`, `dev`, `start`, `build`, `build:exec`, `doctor`, `inspect`, `add`, `list`, `generate route/ws/hook/plugin/client`, `skills install/list/available` | `new Command(...)` calls in `packages/cli/src` | Verified |
| `dev` restarts on change ("hot reload") | `dev` command description in `packages/cli/src/commands/dev.ts` | Verified |
| Terminal output shown in the CLI section (create, doctor, client) | Ran both; output copied, colors removed | Verified |
| `burger-api add cors logger` adds hooks as local copies | `create` "Next Steps" output; beta blog post | Verified |

## Coding agents

| Claim | Source of verification | Status |
|---|---|---|
| `create` writes `AGENTS.md`, `.mcp.json`, and the agent skill in `.agents/skills/burger-api/` (and `.claude/skills/`) | Ran it: those files exist in the new project | Verified |
| Version-matched docs in `node_modules/burger-api/dist/docs/` | Checked the published beta.7 tarball | Verified |
| Local MCP server `@burger-api/mcp` with 6 tools: `project_info`, `list_routes`, `run_doctor`, `get_dev_logs`, `get_openapi`, `call_route` | `packages/mcp/src/server.ts`; ran it with the official MCP client | Verified |
| Docs MCP at `https://burger-api.com/mcp` with `search_docs`, `get_doc`, `list_docs` | `api/_lib/server.ts` in this repo; ran it on production | Verified |
| Every docs page is available as Markdown by adding `.md` | `scripts/generate-llms.ts` (writes `static/docs/**.md`); live check of `/docs/ai-assistance/mcp.md` | Verified |

## Removed or reworded

| Old claim | Why | Action |
|---|---|---|
| Hero headline "Your folders are your API." | Replaced by the maintainer's positioning: AI writes the code, people review it | New headline "AI writes code you understand." (see Needs a human) |
| Numbered section labels ("01 / Runs on") | Read as generated filler | Removed |
| Hero badge row (7 badges) | Not wrong, but repeated facts and crowded the hero | Moved version and license into the hero eyebrow and footer |
| "Performance" section | No numbers shown, so it had no evidence on the page | Replaced with one verified line (work done once at startup) that links to `burger-api-benchmarks` |
| Social share image `og-image.svg` | Most social sites do not render SVG previews | Replaced with `og-image.png` (1200 x 630) |

## Needs a human

| Item | Note |
|---|---|
| Explorer prompts | The chat bubbles in "Folders become endpoints" are example prompts, labelled "Example prompt" for screen readers. The code and responses under them are real; the prompts are illustrative, not a recorded agent session. |
| Hero positioning | "AI writes code you understand." is product positioning chosen by the maintainer, not a testable fact. |
| 422 `detail` text | The live response says `"params: 2 validation errors"` when one error is in `params` and one in `body`. The homepage shows the real response. This looks like a framework bug in the `detail` summary; it is not changed here. |
