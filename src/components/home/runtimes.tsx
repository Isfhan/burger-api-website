import React from "react";
import { siBun, siCloudflareworkers, siDeno, siNodedotjs, siVercel } from "simple-icons";

// Brand colour for colourful marks; black marks follow the text colour.
export const RUNTIMES = [
  { name: "Bun", short: "Bun", target: "bun", icon: siBun, color: "currentColor" },
  { name: "Node.js", short: "Node.js", target: "node", icon: siNodedotjs, color: `#${siNodedotjs.hex}` },
  { name: "Cloudflare Workers", short: "Cloudflare", target: "cloudflare", icon: siCloudflareworkers, color: `#${siCloudflareworkers.hex}` },
  { name: "Deno", short: "Deno", target: "deno", icon: siDeno, color: "currentColor" },
  { name: "Vercel", short: "Vercel", target: "vercel", icon: siVercel, color: "currentColor" },
];

export function RuntimeIcon({ path, color, size = 15 }: { path: string; color: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden fill={color} className="shrink-0">
      <path d={path} />
    </svg>
  );
}
