---
sidebar_label: "MCP Server"
title: "MCP Server"
description: "The BurgerAPI MCP server lets your coding agent list routes, read dev server logs, run doctor checks, read the OpenAPI spec and call your local routes. A remote docs MCP server searches these docs."
sidebar_position: 1
---

# MCP Server

`@burger-api/mcp` is an [MCP](https://modelcontextprotocol.io) server for BurgerAPI projects. It lets your coding agent see your project the way the framework sees it, and try your routes on the running dev server. So the agent can check its own work instead of guessing.

It runs on your machine, in your project folder. It only calls your local dev server, never another host.

## Setup

Projects made with `burger-api create` already have a `.mcp.json` file:

```json title=".mcp.json"
{
  "mcpServers": {
    "burger-api": {
      "type": "stdio",
      "command": "bunx",
      "args": ["@burger-api/mcp"]
    }
  }
}
```

Claude Code reads it when you open the project and asks you once to trust the server.

Then start the dev server as usual:

```bash
bun run dev
```

### Existing projects

Add the `.mcp.json` file above to the project root, or run:

```bash
claude mcp add burger-api --scope project -- bunx @burger-api/mcp
```

### Other agents

Every agent runs the same command, `bunx @burger-api/mcp`, from the project folder.

**Cursor:** `.cursor/mcp.json`

```json
{
  "mcpServers": {
    "burger-api": { "command": "bunx", "args": ["@burger-api/mcp"] }
  }
}
```

**VS Code:** `.vscode/mcp.json`

```json
{
  "servers": {
    "burger-api": { "type": "stdio", "command": "bunx", "args": ["@burger-api/mcp"] }
  }
}
```

**Codex:**

```bash
codex mcp add burger-api -- bunx @burger-api/mcp
```

## Tools

| Tool | What it does | Needs the dev server |
| --- | --- | --- |
| `project_info` | Project name, installed burger-api version, entry file, docs path, dev server status | No |
| `list_routes` | API, page and WebSocket routes, with methods and convention files | No |
| `run_doctor` | The [`burger-api doctor`](/docs/cli/doctor) checks | No |
| `get_dev_logs` | The last lines of the dev server output | Yes |
| `get_openapi` | The OpenAPI document of the running app | Yes |
| `call_route` | Sends one HTTP request to the dev server and returns status, headers and body | Yes |

Ask your agent things like:

- "List my routes and check the project with doctor."
- "Add a `POST /api/users` route, then call it to check it returns 201."
- "The server crashed. Read the dev logs and fix it."

## How it works

`burger-api dev` writes two files in a `.burger/` folder in your project:

- `.burger/dev.json`: the port and status of the dev server.
- `.burger/dev.log`: the last 500 lines of its output.

The MCP server reads these files to find the dev server and its logs. The folder ignores itself in git.

```text
your agent ──(MCP)──▶ @burger-api/mcp ──(HTTP)──▶ dev server on 127.0.0.1
                            │
                            └── reads .burger/ and your route files
```

## Safety

- `call_route` only sends requests to the dev server on `127.0.0.1`, on the port in `.burger/dev.json`.
- The server never runs shell commands and never writes your files.
- Responses are cut at 50,000 characters and requests time out after 15 seconds.

## Docs MCP server

A second, remote MCP server lets any agent search and read these docs. There is nothing to install: add the URL.

```bash
claude mcp add --transport http burger-api-docs https://burger-api.com/mcp
```

Or in a config file:

```json
{
  "mcpServers": {
    "burger-api-docs": { "type": "http", "url": "https://burger-api.com/mcp" }
  }
}
```

It has three tools: `search_docs`, `get_doc` (one page as Markdown) and `list_docs`. It is read-only and needs no login.

The docs MCP follows the latest docs. For the exact version in your project, the local server and `node_modules/burger-api/dist/docs/` match what you installed.

## Requirements

- Bun 1.4.4 or newer
- `@burger-api/cli` 1.0.0-beta.9 or newer for the dev server tools (`dev` writes the `.burger/` files)

## Related

- [Working with Coding Agents](/docs/ai-assistance/ai-native)
- [AI Agent Skills](/docs/ai-assistance/agent-skills)
- [Dev Command](/docs/cli/dev)
