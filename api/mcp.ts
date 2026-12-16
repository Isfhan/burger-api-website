/**
 * Vercel Function for https://burger-api.com/mcp (rewritten from /mcp in
 * vercel.json): the BurgerAPI docs MCP server over Streamable HTTP.
 */
import { handleMcp } from "./_lib/handler";

export function GET(request: Request): Promise<Response> {
  return handleMcp(request);
}

export function POST(request: Request): Promise<Response> {
  return handleMcp(request);
}

export function DELETE(request: Request): Promise<Response> {
  return handleMcp(request);
}

export function OPTIONS(request: Request): Promise<Response> {
  return handleMcp(request);
}
