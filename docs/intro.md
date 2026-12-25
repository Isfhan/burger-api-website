---
sidebar_position: 1
sidebar_label: Introduction
slug: /
---

# Welcome to BurgerAPI

**AI-native. Bun-fast. Type-safe.** BurgerAPI is a Bun-first framework for building APIs, made for you and your coding agent. You create folders and files, and BurgerAPI turns them into routes. It works with TypeScript and JavaScript.

:::info A new BurgerAPI
`burger-api` and `@burger-api/cli` 1.0.0-beta are rebuilt from the ground up and install by default. Please try them and [open an issue](https://github.com/isfhan/burger-api/issues) if anything breaks or feels wrong. See the [release notes](/blog/burger-api-v1.0.0-beta-release) for what is new. Coming from `burger-api@0.9.7` or `@burger-api/cli@0.9.9`? The [migration guide](/docs/migration) covers every breaking change.
:::

### What you get

- **Ready for coding agents:** every project gets `AGENTS.md`, an agent skill, an [MCP server](/docs/ai-assistance/mcp), and docs that match your installed version. See [Working with Coding Agents](/docs/ai-assistance/ai-native).
- **File-based routing:** a folder with a `route.ts` file is a route.
- **Validation:** define schemas in `schema.ts` and read typed data from `ctx.validated`.
- **Hooks:** run code at each step of a request, for example to log or check auth.
- **Plugins and providers:** add features in `src/plugins.ts` and shared services in `src/providers.ts`.
- **Typed client:** call your API from your frontend with [OneType](/docs/core/onetype). Your editor knows every path and reply.
- **OpenAPI:** API docs generated from your routes, served at `/docs`.
- **WebSocket and streaming:** real-time routes under `src/websocket/`, and [`sse()`](/docs/core/streaming) for AI replies and live updates.
- **Deploy anywhere:** `burger-api build --target=bun|node|cloudflare|deno|vercel`.

### Getting started

- **[Quick Start](./quick-start.md)**
- **[CLI](./getting-started/cli.md)**
- **[Key Concepts](./key-concepts.md)**
- **[JavaScript](./javascript.md)**
- **[Routing](./routing/file-based-routing.md)**
- **[Hooks](./hooks/system.md)**
- **[Validation](./validation/zod.md)**
- **[OpenAPI](./api/openapi.md)**
- **[Deployment](./deployment/bun.md)**: Bun, [Node.js](./deployment/node.md), [Cloudflare Workers](./deployment/cloudflare.md), [Deno](./deployment/deno.md), [Vercel](./deployment/vercel.md)
- **[Ecosystem](./ecosystem/introduction.md)**
- **[Compatibility](./compatibility.md)**: what works on each runtime

## Related

- [Key Concepts](/docs/key-concepts)
- [Applications](/docs/core-concepts/applications)
- [Routing](/docs/core-concepts/routing)
