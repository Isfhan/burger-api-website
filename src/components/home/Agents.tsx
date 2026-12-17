import React, { useState } from "react";
import Link from "@docusaurus/Link";
import { ArrowRight, Check, Copy, FileText, Folder } from "lucide-react";
import { AGENT_TREE, DOCS_MCP_COMMAND, MCP_TOOLS } from "./data";
import { Reveal, SectionHead } from "./Reveal";

function CopyLine({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-lg border border-win-border bg-[color:var(--ba-win-tint)] py-1.5 pl-3 pr-1.5">
      <code className="min-w-0 flex-1 bg-transparent p-0 font-mono text-[11.5px] leading-relaxed text-win-text [overflow-wrap:anywhere]">
        <span className="mr-2 select-none text-[color:var(--ba-win-prompt)]">$</span>
        {text}
      </code>
      <button
        type="button"
        aria-label={done ? "Copied" : "Copy command"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setDone(true);
            setTimeout(() => setDone(false), 1600);
          } catch {
            /* clipboard blocked; text stays selectable */
          }
        }}
        className="grid h-7 w-7 shrink-0 place-items-center rounded-md border-0 bg-transparent text-win-muted transition-colors hover:bg-[color:var(--ba-win-tint-strong)] hover:text-win-text"
      >
        {done ? <Check size={13} className="text-[color:var(--ba-win-ok)]" /> : <Copy size={13} />}
      </button>
    </div>
  );
}

const POINTS = [
  {
    title: "Docs that match your version",
    body: "The package ships its own docs in node_modules/burger-api/dist/docs/. Your agent reads the API you installed, not an old blog post.",
  },
  {
    title: "Rules and a skill in every project",
    body: "burger-api create writes AGENTS.md and installs the BurgerAPI skill, so agents follow the same conventions you do.",
  },
  {
    title: "An MCP server for your project",
    body: "@burger-api/mcp lets your agent list routes, run checks, read dev logs and call your local server.",
  },
];

export function Agents() {
  return (
    <section className="ba-section ba-section--alt" id="agents">
      <div className="ba-container">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start lg:gap-16">
          <div>
            <SectionHead
              title={
                <>
                  Built for AI. <span className="ba-accent">Easy to review.</span>
                </>
              }
              lede="Your coding agent writes the code. Every file has one job, so you can check a change quickly, even if you are new to APIs. BurgerAPI gives the agent the rules, the docs and the tools to get it right."
            />
            <ul className="m-0 mt-10 flex list-none flex-col gap-0 p-0">
              {POINTS.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.06} className="border-t border-surface-border py-5">
                  <h3 className="m-0 text-[15px] font-semibold tracking-[-0.01em] text-ink">{p.title}</h3>
                  <p className="m-0 mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{p.body}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-4">
              <Link to="/docs/ai-assistance/ai-native" className="ba-link">
                Working with coding agents
                <ArrowRight size={15} aria-hidden />
              </Link>
            </Reveal>
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            <Reveal delay={0.08} className="ba-window">
              <div className="ba-window__bar">
                <div className="ba-window__dots" aria-hidden>
                  <span />
                  <span />
                  <span />
                </div>
                <span>after burger-api create</span>
              </div>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-3 font-mono text-[12.5px]">
                {AGENT_TREE.map((n) => (
                  <li
                    key={n.name}
                    className={`flex flex-col gap-0.5 rounded-md px-2 py-1.5 ${
                      n.agent ? "border border-solid border-[rgba(255,166,43,0.22)] bg-[rgba(255,166,43,0.08)]" : ""
                    }`}
                    style={{ paddingLeft: 8 + n.depth * 16 }}
                  >
                    <span className={`flex min-w-0 items-center gap-1.5 ${n.agent ? "text-[color:var(--ba-win-prompt)]" : "text-win-muted"}`}>
                      {n.name.endsWith("/") ? (
                        <Folder size={13} className="shrink-0" aria-hidden />
                      ) : (
                        <FileText size={13} className="shrink-0" aria-hidden />
                      )}
                      <span className="[overflow-wrap:anywhere]">{n.name}</span>
                    </span>
                    {n.agent && <span className="pl-[19px] font-sans text-[12px] text-win-muted">{n.agent}</span>}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.14} className="ba-window">
              <div className="ba-window__bar justify-between">
                <span>@burger-api/mcp · 6 tools</span>
                <span className="hidden sm:inline">local, stdio</span>
              </div>
              <div className="grid gap-px bg-win-border sm:grid-cols-2">
                {MCP_TOOLS.map((t) => (
                  <div key={t.name} className="bg-win px-4 py-3">
                    <div className="font-mono text-[12.5px] text-win-text">{t.name}</div>
                    <div className="mt-0.5 text-[12.5px] text-win-muted">{t.detail}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2 border-t border-win-border p-4">
                <span className="text-[12.5px] text-win-muted">
                  Search these docs from your agent with the Docs MCP server:
                </span>
                <CopyLine text={DOCS_MCP_COMMAND} />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
