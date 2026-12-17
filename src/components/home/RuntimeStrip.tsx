import React from "react";
import Link from "@docusaurus/Link";
import { ArrowRight } from "lucide-react";
import { siBun, siCloudflareworkers, siDeno, siNodedotjs, siVercel } from "simple-icons";

// Brand colour for colourful marks; black marks follow the text colour.
const RUNTIMES = [
  { name: "Bun", icon: siBun, color: "currentColor" },
  { name: "Node.js", icon: siNodedotjs, color: `#${siNodedotjs.hex}` },
  { name: "Cloudflare Workers", icon: siCloudflareworkers, color: `#${siCloudflareworkers.hex}` },
  { name: "Deno", icon: siDeno, color: "currentColor" },
  { name: "Vercel", icon: siVercel, color: "currentColor" },
];

/** Strip under the hero: verified runtime targets (runtime/capabilities.ts). */
export function RuntimeStrip() {
  return (
    <div className="border-y border-surface-border">
      <div className="ba-container flex flex-col items-center gap-4 py-6 md:flex-row md:justify-center md:gap-6">
        <span className="text-[13px] text-ink-muted">Write it once. Deploy it to</span>
        <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-2 p-0">
          {RUNTIMES.map((r) => (
            <li
              key={r.name}
              className="inline-flex items-center gap-2 rounded-full border border-solid border-surface-border bg-surface-card px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-ba-sm"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden fill={r.color}>
                <path d={r.icon.path} />
              </svg>
              {r.name}
            </li>
          ))}
        </ul>
        <Link to="/docs/compatibility" className="ba-link inline-flex items-center gap-1 text-[13px]">
          Compatibility
          <ArrowRight size={13} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
