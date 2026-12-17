import React from "react";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { ArrowRight, Star } from "lucide-react";
import { GithubIcon } from "./icons";
import { InstallCommand } from "./InstallCommand";
import { BurgerStack } from "./BurgerStack";
import { formatStars, useGitHubStars } from "../ui/GitHubStars";

type Fields = { frameworkVersion?: string; githubUrl?: string };

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

// Each chip opens the page that explains it.
const AGENT_CHIPS = [
  { label: "AGENTS.md", to: "/docs/ai-assistance/ai-native", title: "Project rules your agent reads first" },
  { label: "Agent skills", to: "/docs/ai-assistance/agent-skills", title: "Teach your agent how BurgerAPI works" },
  { label: "MCP server", to: "/docs/ai-assistance/mcp", title: "Let your agent see and call your routes" },
  { label: "Docs in the package", to: "/docs/ai-assistance/ai-native#docs-for-your-installed-version", title: "Docs that match the version you installed" },
];

export function Hero() {
  const { siteConfig } = useDocusaurusContext();
  const f = siteConfig.customFields as Fields;
  const stars = useGitHubStars();
  const logo = useBaseUrl("/img/android-chrome-192x192.png");

  return (
    <header className="relative overflow-hidden pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-12rem] top-[-8rem] h-[48rem] w-[48rem] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(255,159,28,0.18), transparent 70%)" }}
      />
      <div className="ba-grain" aria-hidden />

      <div className="ba-container relative grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-6">
        <div className="flex flex-col items-start">
          <Link to="/blog/burger-api-v1.0.0-beta-release" className="ba-chip ba-in ba-in--scale" style={d(0.1)}>
            <img src={logo} alt="" width={22} height={22} className="h-[22px] w-[22px]" />
            <span className="ba-chip__tag">v{f.frameworkVersion}</span>
            AI-native public beta
            <ArrowRight size={14} aria-hidden />
          </Link>

          <h1 className="ba-h1 mt-7">
            <span className="ba-mask">
              <span style={d(0.25)}>AI writes the code.</span>
            </span>
            <span className="ba-mask">
              <span style={d(0.4)}>
                You can <span className="ba-accent">read it.</span>
              </span>
            </span>
          </h1>

          <p className="ba-lede ba-in mt-6 max-w-[36rem]" style={d(0.6)}>
            The <strong className="font-semibold text-ink">AI-native</strong> API framework for Bun. Describe the endpoint you
            want. Your coding agent writes it into small files with one job each, guided by the skills, docs and MCP tools
            BurgerAPI ships with. You review it in minutes.
          </p>

          <div className="ba-in mt-9 flex w-full flex-col gap-3 sm:w-auto" style={d(0.75)}>
            <InstallCommand className="w-full sm:w-auto" />
            <div className="flex w-full gap-3 sm:w-auto">
              <Link to="/docs/" className="ba-btn ba-btn--primary flex-1 sm:flex-none">
                Read the docs
                <ArrowRight size={16} className="ba-arrow" aria-hidden />
              </Link>
              <a
                href={f.githubUrl}
                className="ba-btn ba-btn--ghost flex-1 sm:flex-none"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={stars === undefined ? "BurgerAPI on GitHub" : `BurgerAPI on GitHub, ${stars} stars`}
              >
                <GithubIcon size={16} />
                {stars === undefined ? (
                  "GitHub"
                ) : (
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Star size={13} className="text-brand-text" aria-hidden />
                    {formatStars(stars)}
                  </span>
                )}
              </a>
            </div>
          </div>

          <ul className="ba-in m-0 mt-7 flex list-none flex-wrap gap-2 p-0" style={d(0.9)} aria-label="Built for coding agents">
            {AGENT_CHIPS.map((c) => (
              <li key={c.label}>
                <Link
                  to={c.to}
                  title={c.title}
                  className="inline-flex items-center gap-1.5 rounded-full border border-solid border-surface-border bg-surface-card px-3 py-1 font-mono text-[12px] text-ink-secondary !no-underline transition-colors hover:border-[color:var(--ba-brand)] hover:text-ink"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" aria-hidden />
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="ba-in relative mx-auto w-full max-w-[34rem] lg:max-w-none" style={d(0.3)}>
          <BurgerStack className="h-auto w-full xl:w-[122%] xl:max-w-none" />
        </div>
      </div>
    </header>
  );
}
