// Every code sample and response on the homepage. Each one was run against
// burger-api 1.0.0-beta.13 (see CONTENT-AUDIT.md). Keep them real: if you
// change a sample, run it again and paste the actual output.

export const INSTALL_COMMAND = "bunx @burger-api/cli create my-api";

export type ExplorerFile = {
  id: string;
  /** An example prompt a developer could give their coding agent for this file. */
  prompt: string;
  /** Path relative to src/, shown in the tree and the window title. */
  path: string;
  depth: number;
  name: string;
  code: string;
  /** null for files that do not answer requests (schema.ts, index.ts). */
  request: { method: string; url: string } | null;
  response: { status: number; statusText: string; body: string } | null;
  note: string;
};

export type ExplorerFolder = { folder: string; depth: number };

const ROOT_SCHEMA = `import { z } from 'zod';

export const GET = {
    query: z.object({ name: z.string().default('world') }),
};`;

const ROOT_ROUTE = `import { defineRoute } from 'burger-api';
import { GET as GetSchema } from './schema';

export const GET = defineRoute(GetSchema, (ctx) => {
    const { name } = ctx.validated.query;
    return Response.json({ message: \`Hello, \${name}!\` });
});`;

const PRODUCTS_ROUTE = `import type { BurgerContext } from 'burger-api';

export function GET(ctx: BurgerContext) {
    return Response.json([{ id: 1, name: 'Classic Burger' }]);
}`;

export const USER_SCHEMA = `import { z } from 'zod';

export const GET = {
    params: z.object({ id: z.uuid() }),
};

export const PATCH = {
    params: z.object({ id: z.uuid() }),
    body: z.object({ name: z.string().min(2) }),
};`;

export const USER_ROUTE = `import { defineRoute } from 'burger-api';
import * as schema from './schema';

export const GET = defineRoute(schema.GET, (ctx) => {
    return Response.json({ id: ctx.validated.params.id });
});

export const PATCH = defineRoute(schema.PATCH, (ctx) => {
    const { id } = ctx.validated.params;
    const { name } = ctx.validated.body;
    return Response.json({ id, name });
});`;

const FILES_ROUTE = `import type { BurgerContext } from 'burger-api';

export function GET(ctx: BurgerContext) {
    const path = (ctx.wildcardParams ?? []).join('/');
    return Response.json({ path });
}`;

const INDEX_TS = `import { Burger } from 'burger-api';

const burger = new Burger({
    apiDir: './src/api',
    title: 'Burger Shop',
    version: '1.0.0',
});

await burger.serve(4000);`;

const UUID = "0b9c6f4e-3c1a-4d2a-9a51-6f0e2b7c8d11";

export const EXPLORER_TREE: (ExplorerFile | ExplorerFolder)[] = [
  { folder: "src", depth: 0 },
  {
    id: "index",
    prompt: "Set up a BurgerAPI app that serves the src/api folder on port 4000.",
    path: "src/index.ts",
    name: "index.ts",
    depth: 1,
    code: INDEX_TS,
    request: null,
    response: null,
    note: "One Burger app. It scans src/api when it starts. You never register a route by hand.",
  },
  { folder: "api", depth: 1 },
  {
    id: "root-route",
    prompt: "Add GET /api that says hello to the name in the query.",
    path: "src/api/route.ts",
    name: "route.ts",
    depth: 2,
    code: ROOT_ROUTE,
    request: { method: "GET", url: "/api?name=Burger" },
    response: { status: 200, statusText: "OK", body: `{"message":"Hello, Burger!"}` },
    note: "route.ts in src/api answers /api. Each exported method is one handler.",
  },
  {
    id: "root-schema",
    prompt: "Validate the name query. Use \"world\" when it is missing.",
    path: "src/api/schema.ts",
    name: "schema.ts",
    depth: 2,
    code: ROOT_SCHEMA,
    request: { method: "GET", url: "/api" },
    response: { status: 200, statusText: "OK", body: `{"message":"Hello, world!"}` },
    note: "schema.ts sits next to the route. The query is parsed, defaults are applied, and the handler gets typed values.",
  },
  { folder: "products", depth: 2 },
  {
    id: "products",
    prompt: "Add GET /api/products that returns the product list.",
    path: "src/api/products/route.ts",
    name: "route.ts",
    depth: 3,
    code: PRODUCTS_ROUTE,
    request: { method: "GET", url: "/api/products" },
    response: { status: 200, statusText: "OK", body: `[{"id":1,"name":"Classic Burger"}]` },
    note: "A folder is a path segment. products/route.ts answers /api/products.",
  },
  { folder: "users/[id]", depth: 2 },
  {
    id: "user-route",
    prompt: "Add PATCH /api/users/:id that updates a user's name.",
    path: "src/api/users/[id]/route.ts",
    name: "route.ts",
    depth: 3,
    code: USER_ROUTE,
    request: { method: "PATCH", url: `/api/users/${UUID.slice(0, 8)}…` },
    response: { status: 200, statusText: "OK", body: `{"id":"${UUID}","name":"Ada"}` },
    note: "[id] is a dynamic segment. Params and body are validated before your handler runs.",
  },
  {
    id: "user-schema",
    prompt: "The id must be a UUID. The name needs at least 2 characters.",
    path: "src/api/users/[id]/schema.ts",
    name: "schema.ts",
    depth: 3,
    code: USER_SCHEMA,
    request: { method: "PATCH", url: "/api/users/42" },
    response: {
      status: 422,
      statusText: "Unprocessable Entity",
      body: `{"type":"about:blank","title":"Validation Error","status":422,"detail":"params: 2 validation errors","errors":{"params":[{"path":["id"],"message":"Invalid UUID","code":"invalid_format"}],"body":[{"path":["name"],"message":"Too small: expected string to have >=2 characters","code":"too_small"}]}}`,
    },
    note: "Bad input never reaches your handler. You get a 422 with every problem, grouped by part of the request.",
  },
  { folder: "files/[...]", depth: 2 },
  {
    id: "files",
    prompt: "Serve any file path under /api/files.",
    path: "src/api/files/[...]/route.ts",
    name: "route.ts",
    depth: 3,
    code: FILES_ROUTE,
    request: { method: "GET", url: "/api/files/menu/2026/summer.pdf" },
    response: { status: 200, statusText: "OK", body: `{"path":"menu/2026/summer.pdf"}` },
    note: "[...] matches the rest of the path. The segments arrive in ctx.wildcardParams.",
  },
];

