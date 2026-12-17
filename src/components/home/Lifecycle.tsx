import React, { useEffect, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import { m, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, CircleAlert } from "lucide-react";
import { LIFECYCLE, ON_ERROR_DETAIL } from "./data";
import { Reveal, SectionHead } from "./Reveal";

type Mode = "valid" | "invalid";
const STEP_MS = 1100;
const VALIDATE = LIFECYCLE.findIndex((s) => s.id === "validate");
const ERROR = -1; // the packet is on the onError branch

function kindStyle(kind: string, lit: boolean) {
  if (kind === "handler") {
    return lit
      ? "border-transparent bg-[var(--ba-brand)] text-[#0a0a0c] shadow-[0_8px_30px_-10px_rgba(255,166,43,0.7)]"
      : "border-[var(--ba-border-strong)] bg-[var(--ba-card)] text-ink";
  }
  if (lit && kind === "framework") {
    return "border-[color-mix(in_srgb,var(--ba-lettuce)_70%,transparent)] bg-[color-mix(in_srgb,var(--ba-lettuce)_14%,var(--ba-card))] text-brand-lettuce";
  }
  return lit
    ? "border-[color-mix(in_srgb,var(--ba-cheese)_70%,transparent)] bg-[color-mix(in_srgb,var(--ba-cheese)_14%,var(--ba-card))] text-ink"
    : `${kind === "framework" ? "border-dashed" : ""} border-[var(--ba-border-strong)] bg-[var(--ba-card)] text-ink-secondary`;
}

export function Lifecycle() {
  const [mode, setMode] = useState<Mode>("valid");
  const [step, setStep] = useState(0);
  const [pinned, setPinned] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();

  // Move the packet one stage at a time while the section is on screen.
  useEffect(() => {
    if (!inView || reduce || pinned !== null) return;
    const t = setTimeout(() => {
      setStep((s) => {
        if (s === ERROR) return 0;
        if (mode === "invalid" && s === VALIDATE) return ERROR;
        return s >= LIFECYCLE.length - 1 ? 0 : s + 1;
      });
    }, s_delay(step));
    return () => clearTimeout(t);
  }, [step, mode, inView, reduce, pinned]);

  function s_delay(s: number) {
    return s === LIFECYCLE.length - 1 || s === ERROR ? STEP_MS * 2 : STEP_MS;
  }

  function switchMode(next: Mode) {
    setMode(next);
    setPinned(null);
    setStep(0);
  }

  const current = pinned ?? step;
  const onError = current === ERROR;
  const shown = onError ? null : LIFECYCLE[current];
  // With reduced motion every stage is lit; otherwise stages up to the packet.
  const lit = (i: number) => reduce || (!onError ? i <= current : i <= VALIDATE);
  const progress = reduce ? 1 : onError ? VALIDATE / (LIFECYCLE.length - 1) : current / (LIFECYCLE.length - 1);

  return (
    <section className="ba-section ba-section--alt" id="lifecycle">
      <div className="ba-container">
        <SectionHead
          title={
            <>
              Six hooks. <span className="ba-accent">One clear path.</span>
            </>
          }
          lede="Every request moves through the same stages in the same order. Hooks are plain functions you export. There is no middleware chain to untangle."
        />

        <Reveal className="mt-12">
          <div ref={ref} className="rounded-2xl border border-surface-border bg-surface-card p-5 shadow-ba-sm sm:p-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div role="tablist" aria-label="Request type" className="inline-flex rounded-full border border-surface-border bg-surface-secondary p-1">
                {(["valid", "invalid"] as Mode[]).map((m_) => (
                  <button
                    key={m_}
                    role="tab"
                    type="button"
                    aria-selected={mode === m_}
                    onClick={() => switchMode(m_)}
                    className={`rounded-full border-0 px-4 py-1.5 text-[13px] font-medium transition-colors ${
                      mode === m_ ? "bg-[var(--ba-card)] text-ink shadow-ba-sm" : "bg-transparent text-ink-muted hover:text-ink"
                    }`}
                  >
                    {m_ === "valid" ? "Valid request" : "Invalid body"}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[12px] text-ink-muted">
                {mode === "valid" ? "PATCH /api/users/:id  →  200 OK" : "PATCH /api/users/42  →  422"}
              </span>
            </div>

            {/* Rail: horizontal on desktop, vertical on small screens */}
            <ol className="relative m-0 grid list-none grid-cols-2 gap-2 p-0 md:grid-cols-7 md:gap-3">
              <span aria-hidden className="absolute left-[7%] right-[7%] top-[1.35rem] hidden h-px bg-[var(--ba-border-strong)] md:block" />
              <m.span
                aria-hidden
                className="absolute left-[7%] top-[1.35rem] hidden h-px origin-left bg-[var(--ba-brand)] md:block"
                style={{ width: "86%" }}
                animate={{ scaleX: progress }}
                initial={false}
                transition={{ duration: reduce ? 0 : 0.6, ease: [0.4, 0, 0.2, 1] }}
              />
              {LIFECYCLE.map((s, i) => (
                <li key={s.id} className="relative flex md:flex-col md:items-center">
                  <button
                    type="button"
                    onClick={() => setPinned(pinned === i ? null : i)}
                    aria-pressed={pinned === i}
                    className={`relative z-[1] flex h-10 w-full items-center justify-center gap-2 rounded-full border px-3 font-mono text-[12px] md:h-11 md:text-[12.5px] font-medium transition-all duration-300 md:w-auto md:min-w-[7.5rem] ${kindStyle(
                      s.kind,
                      lit(i)
                    )} ${current === i ? "scale-[1.04]" : ""}`}
                  >
                    <span className="opacity-50 md:hidden">{i + 1}</span>
                    {s.label}
                    {current === i && !reduce && (
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" aria-hidden />
                    )}
                  </button>
                  <span className="ml-3 hidden self-center text-[11px] text-ink-muted md:ml-0 md:mt-2 md:block">
                    {s.kind === "handler" ? "your code" : s.kind === "framework" ? "built in" : "hook"}
                  </span>
                </li>
              ))}
            </ol>

            {/* onError branch */}
            <div
              className={`mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-dashed px-4 py-3 transition-colors duration-300 ${
                onError
                  ? "border-[color-mix(in_srgb,var(--ba-err)_60%,transparent)] bg-[color-mix(in_srgb,var(--ba-err)_8%,transparent)]"
                  : "border-[var(--ba-border-strong)]"
              }`}
            >
              <CircleAlert size={16} className={onError ? "text-brand-err" : "text-ink-muted"} aria-hidden />
              <span className={`font-mono text-[12.5px] font-medium ${onError ? "text-brand-err" : "text-ink-secondary"}`}>onError</span>
              <span className="basis-full text-[13px] text-ink-muted sm:basis-auto">{ON_ERROR_DETAIL}</span>
            </div>

            {/* Detail for the current stage */}
            <div className="mt-6 min-h-[3.5rem] border-t border-surface-border pt-5" aria-live="polite">
              {reduce ? (
                <p className="m-0 text-[14.5px] text-ink-secondary">
                  Order: onRequest, transform, validate, beforeRoute, handler, afterRoute, mapResponse. A throw at any stage goes to onError.
                </p>
              ) : (
                <p className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[14.5px] text-ink-secondary">
                  <span className="font-mono text-[13px] font-medium text-ink">{onError ? "onError" : shown?.label}</span>
                  {onError
                    ? "Validation failed, so the handler never ran. The client gets a 422 that lists every problem."
                    : shown?.detail}
                </p>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <Link to="/docs/hooks/system" className="ba-link">
            How hooks work
            <ArrowRight size={15} aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
