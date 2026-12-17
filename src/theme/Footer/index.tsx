import React from "react";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { ArrowUpRight } from "lucide-react";
import { MascotImage } from "../../components/ui/MascotImage";
import { GitHubStars } from "../../components/ui/GitHubStars";

type FooterLink = { label: string; to?: string; href?: string };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Docs",
    links: [
      { label: "Getting started", to: "/docs/" },
      { label: "Routing", to: "/docs/routing/file-based-routing" },
      { label: "Validation", to: "/docs/validation/zod" },
      { label: "Hooks", to: "/docs/hooks/system" },
      { label: "OpenAPI", to: "/docs/api/openapi" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "CLI", to: "/docs/cli/installation" },
      { label: "MCP servers", to: "/docs/ai-assistance/mcp" },
      { label: "Coding agents", to: "/docs/ai-assistance/ai-native" },
      { label: "Examples", to: "/docs/examples/basic-route" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "GitHub", href: "https://github.com/isfhan/burger-api" },
      { label: "Discussions", href: "https://github.com/isfhan/burger-api/discussions" },
      { label: "Issues", href: "https://github.com/isfhan/burger-api/issues" },
      { label: "Blog", to: "/blog" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "License", href: "https://github.com/isfhan/burger-api/blob/main/LICENSE" },
      { label: "Contributing", href: "https://github.com/isfhan/burger-api/blob/main/CONTRIBUTING.md" },
      { label: "Security", href: "https://github.com/isfhan/burger-api/blob/main/SECURITY.md" },
      { label: "Benchmarks", href: "https://github.com/isfhan/burger-api-benchmarks" },
    ],
  },
];

function FooterLinkItem({ link }: { link: FooterLink }) {
  const body = (
    <>
      {link.label}
      <ArrowUpRight size={13} aria-hidden />
    </>
  );
  return link.href ? (
    <a href={link.href} className="ba-footer__link" target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  ) : (
    <Link to={link.to!} className="ba-footer__link">
      {body}
    </Link>
  );
}

export default function Footer(): React.ReactElement {
  const { siteConfig } = useDocusaurusContext();
  const version = (siteConfig.customFields as { frameworkVersion?: string })?.frameworkVersion ?? "";

  return (
    <footer className="footer ba-footer">
      <div className="ba-container py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="max-w-xs">
            <Link to="/" className="inline-flex items-center gap-2 text-ink no-underline hover:no-underline" aria-label="BurgerAPI home">
              <MascotImage size={36} alt="" />
              <span className="text-[1.15rem] font-semibold tracking-[-0.025em]">BurgerAPI</span>
            </Link>
            <p className="m-0 mt-4 text-[14px] leading-relaxed text-ink-muted">
              A file-based API framework for Bun. Built for you and your coding agent.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-surface-border bg-surface-card px-2.5 py-1 font-mono text-[12px] text-ink-secondary">
                v{version}
              </span>
              <span className="rounded-full border border-surface-border bg-surface-card px-2.5 py-1 font-mono text-[12px] text-ink-secondary">
                MIT
              </span>
              <GitHubStars showLabel={false} className="!py-1 font-mono !text-[12px]" />
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="ba-footer__title">{col.title}</h2>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <FooterLinkItem link={l} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-surface-border pt-6 text-[13px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} BurgerAPI. MIT licensed.</span>
          <span className="font-mono text-[12px]">Made for Bun</span>
        </div>
      </div>
    </footer>
  );
}
