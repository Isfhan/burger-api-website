import React from "react";
import Link from "@docusaurus/Link";
import { ArrowRight } from "lucide-react";
import { RUNTIMES, RuntimeIcon } from "./runtimes";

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
              <RuntimeIcon path={r.icon.path} color={r.color} />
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
