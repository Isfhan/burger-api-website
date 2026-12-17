<p align="center">
  <a href="https://burger-api.com">
    <img src="static/img/og-image.png" alt="BurgerAPI: AI writes the code. You can read it." width="100%" />
  </a>
</p>

<h1 align="center">burger-api.com</h1>

<p align="center">
  The website, docs and docs MCP server for <a href="https://github.com/Isfhan/burger-api">BurgerAPI</a>,<br />
  the AI-native, file-based API framework for Bun.
</p>

<p align="center">
  <a href="https://burger-api.com"><b>Website</b></a> ·
  <a href="https://burger-api.com/docs"><b>Docs</b></a> ·
  <a href="https://burger-api.com/blog"><b>Blog</b></a> ·
  <a href="https://burger-api.com/docs/ai-assistance/mcp"><b>MCP</b></a> ·
  <a href="https://github.com/Isfhan/burger-api"><b>Framework repo</b></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/burger-api"><img alt="npm" src="https://img.shields.io/npm/v/burger-api?label=burger-api&color=ff9f1c" /></a>
  <a href="https://github.com/Isfhan/burger-api"><img alt="GitHub stars" src="https://img.shields.io/github/stars/Isfhan/burger-api?style=flat&color=ff9f1c" /></a>
  <a href="https://burger-api.com"><img alt="Website" src="https://img.shields.io/website?url=https%3A%2F%2Fburger-api.com&label=burger-api.com" /></a>
  <img alt="Docusaurus" src="https://img.shields.io/badge/built%20with-Docusaurus%203-3ecc5f" />
</p>

---

## What is BurgerAPI?