/**
 * Pretty-print a JSON body two levels deep, and keep deeper values on one
 * line. Long error bodies then fit the panel without scrolling.
 */
export function prettyJson(body: string): string {
  let value: unknown;
  try {
    value = JSON.parse(body);
  } catch {
    return body;
  }
  const fmt = (v: unknown, depth: number, pad: string): string => {
    if (depth >= 2 || v === null || typeof v !== "object") return JSON.stringify(v);
    const inner = pad + "  ";
    if (Array.isArray(v)) {
      if (v.length === 0) return "[]";
      return "[\n" + v.map((x) => inner + fmt(x, depth + 1, inner)).join(",\n") + "\n" + pad + "]";
    }
    const entries = Object.entries(v as Record<string, unknown>);
    return "{\n" + entries.map(([k, x]) => `${inner}${JSON.stringify(k)}: ${fmt(x, depth + 1, inner)}`).join(",\n") + "\n" + pad + "}";
  };
  return fmt(value, 0, "");
}

// ---------------------------------------------------------------------------
// Lifecycle (src/lifecycle/executor.ts)
// ---------------------------------------------------------------------------

export type Stage = {
  id: string;
  label: string;
  kind: "hook" | "framework" | "handler";
  detail: string;
};

export const LIFECYCLE: Stage[] = [
  { id: "onRequest", label: "onRequest", kind: "hook", detail: "Runs before routing. Good for request IDs, logging and rate limits." },
  { id: "transform", label: "transform", kind: "hook", detail: "Change the request before validation. Auth goes here: read a token and set ctx.user." },
  { id: "validate", label: "validate", kind: "framework", detail: "BurgerAPI checks params, query, body, form, headers and cookies against schema.ts." },
  { id: "beforeRoute", label: "beforeRoute", kind: "hook", detail: "Last check before the handler. Return a Response to stop the request." },
  { id: "handler", label: "handler", kind: "handler", detail: "Your route.ts function. It gets a typed ctx and returns a standard Response." },
  { id: "afterRoute", label: "afterRoute", kind: "hook", detail: "Read or replace the response. Good for timing headers and caching." },
  { id: "mapResponse", label: "mapResponse", kind: "hook", detail: "The final shape of every response, for example a shared JSON envelope." },
];

export const ON_ERROR_DETAIL =
  "Any throw jumps to onError. A validation failure becomes a 422 with application/problem+json.";

// ---------------------------------------------------------------------------
// OneType, the typed client
// ---------------------------------------------------------------------------

export const ONETYPE_SCHEMA = `import { z } from 'zod';

const User = z.object({ id: z.string(), name: z.string() });

export const POST = {
    body: z.object({ name: z.string() }),
    response: {
        201: User,
        409: z.object({ taken: z.string() }),
    },
};`;

export const ONETYPE_CLIENT = `import { onetype } from 'burger-api/client';
import type { Api } from '../../api/src/client.gen';

export const api = onetype<Api>('http://localhost:4000');`;

/** The same call with the right name, and with a typing mistake. */
export const oneTypeCall = (field: "name" | "nam") => `import { api } from './api';

const result = await api.post('/api/users', {
    body: { ${field}: 'Ada' },
});

if (result.status === 409) {
    console.log(result.error.taken);
}`;

/** Output of the call, and what TypeScript says about the mistake. */
export const ONETYPE_OUTPUT = "Ada";
export const ONETYPE_ERROR = "'nam' does not exist in type '{ name: string; }'. Did you mean to write 'name'?";

// ---------------------------------------------------------------------------
// Coding agents
// ---------------------------------------------------------------------------

