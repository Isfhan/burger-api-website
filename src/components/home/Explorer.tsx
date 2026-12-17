import React from "react";
import { RouteExplorer } from "./RouteExplorer";
import { Reveal, SectionHead } from "./Reveal";

export function Explorer() {
  return (
    <section className="ba-section" id="explorer">
      <div className="ba-container">
        <SectionHead
          align="center"
          title={
            <>
              Folders become <span className="ba-accent">endpoints.</span>
            </>
          }
          lede="Ask for an endpoint in plain words. Your agent writes one small file in the right folder, and you see the real response it sends. No router setup, no registration, no guessing where things live."
        />
        <Reveal className="mx-auto mt-12 max-w-6xl">
          <RouteExplorer />
        </Reveal>
      </div>
    </section>
  );
}
