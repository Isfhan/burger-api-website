/**
 * The docs MCP endpoint (/mcp), end to end: the official MCP client over
 * Streamable HTTP, in both protocol eras (2026-07-28 and 2025).
 */
import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { handleMcp } from "../api/_lib/handler";

let server: ReturnType<typeof Bun.serve>;
let url: URL;

beforeAll(() => {
  server = Bun.serve({ port: 0, fetch: (request) => handleMcp(request) });
  url = new URL(`http://127.0.0.1:${server.port}/mcp`);
});

afterAll(() => server.stop(true));

async function connect(mode: "legacy" | { pin: string }): Promise<Client> {
  const client = new Client({ name: "test", version: "1.0.0" }, { versionNegotiation: { mode } });
  await client.connect(new StreamableHTTPClientTransport(url));
  return client;
}

async function call(client: Client, name: string, args: Record<string, unknown> = {}) {
  const result = await client.callTool({ name, arguments: args });
  const text = (result.content as { type: string; text: string }[]).map((c) => c.text).join("\n");
  return { text, isError: result.isError === true };
}

const TOOLS = ["get_doc", "list_docs", "search_docs"];

describe("docs MCP", () => {
  it("serves the 2026-07-28 protocol", async () => {
    const client = await connect({ pin: "2026-07-28" });
    expect(client.getNegotiatedProtocolVersion()).toBe("2026-07-28");
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name).sort()).toEqual(TOOLS);
    await client.close();
  });

  it("serves 2025 clients too", async () => {
    const client = await connect("legacy");
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name).sort()).toEqual(TOOLS);
    await client.close();
  });

  it("searches, lists and reads docs", async () => {
    const client = await connect({ pin: "2026-07-28" });

    const routing = await call(client, "search_docs", { query: "file based routing dynamic params" });
    expect(routing.isError).toBe(false);
    expect(routing.text.split("\n")[0]).toContain("https://burger-api.com/docs/routing/file-based-routing");

    const mcp = await call(client, "search_docs", { query: "MCP server call_route", limit: 3 });
    expect(mcp.text.split("\n")[0]).toContain("MCP Server");

    const none = await call(client, "search_docs", { query: "zzqxw" });
    expect(none.isError).toBe(false);
    expect(none.text).toContain("No docs matched");

    const list = await call(client, "list_docs");
    expect(list.text).toContain("https://burger-api.com/docs/quick-start");
    expect(list.text.split("\n").length).toBeGreaterThan(100);

    // Path, full URL and .md URL all work.
    for (const path of [
      "/docs/quick-start",
      "https://burger-api.com/docs/quick-start",
      "https://burger-api.com/docs/quick-start.md",
      "quick-start",
      "docs/quick-start/",
      "http://burger-api.com/docs/quick-start/",
      "https://www.burger-api.com/docs/quick-start?x=1#top",
    ]) {
      const doc = await call(client, "get_doc", { path });
      expect(doc.isError).toBe(false);
      expect(doc.text).toContain("# Quick Start");
    }

    const index = await call(client, "get_doc", { path: "https://burger-api.com/docs/" });
    expect(index.text).toContain("# Welcome to BurgerAPI");

    for (const path of ["/docs/nope", "/docs-old/quick-start"]) {
      const missing = await call(client, "get_doc", { path });
      expect(missing.isError).toBe(true);
    }
    const missing = await call(client, "get_doc", { path: "/docs/nope" });
    expect(missing.isError).toBe(true);
    expect(missing.text).toContain("search_docs");

    await client.close();
  });

  it("answers CORS preflight and rejects GET", async () => {
    const preflight = await fetch(url, {
      method: "OPTIONS",
      headers: { Origin: "https://example.com", "Access-Control-Request-Method": "POST" },
    });
    expect(preflight.status).toBe(204);
    expect(preflight.headers.get("access-control-allow-origin")).toBe("*");

    const get = await fetch(url);
    expect(get.status).toBe(405);
  });
});
