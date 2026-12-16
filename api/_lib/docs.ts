/**
 * The docs index for the MCP endpoint, read from static/llms-full.txt (every
 * docs page as Markdown, written by scripts/generate-llms.ts and committed).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const SITE_URL = "https://burger-api.com";

export interface DocPage {
  url: string;
  /** Normalized path, e.g. /docs/quick-start (the index page is /docs). */
  path: string;
  title: string;
  markdown: string;
  sections: { heading: string; text: string; lower: string }[];
  lowerMarkdown: string;
  titleTerms: Set<string>;
  headingTerms: Set<string>;
  /** Term counts over the whole page. */
  terms: Map<string, number>;
}

/** Pages plus lookups built once per function instance. */
export interface DocsIndex {
  pages: DocPage[];
  byPath: Map<string, DocPage>;
  /** In how many pages each term appears. */
  pageCount: Map<string, number>;
}

export interface SearchHit {
  page: DocPage;
  section: string;
  snippet: string;
}

const BLOCK = /^---\r?\nurl: '([^']+)'\r?\n---\r?\n/m;
const STOP = new Set(["the", "and", "for", "how", "what", "with", "use", "can", "does", "are", "you", "your", "from", "into", "this", "that", "not"]);

function tokenize(text: string): string[] {
  const out: string[] = [];
  for (const word of text.toLowerCase().match(/[a-z0-9_]+/g) ?? []) {
    if (word.length >= 2 && !STOP.has(word)) out.push(word);
  }
  return out;
}

/** /docs/x, https://burger-api.com/docs/x.md, docs/x/ and x all become /docs/x. */
export function normalizePath(input: string): string {
  let path = input.trim();
  if (/^https?:\/\//i.test(path)) {
    try {
      path = new URL(path).pathname;
    } catch {
      return path;
    }
  }
  path = path.split(/[?#]/)[0]!.replace(/\/+$/, "").replace(/\.md$/, "").replace(/\/index$/, "");
  if (!path.startsWith("/")) path = `/${path}`;
  if (!/^\/docs(\/|$)/.test(path)) path = `/docs${path === "/" ? "" : path}`;
  return path;
}

export function parseDocs(fullText: string): DocPage[] {
  const parts = fullText.split(BLOCK);
  const pages: DocPage[] = [];
  for (let i = 1; i < parts.length; i += 2) {
    const url = parts[i]!;
    const markdown = parts[i + 1]!.trim();
    const title = markdown.match(/^# (.+)$/m)?.[1]?.trim() ?? url;
    const sections: DocPage["sections"] = [];
    let heading = "";
    let lines: string[] = [];
    const flush = () => {
      const text = lines.join("\n").trim();
      if (text) sections.push({ heading, text, lower: text.toLowerCase() });
    };
    for (const line of markdown.split(/\r?\n/)) {
      const match = line.match(/^#{2,3} (.+)$/);
      if (match) {
        flush();
        heading = match[1]!.trim();
        lines = [];
      } else if (!line.startsWith("# ")) {
        lines.push(line);
      }
    }
    flush();
    const terms = new Map<string, number>();
    for (const term of tokenize(markdown)) terms.set(term, (terms.get(term) ?? 0) + 1);
    pages.push({
      url,
      path: normalizePath(url),
      title,
      markdown,
      sections,
      lowerMarkdown: markdown.toLowerCase(),
      titleTerms: new Set(tokenize(title)),
      headingTerms: new Set(tokenize(sections.map((s) => s.heading).join(" "))),
      terms,
    });
  }
  return pages;
}

export function buildIndex(pages: DocPage[]): DocsIndex {
  const pageCount = new Map<string, number>();
  for (const page of pages) {
    for (const term of page.terms.keys()) pageCount.set(term, (pageCount.get(term) ?? 0) + 1);
  }
  return { pages, byPath: new Map(pages.map((page) => [page.path, page])), pageCount };
}

let cached: DocsIndex | undefined;

/** The docs from static/llms-full.txt, read and indexed once per function instance. */
export function loadDocs(): DocsIndex {
  cached ??= buildIndex(parseDocs(readFileSync(join(process.cwd(), "static", "llms-full.txt"), "utf8")));
  return cached;
}

function snippetOf(text: string, terms: string[]): string {
  const lower = text.toLowerCase();
  let at = -1;
  for (const term of terms) {
    const i = lower.indexOf(term);
    if (i !== -1 && (at === -1 || i < at)) at = i;
  }
  const start = Math.max(0, at - 80);
  const raw = text.slice(start, start + 280).replace(/\s+/g, " ").trim();
  return `${start > 0 ? "..." : ""}${raw}${start + 280 < text.length ? "..." : ""}`;
}

/** Ranks pages by query terms: title and headings count most, rare terms more than common ones. */
export function searchDocs({ pages, pageCount }: DocsIndex, query: string, limit: number): SearchHit[] {
  const terms = [...new Set(tokenize(query))];
  if (terms.length === 0) return [];
  const phrase = query.trim().toLowerCase();
  const scored: { page: DocPage; score: number }[] = [];
  for (const page of pages) {
    let score = 0;
    for (const term of terms) {
      const count = page.terms.get(term) ?? 0;
      if (count === 0) continue;
      const idf = Math.log(1 + pages.length / pageCount.get(term)!);
      score += idf * (Math.min(count, 10) + (page.titleTerms.has(term) ? 8 : 0) + (page.headingTerms.has(term) ? 3 : 0));
    }
    if (score > 0 && phrase.length > 3 && page.lowerMarkdown.includes(phrase)) score *= 1.5;
    if (score > 0) scored.push({ page, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(({ page }) => {
    let best = page.sections[0] ?? { heading: "", text: page.markdown, lower: page.lowerMarkdown };
    let bestHits = -1;
    for (const section of page.sections) {
      let hits = 0;
      for (const term of terms) if (section.lower.includes(term) || section.heading.toLowerCase().includes(term)) hits++;
      if (hits > bestHits) {
        best = section;
        bestHits = hits;
      }
    }
    return { page, section: best.heading, snippet: snippetOf(best.text, terms) };
  });
}
