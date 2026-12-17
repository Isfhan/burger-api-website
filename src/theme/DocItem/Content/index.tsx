import React, { useState, type ReactNode } from "react";
import Content from "@theme-original/DocItem/Content";
import type ContentType from "@theme-original/DocItem/Content";
import type { WrapperProps } from "@docusaurus/types";
import Head from "@docusaurus/Head";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import { Check, Copy, FileText, ArrowUpRight, Sparkles } from "lucide-react";

type Props = WrapperProps<typeof ContentType>;

/** Markdown copy of a docs page (made by scripts/generate-llms.ts). */
function markdownPath(permalink: string): string {
  return permalink.endsWith("/") ? `${permalink}index.md` : `${permalink}.md`;
}

const buttonClass = "ba-page-action";

function PageActions(): ReactNode {
  const { metadata } = useDoc();
  const { siteConfig } = useDocusaurusContext();
  const [copied, setCopied] = useState(false);
  const mdPath = markdownPath(metadata.permalink);
  const mdUrl = `${siteConfig.url}${mdPath}`;
  const prompt = encodeURIComponent(
    `Read ${mdUrl} so I can ask questions about it.`
  );

  async function copyPage() {
    const res = await fetch(mdPath);
    if (!res.ok) return;
    await navigator.clipboard.writeText(await res.text());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="ba-page-actions" role="group" aria-label="Page actions">
      <Head>
        <link rel="alternate" type="text/markdown" href={mdUrl} />
      </Head>
      <button type="button" className={buttonClass} onClick={copyPage}>
        {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
        {copied ? "Copied" : "Copy page"}
      </button>
      <a className={buttonClass} href={mdPath} target="_blank" rel="noopener">
        <FileText size={14} aria-hidden />
        <span>
          <span className="ba-page-action__long">View as </span>Markdown
        </span>
      </a>
      <span className="ba-page-actions__sep" aria-hidden />
      <a
        className={buttonClass}
        href={`https://claude.ai/new?q=${prompt}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Sparkles size={14} aria-hidden />
        Open in Claude
        <ArrowUpRight size={13} className="ba-page-action__out" aria-hidden />
      </a>
      <a
        className={buttonClass}
        href={`https://chatgpt.com/?q=${prompt}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Sparkles size={14} aria-hidden />
        Open in ChatGPT
        <ArrowUpRight size={13} className="ba-page-action__out" aria-hidden />
      </a>
    </div>
  );
}

export default function ContentWrapper(props: Props): ReactNode {
  return (
    <>
      <PageActions />
      <Content {...props} />
    </>
  );
}
