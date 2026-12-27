import React, { useState } from "react";
import Link from "@docusaurus/Link";
import { ArrowRight, MousePointer2 } from "lucide-react";
import { Code } from "./Code";
import { EXPLORER_TREE, USER_ROUTE, USER_SCHEMA, prettyJson, type ExplorerFile } from "./data";
import { Reveal, SectionHead } from "./Reveal";

const LINKABLE = ["params", "body", "id", "name"];
const files = EXPLORER_TREE.filter((n): n is ExplorerFile => "id" in n);
const OK = files.find((f) => f.id === "user-route")!.response!;
const BAD = files.find((f) => f.id === "user-schema")!.response!;

const POINTS = [
  { title: "Types come from the schema", body: "ctx.validated.body.name is a string. You write no types and no casts." },
  { title: "Bad input stops early", body: "Your handler only runs with valid data. Everything else gets a 422." },
  { title: "One standard error shape", body: "Errors use RFC 9457 problem details, grouped by params, query, body, form, headers and cookies." },
  { title: "Zod or any Standard Schema", body: "Use Zod 4 or another Standard Schema library. The same schema feeds your OpenAPI docs." },
];

export function TypeSafety() {
  const [hover, setHover] = useState<string | null>(null);
  const [bad, setBad] = useState(false);
  const res = bad ? BAD : OK;

  return (
    <section className="ba-section" id="types">
      <div className="ba-container">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <SectionHead
              title={
                <>
                  Write the schema. <span className="ba-accent">Get the types.</span>
                </>
              }
              lede="Put a schema.ts next to your route. BurgerAPI validates the request before your code runs, and defineRoute gives your handler the exact types."
            />
            <ul className="m-0 mt-10 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {POINTS.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.06}>
                  <h3 className="m-0 text-[15px] font-semibold tracking-[-0.01em] text-ink">{p.title}</h3>
                  <p className="m-0 mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{p.body}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-10">
              <Link to="/docs/validation/zod" className="ba-link">
                Validation guide
                <ArrowRight size={15} aria-hidden />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="flex min-w-0 flex-col gap-4">
            <p className="m-0 flex items-center gap-2 text-[13px] text-ink-muted">
              <span className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[color:color-mix(in_srgb,var(--ba-brand)_16%,transparent)] text-brand-text">
                <span className="absolute inset-0 animate-ping rounded-full bg-[color:color-mix(in_srgb,var(--ba-brand)_22%,transparent)] motion-reduce:hidden" aria-hidden />
                <MousePointer2 size={14} aria-hidden />
              </span>
              <span>
              <b className="font-semibold text-ink">Try it:</b> hover the dotted words.{" "}
              Point at <span className="ba-mono text-ink">id</span>, <span className="ba-mono text-ink">name</span>,{" "}
              <span className="ba-mono text-ink">params</span> or <span className="ba-mono text-ink">body</span> to see where it goes.
              </span>
            </p>
            <div className="grid min-w-0 gap-4">
              {[
                { title: "users/[id]/schema.ts", code: USER_SCHEMA },
                { title: "users/[id]/route.ts", code: USER_ROUTE },
              ].map((f) => (
                <div key={f.title} className="ba-window min-w-0">
                  <div className="ba-window__bar">
                    <span>{f.title}</span>
                  </div>
                  <Code code={f.code} linkable={LINKABLE} highlight={hover} onHoverToken={setHover} className="!text-[12px]" />
                </div>
              ))}
            </div>

            <div className="ba-window min-w-0">
              <div className="ba-window__bar justify-between">
                <span className="truncate">
                  PATCH {bad ? "/api/users/42" : "/api/users/0b9c6f4e…"}{" "}
                  <span className="opacity-60">{bad ? '{"name":"A"}' : '{"name":"Ada"}'}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setBad((b) => !b)}
                  className="shrink-0 rounded-full border border-win-border bg-transparent px-3 py-1 font-mono text-[11px] text-win-text transition-colors hover:border-[color:var(--ba-win-border-strong)]"
                >
                  {bad ? "Send valid input" : "Send invalid input"}
                </button>
              </div>
              <div className="flex flex-col gap-2 p-4">
                <span className={`font-mono text-[12px] font-medium ${bad ? "ba-err" : "ba-ok"}`}>
                  {res.status} {res.statusText}
                  {bad && <span className="ml-2 text-win-muted">application/problem+json</span>}
                </span>
                <pre className="ba-code max-h-[16rem] !whitespace-pre-wrap !p-0 !text-[11.5px] !leading-[1.6] [overflow-wrap:anywhere]">
                  <code>{prettyJson(res.body)}</code>
                </pre>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
