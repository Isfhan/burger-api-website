import { RUNTIMES, RuntimeIcon } from "./runtimes";
import React, { type ReactNode } from "react";
import Link from "@docusaurus/Link";
import { ArrowRight, ArrowUpRight, Boxes, FileJson, Gauge, Plug, Radio, Rocket } from "lucide-react";
import { Code } from "./Code";
import { Reveal, SectionHead } from "./Reveal";

// Snippets typechecked against burger-api 1.0.0-beta.7 (CONTENT-AUDIT.md).
const OPENAPI_SNIPPET = `"/api/users/{id}": {
  "patch": {
    "parameters": [{ "name": "id", "in": "path",
      "schema": { "type": "string", "format": "uuid" } }],
    "requestBody": { "content": { "application/json": {
      "schema": { "properties": {
        "name": { "type": "string", "minLength": 2 } } } } } }
  }
}`;

const WS_SNIPPET = `// src/websocket/chat/ws.ts
import type { BurgerWS } from 'burger-api';

export function open(ws: BurgerWS) {
    ws.subscribe('chat');
}

export function message(
    ws: BurgerWS,
    message: string | Buffer,
) {
    ws.publish('chat', message.toString());
}`;

const PLUGIN_SNIPPET = `// src/plugins.ts
export default (burger: PluginRegistrar) => {
    burger.usePlugin(
        jwtAuth({ secret: process.env.JWT_SECRET! })
    );
};

// src/providers.ts
export default (burger: ProviderRegistrar) => {
    burger.provide('mailer', mailer);
};`;

const HOOKS = ["cors", "logger", "rate-limiter", "security-headers", "compression", "cache", "timeout", "body-size-limiter"];
const PLUGINS = ["jwt-auth", "api-key", "basic-auth", "session", "oidc", "env"];

