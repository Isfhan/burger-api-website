import React from "react";
import Link from "@docusaurus/Link";
import Heading from "@theme/Heading";
import { ArrowRight, Search } from "lucide-react";
import { MascotImage } from "../../../components/ui/MascotImage";

export default function NotFoundContent(): React.ReactElement {
  return (
    <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/4 h-[28rem] w-[48rem] -translate-x-1/2 rounded-[50%]"
        style={{ background: "radial-gradient(closest-side, rgba(255,166,43,0.12), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-lg px-5 text-center">
        <MascotImage size={112} className="mx-auto mb-6" />
        <span className="ba-chip">Error 404</span>
        <Heading as="h1" className="ba-h2 mt-4">
          This page got lost <span className="ba-accent">in the kitchen.</span>
        </Heading>
        <p className="ba-lede mx-auto mt-5 max-w-md">
          The page does not exist or has moved. Try the docs, or search from the bar at the top.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/docs/" className="ba-btn ba-btn--primary">
            Read the docs
            <ArrowRight size={16} className="ba-arrow" aria-hidden />
          </Link>
          <Link to="/" className="ba-btn ba-btn--ghost">
            Home
          </Link>
        </div>
        <p className="m-0 mt-8 inline-flex items-center gap-1.5 text-[14px] text-ink-muted">
          <Search size={14} aria-hidden />
          Press Ctrl K to search the docs.
        </p>
      </div>
    </main>
  );
}
