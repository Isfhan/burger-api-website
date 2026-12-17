import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import { FileCode2, Folder, CornerDownRight, ArrowUp, Check, Loader2, Minus, Plus } from "lucide-react";
import { Code } from "./Code";
import { EXPLORER_TREE, prettyJson, type ExplorerFile } from "./data";

const FILES = EXPLORER_TREE.filter((n): n is ExplorerFile => "id" in n);

// Timings for the demo loop (ms)
const TYPE_MS = 32; // per character: steady, easy to read
const MOVE_MS = 750; // pointer travel
const WRITE_MS = 900; // "agent is writing"
const HOLD_MS = 4600; // time to read the result

type Phase = "typing" | "writing" | "done";

function StatusPill({ status, text }: { status: number; text: string }) {
  const ok = status < 400;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[11px] font-medium ${
        ok ? "bg-[rgba(91,208,138,0.12)] text-[color:var(--ba-win-ok)]" : "bg-[rgba(255,122,112,0.12)] text-[color:var(--ba-win-err)]"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${ok ? "bg-[#5bd08a]" : "bg-[#ff7a70]"}`} />
      {status} {text}
    </span>
  );
}

function MethodTag({ method }: { method: string }) {
  return (
    <span className="rounded-md bg-[rgba(255,159,28,0.14)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[color:var(--ba-win-accent)]">
      {method}
    </span>
  );
}

function SectionLabel({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-win-muted">
      <span>{children}</span>
      {right}
    </div>
  );
}

/** The demo mouse pointer. */
function Pointer({ x, y, clicks, flip }: { x: number; y: number; clicks: number; flip: boolean }) {
  return (
    <m.div
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block"
      initial={false}
      animate={{ x, y }}
      transition={{ duration: MOVE_MS / 1000, ease: [0.45, 0, 0.2, 1] }}
    >
      <AnimatePresence>
        <m.span
          key={clicks}
          className="absolute -left-3 -top-3 h-6 w-6 rounded-full border-2 border-solid border-[#ffb23f]"
          initial={{ scale: 0.3, opacity: 0.9 }}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
      </AnimatePresence>
      <m.div
        key={`p${clicks}`}
        className="relative"
        initial={{ scale: 0.82 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.22 }}
        style={{ transformOrigin: "2px 2px" }}
      >
        <svg width="22" height="24" viewBox="0 0 22 24" style={{ filter: "drop-shadow(0 4px 8px rgba(255,140,30,0.45))" }}>
          <defs>
            <linearGradient id="ba-ptr" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffc35a" />
              <stop offset="1" stopColor="#ff7a1a" />
            </linearGradient>
          </defs>
          <path d="M2.5 2 L19.5 9.6 L11.8 12.2 L8.6 20.5 Z" fill="url(#ba-ptr)" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        <span className={`absolute top-[18px] whitespace-nowrap rounded-full ${flip ? "right-[14px] rounded-tr-sm" : "left-[18px] rounded-tl-sm"} bg-gradient-to-br from-[#ffb23f] to-[#ff7a1a] px-2 py-[2px] font-sans text-[11px] font-semibold text-[#1a0d00] shadow-[0_4px_12px_rgba(255,122,26,0.35)]`}>
          You
        </span>
      </m.div>
    </m.div>
  );
}

// Long responses can be folded to this many lines.
const PREVIEW_LINES = 5;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * The homepage signature: a real project tree. A demo pointer picks a file,
 * types the prompt you could give your agent, sends it, and the file and its
 * real response appear. Click any file to try it yourself.
 */
export function RouteExplorer() {
  const [activeId, setActiveId] = useState("user-route");
  const [phase, setPhase] = useState<Phase>("done");
  const [typed, setTyped] = useState(Infinity);
  const [touched, setTouched] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const [pointer, setPointer] = useState({ x: -40, y: 120, clicks: 0, flip: false });

  const frameRef = useRef<HTMLDivElement>(null);
  const sendRef = useRef<HTMLSpanElement>(null);
  const fileRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const activeRef = useRef(activeId);
  const touchedRef = useRef(false);
  activeRef.current = activeId;

  const inView = useInView(frameRef, { amount: 0.35 });
  const reduce = useReducedMotion();
  const active = FILES.find((f) => f.id === activeId) ?? FILES[0];
  const shown = active.prompt.slice(0, typed);
  const [bodyOpen, setBodyOpen] = useState(false);
  // Each file starts with a long body folded.
  useEffect(() => setBodyOpen(false), [activeId]);
  const bodyText = active.response ? prettyJson(active.response.body) : "";
  const bodyLines = bodyText.split("\n");
  const long = bodyLines.length > PREVIEW_LINES + 2;

  // Point at an element inside the window.
  function pointAt(el: HTMLElement | null, click = false) {
    const frame = frameRef.current;
    if (!el || !frame) return;
    const r = el.getBoundingClientRect();
    const b = frame.getBoundingClientRect();
    const x = r.left - b.left + Math.min(r.width * 0.55, 60);
    setPointer((p) => ({
      x,
      flip: x > b.width - 90,
      y: r.top - b.top + r.height * 0.6,
      clicks: click ? p.clicks + 1 : p.clicks,
    }));
  }

  // The demo loop: pick, type, send, write, show. One file after another
  // until someone clicks; after a click it plays that file once.
  useEffect(() => {
    if (!inView || reduce) return;
    let cancelled = false;
    (async () => {
      let i = FILES.findIndex((f) => f.id === activeRef.current);
      while (!cancelled) {
        const f = FILES[i];
        const demo = !touchedRef.current;
        if (demo) {
          pointAt(fileRefs.current[f.id]);
          await wait(MOVE_MS);
          if (cancelled) return;
          pointAt(fileRefs.current[f.id], true);
          await wait(180);
        }
        setActiveId(f.id);
        setPhase("typing");
        for (let n = 0; n <= f.prompt.length; n++) {
          if (cancelled) return;
          setTyped(n);
          await wait(TYPE_MS);
        }
        if (demo) {
          pointAt(sendRef.current);
          await wait(MOVE_MS);
          if (cancelled) return;
          pointAt(sendRef.current, true);
          await wait(180);
        } else {
          await wait(250);
        }
        if (cancelled) return;
        setPhase("writing");
        await wait(WRITE_MS);
        if (cancelled) return;
        setPhase("done");
        if (touchedRef.current) return;
        await wait(HOLD_MS);
        i = (i + 1) % FILES.length;
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [inView, reduce, runKey]);

  function pick(id: string) {
    touchedRef.current = true;
    setTouched(true);
    setActiveId(id);
    activeRef.current = id;
    if (reduce) {
      setPhase("done");
      setTyped(Infinity);
    } else {
      setRunKey((k) => k + 1);
    }
  }

  const writing = phase === "writing";
  const done = phase === "done";

  return (
    <div className="ba-window text-left">
      <div className="ba-window__bar">
        <div className="ba-window__dots" aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <span className="truncate">
          my-api <span className="opacity-50">/</span> <span className="text-win-text">{active.path}</span>
        </span>
        <span className="ml-auto hidden items-center gap-1.5 text-[11px] text-win-muted sm:inline-flex">
          {touched ? (
            "Pick any file"
          ) : (
            <>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ffb23f]" aria-hidden />
              Demo playing. Click a file to try it.
            </>
          )}
        </span>
      </div>

      <div
        ref={frameRef}
        className="relative grid grid-cols-[minmax(0,1fr)] lg:h-[31rem] lg:grid-cols-[12.5rem_minmax(0,1fr)_24rem]"
      >
        {!touched && !reduce && <Pointer {...pointer} />}

        {/* Tree */}
        <nav
          aria-label="Project files"
          className="ba-scroll-x flex gap-1 border-b border-win-border p-2 lg:flex-col lg:gap-0 lg:border-b-0 lg:border-r lg:py-3"
        >
          {EXPLORER_TREE.map((node, i) =>
            "folder" in node ? (
              <div
                key={`f-${i}`}
                className="hidden items-center gap-1.5 py-1 font-mono text-[12.5px] text-win-muted lg:flex"
                style={{ paddingLeft: 8 + node.depth * 14 }}
              >
                <Folder size={13} className="shrink-0 opacity-70" aria-hidden />
                {node.folder}
              </div>
            ) : (
              <button
                key={node.id}
                ref={(el) => {
                  fileRefs.current[node.id] = el;
                }}
                type="button"
                onClick={() => pick(node.id)}
                aria-pressed={node.id === active.id}
                className={`group relative flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border-0 py-1.5 pr-2 font-mono text-[12.5px] transition-colors lg:w-full lg:py-1 ${
                  node.id === active.id
                    ? "bg-[rgba(255,159,28,0.12)] text-[color:var(--ba-win-accent)]"
                    : "bg-transparent text-[color:var(--ba-win-text-soft)] hover:bg-[color:var(--ba-win-tint-strong)] hover:text-win-text"
                }`}
                style={{ paddingLeft: 8 + node.depth * 14 }}
              >
                <FileCode2 size={13} className="shrink-0 opacity-80" aria-hidden />
                <span className="lg:hidden">{node.path.replace("src/", "")}</span>
                <span className="hidden lg:inline">{node.name}</span>
              </button>
            )
          )}
        </nav>

        {/* Code, written by the agent */}
        <div className="flex h-[19.5rem] min-w-0 flex-col overflow-hidden border-b border-win-border lg:h-auto lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-2 border-b border-win-border px-4 py-2.5 font-mono text-[11px] text-win-muted">
            <span className="text-win-text">{active.name}</span>
            <span className="opacity-60">written by your agent, easy for you to review</span>
          </div>
          <div className="relative min-h-0 flex-1">
            <AnimatePresence mode="wait" initial={false}>
              {done ? (
                <m.div
                  key={`code-${active.id}`}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Code code={active.code} lineNumbers className="!text-[12px]" />
                </m.div>
              ) : (
                <m.div
                  key={`wait-${active.id}-${phase}`}
                  className="flex flex-col gap-2.5 p-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  aria-hidden
                >
                  {writing ? (
                    [72, 46, 0, 84, 60, 66, 38].map((w, k) =>
                      w ? (
                        <span
                          key={k}
                          className="h-2.5 animate-pulse rounded bg-[color:var(--ba-win-tint-strong)]"
                          style={{ width: `${w}%`, animationDelay: `${k * 90}ms` }}
                        />
                      ) : (
                        <span key={k} className="h-2.5" />
                      )
                    )
                  ) : (
                    <span className="font-mono text-[12px] text-win-muted">Waiting for your prompt…</span>
                  )}
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Prompt, agent status, response: three separate parts */}
        <div className="flex h-[29rem] min-w-0 flex-col gap-3 overflow-hidden p-4 lg:h-auto">
          {/* 1. prompt box */}
          <div>
            <SectionLabel>Your prompt</SectionLabel>
            <div
              className={`mt-2 rounded-xl border border-solid bg-[color:var(--ba-win-tint)] p-3 transition-colors ${
                phase === "typing" ? "border-[rgba(255,178,63,0.45)]" : "border-win-border"
              }`}
            >
              <p className="m-0 min-h-[2.9rem] text-[13px] leading-relaxed text-win-text">
                <span className="sr-only">Example prompt: {active.prompt}</span>
                <span aria-hidden>
                  {shown}
                  {phase === "typing" && (
                    <span className="ml-px inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-pulse bg-[#ffb23f]" />
                  )}
                </span>
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-mono text-[10.5px] text-win-muted">to your coding agent</span>
                <span
                  ref={sendRef}
                  className={`grid h-7 w-7 place-items-center rounded-full transition-colors ${
                    phase === "typing" && shown.length === active.prompt.length
                      ? "bg-[#ff9f1c] text-[#0a0a0c]"
                      : "bg-[color:var(--ba-win-tint-strong)] text-win-muted"
                  }`}
                  aria-hidden
                >
                  <ArrowUp size={14} strokeWidth={2.5} />
                </span>
              </div>
            </div>
          </div>

          {/* 2. agent status */}
          <div className="flex min-h-[1.25rem] items-center gap-2 text-[12.5px] text-win-muted" aria-live="polite">
            {writing && (
              <>
                <Loader2 size={14} className="animate-spin text-[color:var(--ba-win-accent)]" aria-hidden />
                Writing <span className="font-mono text-win-text">{active.path}</span>
              </>
            )}
            {done && (
              <>
                <span className="grid h-4 w-4 place-items-center rounded-full bg-[rgba(91,208,138,0.15)] text-[color:var(--ba-win-ok)]">
                  <Check size={10} strokeWidth={3} aria-hidden />
                </span>
                Wrote <span className="truncate font-mono text-win-text">{active.path}</span>
              </>
            )}
          </div>

          {/* 3. response */}
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-solid border-win-border bg-[color:var(--ba-win-inset)]">
            <div className="border-b border-solid border-win-border px-3 py-2">
              <SectionLabel right={done && active.response ? <StatusPill status={active.response.status} text={active.response.statusText} /> : null}>
                Live response
              </SectionLabel>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-3 [scrollbar-color:var(--ba-win-scroll)_transparent] [scrollbar-width:thin]">
              <AnimatePresence mode="wait" initial={false}>
                {done ? (
                  <m.div
                    key={`res-${active.id}`}
                    className="flex flex-col gap-2"
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.3, delay: reduce ? 0 : 0.15 }}
                  >
                    {active.request && active.response ? (
                      <>
                        <div className="flex min-w-0 items-center gap-2 font-mono text-[12px]">
                          <MethodTag method={active.request.method} />
                          <span className="min-w-0 flex-1 truncate text-win-text">{active.request.url}</span>
                          {long && (
                            <button
                              type="button"
                              onClick={() => setBodyOpen((o) => !o)}
                              aria-expanded={bodyOpen}
                              aria-label={bodyOpen ? "Collapse the response body" : "Expand the response body"}
                              title={bodyOpen ? "Collapse" : "Expand"}
                              className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-solid border-win-border bg-[color:var(--ba-win-tint)] p-0 text-win-text transition-colors hover:border-[rgba(255,178,63,0.6)] hover:text-[color:var(--ba-win-accent)]"
                            >
                              {bodyOpen ? <Minus size={13} aria-hidden /> : <Plus size={13} aria-hidden />}
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <pre className="ba-code !m-0 !overflow-hidden !whitespace-pre-wrap !p-0 text-[10.5px] !leading-[1.5] [overflow-wrap:anywhere]">
                            <code>{bodyOpen || !long ? bodyText : bodyLines.slice(0, PREVIEW_LINES).join("\n")}</code>
                          </pre>
                          {!bodyOpen && long && (
                            <button
                              type="button"
                              onClick={() => setBodyOpen(true)}
                              className="mt-1 flex w-full items-center gap-1.5 rounded-md border-0 bg-transparent p-0 font-mono text-[11px] text-win-muted transition-colors hover:text-[color:var(--ba-win-accent)]"
                            >
                              <Plus size={11} aria-hidden /> {bodyLines.length - PREVIEW_LINES} more lines
                            </button>
                          )}
                        </div>
                      </>
                    ) : (
                      <p className="m-0 font-mono text-[12px] text-win-muted">This file does not answer requests.</p>
                    )}
                  </m.div>
                ) : (
                  <m.p
                    key="res-wait"
                    className="m-0 font-mono text-[12px] text-win-muted"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {writing ? "Sending the request…" : "The response shows up here."}
                  </m.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* note */}
          <p className="m-0 flex gap-2 text-[12px] leading-relaxed text-win-muted">
            <CornerDownRight size={13} className="mt-0.5 shrink-0 text-[color:var(--ba-win-accent)]" aria-hidden />
            {active.note}
          </p>
        </div>
      </div>
    </div>
  );
}