BurgerAPI is an API framework for [Bun](https://bun.sh). **AI writes the code. You can read it.**

Every route is a folder. Each file in the folder has one job:

```text
src/api/users/[id]/
├── route.ts     # your handlers: GET, PATCH, ...
├── schema.ts    # validation and types
├── openapi.ts   # docs for each method
├── hooks.ts     # lifecycle hooks for this route
└── config.ts    # route options
```

So your coding agent always knows where code goes, and you can review what it wrote in minutes. Validation, typed handlers, OpenAPI docs and clear 422 errors are built in. The same app deploys to Bun, Node.js, Cloudflare Workers, Deno and Vercel.

<p align="center">
  <img src="static/img/burger-logo.svg" alt="The BurgerAPI logo" width="160" />
  <br />
  <sub>The buns are Bun, cut in half. BurgerAPI is the filling.</sub>
</p>

## The ecosystem

BurgerAPI lives in three repositories and ships four npm packages plus a hosted MCP server.

| Piece | What it does | Where |
|---|---|---|
| **`burger-api`** | The framework: file routing, validation, hooks, plugins, OpenAPI, WebSockets. Ships version-matched docs for agents inside the package. | [npm](https://www.npmjs.com/package/burger-api) · [repo](https://github.com/Isfhan/burger-api) |
| **`@burger-api/cli`** | Creates projects ready for coding agents (`AGENTS.md`, agent skills, `.mcp.json`), runs the dev server and builds for every runtime. | [npm](https://www.npmjs.com/package/@burger-api/cli) · [docs](https://burger-api.com/docs/getting-started/cli) |
| **`@burger-api/mcp`** | Local MCP server. Your agent can list routes, read the OpenAPI spec, run doctor checks, read dev server logs and call your local routes. | [npm](https://www.npmjs.com/package/@burger-api/mcp) · [docs](https://burger-api.com/docs/ai-assistance/mcp) |
| **`@burger-api/node-server`** | Runs a BurgerAPI app on Node.js with one `serve(app)` call. | [npm](https://www.npmjs.com/package/@burger-api/node-server) · [docs](https://burger-api.com/docs/deployment/node) |
| **Docs MCP server** | Hosted at `https://burger-api.com/mcp`. Read-only, no login. Tools: `search_docs`, `get_doc`, `list_docs`. | [docs](https://burger-api.com/docs/ai-assistance/mcp) |
| **`burger-api-website`** | This repo: the website, docs, blog, `llms.txt` files and the docs MCP server. | you are here |
| **`burger-api-benchmarks`** | Reproducible benchmarks. | [repo](https://github.com/Isfhan/burger-api-benchmarks) |

```mermaid
flowchart LR
  dev(["You"]) -->|prompt| agent(["Coding agent"])
  agent -->|"writes small files"| app["Your BurgerAPI app"]
  skills["AGENTS.md and agent skills"] -.->|guide| agent
  agent -->|"local tools"| mcp["@burger-api/mcp"]
  mcp -->|"calls routes, reads logs"| app
  agent -->|"search docs"| docsmcp["burger-api.com/mcp"]
  site["burger-api.com (this repo)"] --> docsmcp
  site --> llms["llms.txt files"]
  cli["@burger-api/cli"] -->|"create, dev, build"| app
  app --> fw["burger-api"]
```

### Try it

```sh
bunx @burger-api/cli create my-api
```

Then follow the [Quick Start](https://burger-api.com/docs/quick-start).

Connect the docs to your coding agent:

```sh
claude mcp add --transport http burger-api-docs https://burger-api.com/mcp
```

## What this repo contains

| Path | What it is |
|---|---|
| `docs/` | The documentation, in Markdown. One canonical page per topic. |
| `blog/` | Release posts. |
| `src/pages/index.tsx` | The homepage. |
| `src/components/home/` | Homepage sections: hero burger diagram, route explorer, lifecycle, agents and more. |
| `src/theme/` | Swizzled Docusaurus parts: doc page actions (Copy page, View as Markdown, Open in Claude or ChatGPT), footer, 404. |
| `src/css/custom.css` | Design tokens and docs theme. |
| `api/` | The docs MCP server, a Vercel Function served at `/mcp`. |
| `scripts/generate-llms.ts` | Builds `static/llms.txt`, `llms-full.txt` and `llms-small.txt` from `docs/`. |
| `test/` | Tests for the docs MCP server, using the official MCP client. |
| `DESIGN.md` | The design system: fonts, colors, motion and components. |
| `CONTENT-AUDIT.md` | Every claim on the homepage, checked against the framework. |
| `AGENTS.md` | Writing rules for people and coding agents who edit this repo. |

### How it is built

- [Docusaurus 3](https://docusaurus.io) with React 19, TypeScript and Tailwind (scoped to the homepage).
- `framer-motion` for homepage motion. Docs pages stay calm and fast.
- Local search, Mermaid diagrams and self-hosted fonts. No tracking scripts.
- Deployed on Vercel. Every pull request gets a preview link.

## Run it locally

You need [Bun](https://bun.sh) 1.4.4 or newer.

```sh
bun install
bun run start      # dev server at http://localhost:3000
```

| Command | What it does |
|---|---|
| `bun run start` | Dev server with live reload. |
| `bun run build` | Generates the llms files, then builds the site into `build/`. Broken links fail the build. |
| `bun run serve` | Serves the last build locally. |
| `bun run typecheck` | Runs TypeScript. |
| `bun run test` | Tests the docs MCP server. |
| `bun run generate:llms` | Regenerates only the llms files. |

The `static/llms*.txt` files are generated from `docs/`. Never edit them by hand, but do commit them: the docs MCP server reads `static/llms-full.txt`.

## Contributing

Docs fixes and improvements are welcome.

1. Read [AGENTS.md](./AGENTS.md). It has the writing rules: simple English, short sentences, one idea per example, no em dashes.
2. Make your change in `docs/` (or `src/` for the site).
3. Run `bun run build`, `bun run typecheck` and `bun run test`.
4. Open a pull request. Vercel posts a preview link.

Found a bug in the framework itself? Open an issue in [Isfhan/burger-api](https://github.com/Isfhan/burger-api/issues). Questions and ideas go to [Discussions](https://github.com/Isfhan/burger-api/discussions).

## License

BurgerAPI is [MIT licensed](https://github.com/Isfhan/burger-api/blob/main/LICENSE).
