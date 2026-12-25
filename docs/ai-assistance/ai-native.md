---
sidebar_label: "Working with Coding Agents"
title: "Working with Coding Agents"
description: "How BurgerAPI helps coding agents write correct code: AGENTS.md, an agent skill, an MCP server, docs that match your installed version, Markdown docs pages, and machine-readable CLI output."
sidebar_position: 0
---

# Working with Coding Agents

BurgerAPI is AI-native: it is built so that you and your coding agent can work on the same project. An agent writes better code when it knows the rules of the project and reads docs for the version you have installed. BurgerAPI gives it both.

## What every project gets

### AGENTS.md

`burger-api create` writes an `AGENTS.md` file in the project root. It lists the commands, the project layout, the files of a route, the built-in helpers (typed client, streaming, tests), and the rules to follow. Most coding agents read `AGENTS.md` before they start.

### An agent skill

`create` also installs the burger-api [agent skill](/docs/ai-assistance/agent-skills). The skill teaches your agent how routes, validation, hooks, plugins and the CLI work.

### Docs for your installed version

The `burger-api` package carries its own docs:

```text
node_modules/burger-api/dist/docs/README.md
node_modules/burger-api/dist/docs/references/
```

They always match the version in your `package.json`, so your agent does not copy examples from an older version. `AGENTS.md` tells the agent to read them first.

### An MCP server

`create` also writes `.mcp.json`, which starts the [BurgerAPI MCP server](/docs/ai-assistance/mcp). With it, your agent can list routes, run doctor checks, read the dev server logs and call your routes on the local dev server, so it can check its own work.

Any agent can also search these docs through the [docs MCP server](/docs/ai-assistance/mcp#docs-mcp-server) at `https://burger-api.com/mcp`.

## Docs pages as Markdown

Every page on this site is also available as Markdown. Add `.md` to the URL:

```text
https://burger-api.com/docs/quick-start      # web page
https://burger-api.com/docs/quick-start.md   # Markdown
```

At the top of each page you can:

- **Copy page:** copy the page as Markdown and paste it into a chat.
- **View as Markdown:** open the Markdown version.
- **Open in Claude** or **Open in ChatGPT:** start a chat that reads the page.

For a whole-site view, use [llms.txt](https://burger-api.com/llms.txt) (a list of pages) or [llms-full.txt](https://burger-api.com/llms-full.txt) (all docs in one file).

## Feedback an agent can act on

- **One file, one job.** `route.ts`, `schema.ts`, `hooks.ts`, `openapi.ts` and `config.ts` keep each concern in a predictable place. See [File-Based Routing](/docs/core-concepts/routing).
- **Types from your schemas.** `defineRoute` types `ctx.validated` from `schema.ts`, so `bun run typecheck` catches mistakes early.
- **Types in the frontend too.** With [OneType](/docs/core/onetype), a changed route shows up as a type error in the frontend, so the agent sees what else to fix.
- **Clear startup errors.** A wrong setup fails when the app starts, with a message that says how to fix it.
- **Machine-readable checks.** [`burger-api doctor --json`](/docs/cli/doctor) and [`burger-api inspect --json`](/docs/cli/inspect) print results an agent can parse.

## A good loop for agents

After each change, have your agent run:

```bash
bun run typecheck
burger-api doctor
```

With the MCP server connected and `bun run dev` running, the agent can also call the route it changed with `call_route` and read `get_dev_logs` for errors.

## Related

- [MCP Server](/docs/ai-assistance/mcp)
- [AI Agent Skills](/docs/ai-assistance/agent-skills)
- [CLI: create](/docs/cli/create)
