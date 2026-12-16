/** The docs MCP server: search, list and read the BurgerAPI docs. */
import { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod";
import { normalizePath, searchDocs, type DocsIndex } from "./docs";

const INSTRUCTIONS = `Search and read the BurgerAPI docs (https://burger-api.com/docs).
Use search_docs to find pages, then get_doc to read one in full. list_docs gives every page.
For a project on an installed version, node_modules/burger-api/dist/docs/README.md matches that version exactly.`;

type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean };

const text = (value: string): ToolResult => ({ content: [{ type: "text", text: value }] });
const fail = (value: string): ToolResult => ({ content: [{ type: "text", text: value }], isError: true });

export function createDocsServer(docs: DocsIndex): McpServer {
  const { pages, byPath } = docs;
  const server = new McpServer(
    { name: "burger-api-docs", title: "BurgerAPI Docs", version: "1.0.0" },
    { capabilities: { tools: {} }, instructions: INSTRUCTIONS }
  );

  server.registerTool(
    "search_docs",
    {
      title: "Search the docs",
      description:
        "Search the BurgerAPI docs (routing, validation, hooks, plugins, OpenAPI, WebSocket, CLI, deployment). Returns the best pages with their URL, the matching section and a short snippet. Read a result in full with get_doc.",
      inputSchema: z.object({
        query: z.string().min(1).max(200).describe("Words to search for, for example \"route schema validation\"."),
        limit: z.number().int().min(1).max(10).default(5).describe("How many pages to return."),
      }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    ({ query, limit }) => {
      const hits = searchDocs(docs, query, limit);
      if (hits.length === 0) {
        return text(`No docs matched "${query}". Try other words, or list_docs to see every page.`);
      }
      return text(
        hits
          .map((hit, i) => {
            const lines = [`${i + 1}. ${hit.page.title} (${hit.page.url})`];
            if (hit.section) lines.push(`   Section: ${hit.section}`);
            lines.push(`   ${hit.snippet}`);
            return lines.join("\n");
          })
          .join("\n\n")
      );
    }
  );

  server.registerTool(
    "get_doc",
    {
      title: "Read a docs page",
      description:
        "One BurgerAPI docs page in full, as Markdown. Accepts a docs URL or path, for example https://burger-api.com/docs/quick-start or /docs/quick-start.",
      inputSchema: z.object({
        path: z.string().min(1).max(300).describe("Docs URL or path, from search_docs or list_docs."),
      }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    ({ path }) => {
      const page = byPath.get(normalizePath(path));
      if (!page) return fail(`No docs page at "${path}". Use search_docs or list_docs to find the right URL.`);
      return text(`${page.url}\n\n${page.markdown}`);
    }
  );

  server.registerTool(
    "list_docs",
    {
      title: "List all docs pages",
      description: "Every BurgerAPI docs page with its title and URL, in sidebar order.",
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    () => text(pages.map((page) => `- ${page.title}: ${page.url}`).join("\n"))
  );

  return server;
}
