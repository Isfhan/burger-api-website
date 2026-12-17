import React, { useEffect, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CLI_SESSIONS, type TerminalLine } from "./data";
import { InstallCommand } from "./InstallCommand";
import { Reveal, SectionHead } from "./Reveal";

const TONE: Record<NonNullable<TerminalLine["tone"]>, string> = {
  cmd: "text-win-text",
  ok: "text-[color:var(--ba-win-ok)]",
  muted: "text-win-muted",
  info: "text-[color:var(--ba-win-cyan)]",
  accent: "text-[color:var(--ba-win-prompt)]",
};

const CHAR_MS = 22;
const LINE_MS = 120;

export function CliTerminal() {
  const [tab, setTab] = useState(CLI_SESSIONS[0].id);
  const [shown, setShown] = useState(0); // lines fully shown
  const [typed, setTyped] = useState(0); // chars typed of the command line
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const session = CLI_SESSIONS.find((s) => s.id === tab)!;
  const lines = session.lines;
  const done = reduce || shown >= lines.length;

  useEffect(() => {
    setShown(0);
    setTyped(0);
  }, [tab]);

  // Type the command, then print each output line.
  useEffect(() => {
    if (reduce || !inView || shown >= lines.length) return;
    const line = lines[shown];
    if (line.tone === "cmd" && typed < line.text.length) {
      const t = setTimeout(() => setTyped((c) => c + 1), CHAR_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setShown((s) => s + 1);
      setTyped(0);
    }, line.tone === "cmd" ? 380 : LINE_MS);
    return () => clearTimeout(t);
  }, [shown, typed, inView, reduce, lines]);

  const visible = reduce ? lines : lines.slice(0, shown + 1);

  return (
    <section className="ba-section ba-section--alt" id="cli">
      <div className="ba-container">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
          <div>
            <SectionHead
              title={
                <>
                  From zero to <span className="ba-accent">a running API.</span>
                </>
              }
              lede="One command creates a project with routes, hooks, OpenAPI docs and agent files. The CLI also runs the dev server, checks your setup and adds official hooks and plugins."
            />
            <Reveal className="mt-8 flex flex-col items-start gap-5">
              <InstallCommand />
              <Link to="/docs/cli/installation" className="ba-link">
                CLI reference
                <ArrowRight size={15} aria-hidden />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div ref={ref} className="ba-window">
              <div className="ba-window__bar !h-auto !gap-0 !p-0">
                <div className="flex items-center px-4">
                  <div className="ba-window__dots" aria-hidden>
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
                <div role="tablist" aria-label="CLI commands" className="ba-scroll-x flex">
                  {CLI_SESSIONS.map((s) => (
                    <button
                      key={s.id}
                      role="tab"
                      type="button"
                      aria-selected={tab === s.id}
                      onClick={() => setTab(s.id)}
                      className={`shrink-0 border-0 border-b-2 bg-transparent px-3.5 py-2.5 font-mono text-[12px] transition-colors ${
                        tab === s.id ? "border-[#ffa62b] text-win-text" : "border-transparent text-win-muted hover:text-win-text"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-[19.5rem] overflow-hidden p-5 font-mono text-[12.5px] leading-[1.8] sm:text-[13px]" aria-hidden>
                {visible.map((l, i) => {
                  const isTyping = !reduce && i === shown && l.tone === "cmd";
                  const text = isTyping ? l.text.slice(0, typed) : l.text;
                  return (
                    <div key={`${tab}-${i}`} className={`whitespace-pre-wrap break-words ${TONE[l.tone ?? "cmd"] ?? ""} ${!l.tone ? "text-win-text" : ""}`}>
                      {l.tone === "cmd" && <span className="mr-2 select-none text-[color:var(--ba-win-prompt)]">$</span>}
                      {text || " "}
                      {isTyping && <span className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] animate-pulse bg-[color:var(--ba-win-text-soft)]" />}
                    </div>
                  );
                })}
                {done && (
                  <div className="text-win-text">
                    <span className="mr-2 select-none text-[color:var(--ba-win-prompt)]">$</span>
                    <span className="inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] animate-pulse bg-[color:var(--ba-win-text-soft)]" />
                  </div>
                )}
              </div>
              {/* Screen readers get the whole session at once. */}
              <pre className="sr-only">{lines.map((l) => (l.tone === "cmd" ? `$ ${l.text}` : l.text)).join("\n")}</pre>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
