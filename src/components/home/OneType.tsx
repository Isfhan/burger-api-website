import React, { useState } from "react";
import Link from "@docusaurus/Link";
import { ArrowRight } from "lucide-react";
import { Code } from "./Code";
import { ONETYPE_CLIENT, ONETYPE_ERROR, ONETYPE_OUTPUT, ONETYPE_SCHEMA, oneTypeCall } from "./data";
import { Reveal, SectionHead } from "./Reveal";

function FileWindow({ title, code }: { title: string; code: string }) {
  return (
    <div className="ba-window min-w-0">
      <div className="ba-window__bar">
        <span className="truncate">{title}</span>
      </div>
      <Code code={code} className="!text-[12px]" />
    </div>
  );
}

export function OneType() {
  const [mistake, setMistake] = useState(false);

  return (
    <section className="ba-section ba-section--alt" id="onetype">
      <div className="ba-container">
        <SectionHead
          title={
            <>
              Your frontend <span className="ba-accent">knows your API.</span>
            </>
          }
          lede="OneType gives your frontend the types from your schema files, so your editor shows an error when a name is wrong."
        />

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2 lg:gap-6">
          <Reveal className="flex min-w-0 flex-col gap-4">
            <h3 className="m-0 text-[15px] font-semibold tracking-[-0.01em] text-ink">In your API</h3>
            <FileWindow title="api/src/api/users/schema.ts" code={ONETYPE_SCHEMA} />
            <div className="ba-window min-w-0">
              <div className="flex flex-col gap-1.5 p-4 font-mono text-[12px] leading-[1.6] text-win-text">
                <span>
                  <span className="mr-2 select-none text-[color:var(--ba-win-prompt)]">$</span>
                  burger-api generate client
                </span>
                <span className="ba-ok">[OK] src/client.gen.ts written (3 routes)</span>
                <span className="text-win-muted">[i] Commit this file. "burger-api dev" keeps it up to date.</span>
              </div>
            </div>
            <Link to="/docs/core/onetype" className="ba-link mt-4 self-start">
              OneType guide
              <ArrowRight size={15} aria-hidden />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="flex min-w-0 flex-col gap-4">
            <h3 className="m-0 text-[15px] font-semibold tracking-[-0.01em] text-ink">In your frontend</h3>
            <FileWindow title="web/src/api.ts" code={ONETYPE_CLIENT} />
            <div className="ba-window min-w-0">
              <div className="ba-window__bar justify-between">
                <span className="truncate">web/src/signup.ts</span>
                <button
                  type="button"
                  onClick={() => setMistake((v) => !v)}
                  className="shrink-0 rounded-full border border-win-border bg-transparent px-3 py-1 font-mono text-[11px] text-win-text transition-colors hover:border-[color:var(--ba-win-border-strong)]"
                >
                  {mistake ? "Fix the name" : "Make a mistake"}
                </button>
              </div>
              <Code code={oneTypeCall(mistake ? "nam" : "name")} linkable={["nam"]} highlight="nam" className="!text-[12px]" />
              {/* Same height for both messages, so the page does not jump. */}
              <div
                aria-live="polite"
                className="min-h-[6.25rem] border-0 border-t border-solid border-win-border p-4 font-mono text-[12px] leading-[1.6]"
              >
                <div className="text-win-muted">{mistake ? "Your editor says" : "It prints"}</div>
                <div className={mistake ? "ba-err" : "text-win-text"}>{mistake ? ONETYPE_ERROR : ONETYPE_OUTPUT}</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