function Cell({
  icon,
  title,
  body,
  href,
  className = "",
  children,
  delay = 0,
}: {
  icon: ReactNode;
  title: string;
  body: string;
  href: string;
  className?: string;
  children?: ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-card shadow-ba-sm transition-colors duration-200 hover:border-surface-border-strong ${className}`}>
      <div className="flex flex-col gap-2 p-6 pb-5">
        <div className="flex items-center justify-between">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--ba-brand-tint)] text-brand-text">{icon}</span>
          <Link
            to={href}
            aria-label={`${title} docs`}
            className="grid h-8 w-8 place-items-center rounded-full text-ink-muted transition-colors hover:bg-[var(--ba-brand-tint)] hover:text-brand-text"
          >
            <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
        <h3 className="m-0 mt-3 text-[1.125rem] font-semibold tracking-[-0.015em] text-ink">{title}</h3>
        <p className="m-0 text-[14.5px] leading-relaxed text-ink-muted">{body}</p>
      </div>
      {children && <div className="mt-auto min-w-0">{children}</div>}
    </Reveal>
  );
}

function Tags({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="m-0 flex list-none flex-wrap gap-2 p-0">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-surface-border bg-surface-secondary px-2.5 py-1 font-mono text-[12px] text-ink-secondary">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Bento() {
  return (
    <section className="ba-section" id="features">
      <div className="ba-container">
        <SectionHead
          title={
            <>
              Everything an API needs. <span className="ba-accent">Nothing to wire up.</span>
            </>
          }
        />

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-12">
          <Cell
            className="lg:col-span-7"
            icon={<FileJson size={18} />}
            title="OpenAPI from your schemas"
            body="An OpenAPI 3.1 spec at /openapi.json and interactive docs at /docs. Swagger UI by default, Scalar or Redoc with one line."
            href="/docs/api/openapi"
          >
            <div className="ba-window mx-6 mb-6 !rounded-xl">
              <div className="ba-window__bar !h-9">GET /openapi.json</div>
              <Code code={OPENAPI_SNIPPET} language="json" className="!text-[11.5px]" />
            </div>
          </Cell>

          <Cell
            className="lg:col-span-5"
            icon={<Radio size={18} />}
            title="WebSocket routes"
            body="A folder under src/websocket is a WebSocket endpoint. Export open, message and close."
            href="/docs/websocket/overview"
            delay={0.06}
          >
            <div className="ba-window mx-6 mb-6 !rounded-xl">
              <Code code={WS_SNIPPET} className="!text-[11.5px]" />
            </div>
          </Cell>

          <Cell
            className="lg:col-span-5"
            icon={<Plug size={18} />}
            title="Plugins and providers"
            body="Plugins add auth and other features. Providers share services such as a database or a mailer with every route."
            href="/docs/ecosystem/hooks-plugins"
          >
            <div className="ba-window mx-6 mb-6 !rounded-xl">
              <Code code={PLUGIN_SNIPPET} className="!text-[11.5px]" />
            </div>
          </Cell>

          <Cell
            className="lg:col-span-7"
            icon={<Boxes size={18} />}
            title="Official hooks and plugins"
            body="burger-api add copies them into your project. They are your code: read them, change them, keep them."
            href="/docs/ecosystem/introduction"
            delay={0.06}
          >
            <div className="flex flex-col gap-4 px-6 pb-6">
              <div className="ba-window !rounded-xl">
                <div className="flex flex-col gap-1.5 px-4 py-3 font-mono text-[11px] text-win-text sm:text-[12px]">
                  <span className="whitespace-nowrap">
                    <span className="text-[color:var(--ba-win-prompt)]">$</span> burger-api add cors logger <span className="text-[color:var(--ba-win-str)]">jwt-auth</span>
                  </span>
                  <span className="text-win-muted">Hooks go to ecosystem/hooks/, plugins to ecosystem/plugins/</span>
                </div>
              </div>
              <div>
                <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">8 hooks</div>
                <Tags items={HOOKS} label="Official hooks" />
              </div>
              <div>
                <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">6 plugins</div>
                <Tags items={PLUGINS} label="Official plugins" />
              </div>
            </div>
          </Cell>

          <Cell
            className="lg:col-span-6"
            icon={<Rocket size={18} />}
            title="One app, five runtimes"
            body="Bun first. The same app runs on Node.js, Cloudflare Workers, Deno and Vercel. Pick the target when you build."
            href="/docs/compatibility"
          >
            <div className="px-6 pb-6">
              <div className="ba-window !rounded-xl">
                <div className="whitespace-nowrap px-4 py-3 font-mono text-[11px] text-win-text sm:text-[12px]">
                  <span className="text-[color:var(--ba-win-prompt)]">$</span> burger-api build --target <span className="text-[color:var(--ba-win-str)]">cloudflare</span>
                </div>
              </div>
              <div className="mt-4">
                <ul aria-label="Build targets" className="m-0 grid list-none grid-cols-5 gap-2 p-0">
                  {RUNTIMES.map((r) => (
                    <li
                      key={r.target}
                      title={r.name}
                      className="flex min-w-0 flex-col items-center gap-2 rounded-xl border border-solid border-surface-border bg-surface-secondary px-1 py-2.5 text-center sm:py-3"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface-card shadow-ba-sm">
                        <RuntimeIcon path={r.icon.path} color={r.color} size={18} />
                      </span>
                      <span className="hidden w-full truncate text-[12px] font-medium leading-none text-ink sm:block">{r.short}</span>
                      <span className="sr-only sm:hidden">{r.name}</span>
                      <span className="hidden w-full truncate font-mono text-[10.5px] leading-none text-ink-muted sm:block">{r.target}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Cell>

          <Cell
            className="lg:col-span-6"
            icon={<Gauge size={18} />}
            title="Fast by design"
            body="At startup, each route becomes one compiled function. On Workers, the same steps run without the compile."
            href="/docs/performance/overview"
            delay={0.06}
          >
            <div className="flex flex-1 flex-col justify-between gap-5 px-6 pb-6">
              <div className="ba-window !rounded-xl p-4" aria-label="At startup, each route is compiled into one function">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-win-muted">At startup, per route</div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[12px]">
                  {["hooks", "validators", "handler"].map((t) => (
                    <span key={t} className="rounded-md border border-solid border-win-border px-2 py-1 text-win-text">
                      {t}
                    </span>
                  ))}
                  <ArrowRight size={14} className="text-[color:var(--ba-win-accent)]" aria-hidden />
                  <span className="rounded-md bg-[rgba(255,166,43,0.16)] px-2 py-1 font-semibold text-[color:var(--ba-win-accent)]">one function</span>
                </div>
                <div className="mt-3 font-mono text-[11px] text-win-muted">Each request runs it straight through. No extra lookups.</div>
              </div>
              <a
                href="https://github.com/isfhan/burger-api-benchmarks"
                target="_blank"
                rel="noopener noreferrer"
                className="ba-link text-[14px]"
              >
                See the benchmarks repository
                <ArrowUpRight size={14} aria-hidden />
              </a>
            </div>
          </Cell>
        </div>
      </div>
    </section>
  );
}
