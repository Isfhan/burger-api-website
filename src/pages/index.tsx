import type { ReactNode } from "react";
import React from "react";
import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { LazyMotion, domAnimation } from "framer-motion";
import { Hero } from "../components/home/Hero";
import { RuntimeStrip } from "../components/home/RuntimeStrip";
import { Explorer } from "../components/home/Explorer";
import { Lifecycle } from "../components/home/Lifecycle";
import { TypeSafety } from "../components/home/TypeSafety";
import { OneType } from "../components/home/OneType";
import { Agents } from "../components/home/Agents";
import { Bento } from "../components/home/Bento";
import { CliTerminal } from "../components/home/CliTerminal";
import { FinalCta } from "../components/home/FinalCta";

type Fields = { frameworkVersion?: string; githubUrl?: string };

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const f = siteConfig.customFields as Fields;

  // Structured data for search engines (schema.org SoftwareSourceCode).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: "BurgerAPI",
    description: siteConfig.tagline,
    url: siteConfig.url,
    codeRepository: f.githubUrl,
    programmingLanguage: ["TypeScript", "JavaScript"],
    runtimePlatform: "Bun",
    license: "https://opensource.org/licenses/MIT",
    version: f.frameworkVersion,
  };

  return (
    <Layout
      title="AI-native API framework for Bun"
      description="BurgerAPI is an AI-native, file-based API framework for Bun. AI writes code you understand: every route is a folder of small files, with typed validation and OpenAPI docs built in."
    >
      <Head>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>
      <LazyMotion features={domAnimation} strict>
        <main className="ba-home">
          <Hero />
          <RuntimeStrip />
          <Explorer />
          <Lifecycle />
          <TypeSafety />
          <OneType />
          <Agents />
          <Bento />
          <CliTerminal />
          <FinalCta />
        </main>
      </LazyMotion>
    </Layout>
  );
}
