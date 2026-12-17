import React from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { ArrowRight } from "lucide-react";
import { InstallCommand } from "./InstallCommand";
import { Reveal } from "./Reveal";

export function FinalCta() {
  const logo = useBaseUrl("/img/burger-logo.svg");
  return (
    <section className="ba-section relative overflow-hidden" id="start">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[56rem] -translate-x-1/2 rounded-[50%]"
        style={{ background: "radial-gradient(closest-side, rgba(255,166,43,0.12), transparent 70%)" }}
      />
      <div className="ba-container relative">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <img src={logo} alt="BurgerAPI logo" width={176} height={176} loading="lazy" decoding="async" className="mx-auto h-36 w-36 drop-shadow-[0_18px_30px_rgba(255,140,30,0.25)] sm:h-44 sm:w-44" />
          <h2 className="ba-h2 mt-6">
            Start with <span className="ba-accent">one folder.</span>
          </h2>
          <p className="ba-lede mt-5 max-w-xl">
            Create a project, open src/api, and add your first route. BurgerAPI is MIT licensed and in public beta. Your feedback shapes 1.0.
          </p>
          <div className="mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
            <InstallCommand className="w-full sm:w-auto" />
            <Link to="/docs/getting-started/installation" className="ba-btn ba-btn--primary w-full sm:w-auto">
              Get started
              <ArrowRight size={16} className="ba-arrow" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
