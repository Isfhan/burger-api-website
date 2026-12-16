/**
 * The /mcp endpoint: Streamable HTTP, stateless, read-only. Serves MCP
 * 2026-07-28 and 2025 clients through the official SDK.
 */
import { createMcpHandler, type McpHttpHandler } from "@modelcontextprotocol/server";
import { loadDocs } from "./docs";
import { createDocsServer } from "./server";

// Public, read-only data with no cookies or auth, so any origin may call it
// (for example browser-based MCP clients).
const CORS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "*",
  "Access-Control-Expose-Headers": "*",
  "Access-Control-Max-Age": "86400",
};

let handler: McpHttpHandler | undefined;

export async function handleMcp(request: Request): Promise<Response> {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  handler ??= createMcpHandler(() => createDocsServer(loadDocs()), { responseMode: "json" });
  const response = await handler.fetch(request);
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(CORS)) headers.set(key, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