export const AGENT_TREE: { name: string; depth: number; agent?: string }[] = [
  { name: "my-api/", depth: 0 },
  { name: ".agents/skills/burger-api/", depth: 1, agent: "Agent skill: how to build with BurgerAPI" },
  { name: ".claude/skills/", depth: 1, agent: "The same skill, where Claude Code looks" },
  { name: ".mcp.json", depth: 1, agent: "Starts the local MCP server" },
  { name: "AGENTS.md", depth: 1, agent: "Project rules your agent reads first" },
  { name: "burger.build.ts", depth: 1 },
  { name: "node_modules/burger-api/dist/docs/", depth: 1, agent: "Docs for the exact version you installed" },
  { name: "src/", depth: 1 },
];

export const MCP_TOOLS = [
  { name: "project_info", detail: "Versions, folders and the dev server URL" },
  { name: "list_routes", detail: "Every route, method and schema" },
  { name: "run_doctor", detail: "The burger-api doctor checks" },
  { name: "get_dev_logs", detail: "Recent output of burger-api dev" },
  { name: "get_openapi", detail: "The generated OpenAPI spec" },
  { name: "call_route", detail: "Send a request to your local server" },
];

export const DOCS_MCP_COMMAND = "claude mcp add --transport http burger-api-docs https://burger-api.com/mcp";

// ---------------------------------------------------------------------------
// CLI (real output, colors removed)
// ---------------------------------------------------------------------------

export type TerminalLine = { text: string; tone?: "cmd" | "ok" | "muted" | "info" | "accent" };

export const CLI_SESSIONS: { id: string; label: string; lines: TerminalLine[] }[] = [
  {
    id: "create",
    label: "create",
    lines: [
      { text: "bunx @burger-api/cli create my-api --yes", tone: "cmd" },
      { text: "┌  Create a new BurgerAPI project", tone: "muted" },
      { text: "[i] Creating project with the following configuration:", tone: "info" },
      { text: "    Name: my-api" },
      { text: "    API Routes: api" },
      { text: "    AI Agent Skills: burger-api" },
      { text: "[OK] Project files created", tone: "ok" },
      { text: "[OK] AI agent skills installed", tone: "ok" },
      { text: "[OK] Dependencies installed!", tone: "ok" },
      { text: "└  Project created successfully!", tone: "muted" },
    ],
  },
  {
    id: "dev",
    label: "dev",
    lines: [
      { text: "bun run dev", tone: "cmd" },
      { text: "[i] Starting development server on http://localhost:4000", tone: "info" },
      { text: "[i] Entry: src/index.ts", tone: "info" },
      { text: "[i] Press Ctrl+C to stop", tone: "info" },
      { text: "File changes will automatically restart the server", tone: "muted" },
      { text: "" },
      { text: "Server running on http://localhost:4000", tone: "accent" },
    ],
  },
  {
    id: "doctor",
    label: "doctor",
    lines: [
      { text: "burger-api doctor", tone: "cmd" },
      { text: "BurgerAPI Doctor", tone: "accent" },
      { text: "[OK] Bun version: 1.5.0", tone: "ok" },
      { text: "[OK] burger-api installed: Found 1.0.0-beta.13", tone: "ok" },
      { text: "[OK] Route files: 1 route(s) discovered in src/api/", tone: "ok" },
      { text: "[OK] src/index.ts ↔ burger.build: Dirs and prefixes agree", tone: "ok" },
      { text: "[OK] src/hooks.ts", tone: "ok" },
      { text: "[OK] src/plugins.ts", tone: "ok" },
      { text: "[OK] All checks passed! Project is ready.", tone: "ok" },
    ],
  },
  {
    id: "add",
    label: "add",
    lines: [
      { text: "burger-api add cors logger", tone: "cmd" },
      { text: "┌  Add ecosystem packages to your project", tone: "muted" },
      { text: "[OK] Added cors (3 files)", tone: "ok" },
      { text: "[OK] Added logger (3 files)", tone: "ok" },
      { text: "" },
      { text: "// src/hooks.ts", tone: "muted" },
      { text: "import { cors } from '../ecosystem/hooks/cors/cors';" },
      { text: "import { logger } from '../ecosystem/hooks/logger/logger';" },
      { text: "export const onRequest = [cors(), logger()];" },
    ],
  },
  {
    id: "generate",
    label: "generate",
    lines: [
      { text: "burger-api generate route orders", tone: "cmd" },
      { text: '[OK] Route "orders" created at src/api/orders/', tone: "ok" },
      { text: "" },
      { text: "Files created", tone: "accent" },
      { text: " [•] route.ts" },
      { text: " [•] schema.ts" },
      { text: " [•] openapi.ts" },
      { text: " [•] hooks.ts" },
      { text: " [•] config.ts" },
    ],
  },
  {
    id: "client",
    label: "client",
    lines: [
      { text: "burger-api generate client", tone: "cmd" },
      { text: "[OK] src/client.gen.ts written (3 routes)", tone: "ok" },
      { text: "" },
      { text: "How to use", tone: "accent" },
      { text: "import { onetype } from 'burger-api/client';" },
      { text: "import type { Api } from './src/client.gen';" },
      { text: "const api = onetype<Api>('http://localhost:4000');" },
    ],
  },
];
