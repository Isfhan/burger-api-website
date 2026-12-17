import React from "react";
import { Star } from "lucide-react";
import { usePluginData } from "@docusaurus/useGlobalData";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import clsx from "clsx";

interface GitHubStarsProps {
  className?: string;
  showLabel?: boolean;
}

export function formatStars(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(n);
}

/**
 * Real star count, fetched at build time by plugins/github-stars. Returns
 * undefined when the fetch failed, so we never show a made-up number.
 */
export function useGitHubStars(): number | undefined {
  try {
    const data = usePluginData("github-stars-plugin") as { githubStars?: number } | undefined;
    return typeof data?.githubStars === "number" ? data.githubStars : undefined;
  } catch {
    return undefined;
  }
}

export function GitHubStars({ className, showLabel = true }: GitHubStarsProps) {
  const { siteConfig } = useDocusaurusContext();
  const stars = useGitHubStars();
  const githubUrl =
    (siteConfig.customFields as { githubUrl?: string })?.githubUrl || "https://github.com/isfhan/burger-api";

  return (
    <a
      href={githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-surface-card px-3 py-1.5 text-[13px] font-medium text-ink-secondary",
        "no-underline transition-colors duration-150 hover:border-surface-border-strong hover:text-ink hover:no-underline",
        className
      )}
      aria-label={stars === undefined ? "BurgerAPI on GitHub" : `${stars} GitHub stars`}
    >
      <Star size={14} className="text-brand-text" aria-hidden />
      {stars === undefined ? (
        <span>GitHub</span>
      ) : (
        <>
          <span className="tabular-nums">{formatStars(stars)}</span>
          {showLabel && <span className="text-ink-muted">stars</span>}
        </>
      )}
    </a>
  );
}
