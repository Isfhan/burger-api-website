import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import githubStarsPlugin from "./plugins/github-stars";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  projectName: "BurgerAPI",
  title: "BurgerAPI: AI-native. Bun-fast. Type-safe.",
  tagline:
    "AI-native. Bun-fast. Type-safe. A file-based API framework for Bun, built for you and your coding agent: AGENTS.md, agent skills, version-matched docs, typed validation and automatic OpenAPI.",
  favicon: "img/favicon.ico",

  headTags: [
    {
      tagName: "link",
      attributes: {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/img/apple-touch-icon.png",
      },
    },
    {
      tagName: "link",
      attributes: {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "/img/favicon-32x32.png",
      },
    },
    {
      tagName: "link",
      attributes: {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        href: "/img/favicon-16x16.png",
      },
    },
    {
      tagName: "link",
      attributes: {
        rel: "manifest",
        href: "/img/manifest.json",
      },
    },
  ],

  // Set the production url of your site here
  url: "https://burger-api.com",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  // organizationName: 'burger-api', // Usually your GitHub org/user name.
  // projectName: 'burger-api', // Usually your repo name.

  onBrokenLinks: "throw",

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  // Custom fields for the homepage
  customFields: {
    status: "Public Beta",
    license: "MIT License",
    bunVersion: "Bun 1.4.4+",
    frameworkVersion: "1.0.0-beta.5",
    cliVersion: "1.0.0-beta.7",
    getStartedUrl: "/docs/",
    githubUrl: "https://github.com/isfhan/burger-api",
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  plugins: [
    githubStarsPlugin,
    [
      "@docusaurus/plugin-client-redirects",
      {
        // Beta patch release posts were merged into the beta post.
        redirects: [
          {
            from: "/blog/burger-api-v1.0.0-beta.2-release",
            to: "/blog/burger-api-v1.0.0-beta-release",
          },
          {
            from: "/blog/cli-v1.0.0-beta.4-release",
            to: "/blog/burger-api-v1.0.0-beta-release",
          },
        ],
      },
    ],
  ],

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          editUrl: "https://github.com/isfhan/burger-api-website/tree/main/",
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          editUrl: "https://github.com/isfhan/burger-api-website/tree/main/",
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      /** @type {import("@easyops-cn/docusaurus-search-local").Options} */
      ({
        hashed: true,
        language: ["en"],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      }),
    ],
    [require.resolve("@docusaurus/theme-mermaid"), {}],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: "dark",
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    metadata: [
      {
        name: "description",
        content:
          "AI-native. Bun-fast. Type-safe. A file-based API framework for Bun, built for you and your coding agent: AGENTS.md, agent skills, version-matched docs, typed validation and automatic OpenAPI.",
      },
      {
        name: "keywords",
        content: "AI-native, AI agents, coding agents, AGENTS.md, agent skills, Bun.js, API, Framework, OpenAPI, Zod, TypeScript",
      },
      { name: "author", content: "Isfhan Ahmed" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { property: "og:title", content: "BurgerAPI: AI-native. Bun-fast. Type-safe." },
      {
        property: "og:description",
        content:
          "AI-native. Bun-fast. Type-safe. A file-based API framework for Bun, built for you and your coding agent: AGENTS.md, agent skills, version-matched docs, typed validation and automatic OpenAPI.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://burger-api.com" },
      { property: "og:image",
        content: "https://burger-api.com/img/og-image.svg",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "BurgerAPI: AI-native. Bun-fast. Type-safe." },
      {
        name: "twitter:description",
        content:
          "AI-native. Bun-fast. Type-safe. A file-based API framework for Bun, built for you and your coding agent: AGENTS.md, agent skills, version-matched docs, typed validation and automatic OpenAPI.",
      },
      {
        name: "twitter:image",
        content: "https://burger-api.com/img/og-image.svg",
      },
    ],
    navbar: {
      title: "BurgerAPI",
      logo: {
        alt: "BurgerAPI Logo",
        src: "img/logo.png",
      },
      items: [
        {
          type: "search",
          position: "left",
        },
        {
          type: "docSidebar",
          sidebarId: "tutorialSidebar",
          position: "right",
          label: "Docs",
        },
        {
          to: "/blog",
          label: "Blog",
          position: "right",
        },
        {
          href: "https://github.com/isfhan/burger-api",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    prism: {
      theme: prismThemes.vsLight,
      darkTheme: prismThemes.vsDark,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
