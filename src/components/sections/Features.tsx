import React from "react";
import {
  FolderTree,
  ShieldCheck,
  FileJson,
  Layers,
  Braces,
  Zap,
  Route,
  Radio,
  Puzzle,
  Cable,
  Globe,
  Bot,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section, SectionHeader } from "../ui";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Bot,
    title: "AI-Native",
    description:
      "New projects come with AGENTS.md and an agent skill. The package carries docs for its own version, and every docs page is also Markdown, so coding agents write code that matches your burger-api.",
  },
  {
    icon: FolderTree,
    title: "File-Based Routing",
    description:
      "Define routes with route.ts files. Dynamic segments use [param] and wildcards use [...], all declarative and convention-driven.",
  },
  {
    icon: Route,
    title: "Hybrid Router",
    description:
      "On Bun, serve() registers every route (static, :param, wildcard) as a per-method native Bun route. The fetch handler path (Cloudflare, Deno, Vercel, Node) uses a fast radix matcher.",
  },
  {
    icon: ShieldCheck,
    title: "Zod Validation",
    description:
      "Define schemas next to your routes. Validate params, query, headers, cookies, and body with full type inference and clear errors.",
  },
  {
    icon: Radio,
    title: "WebSocket",
    description:
      "File-based WebSocket routes under src/websocket/. Native support on Bun, Node.js, Cloudflare Workers, and Deno, with typed connections through ws.data and ws.services.",
  },
  {
    icon: Puzzle,
    title: "Plugins",
    description:
      "Register plugins in src/plugins.ts. Official packages cover jwt-auth, api-key, session, oidc, basic-auth, and env.",
  },
  {
    icon: Cable,
    title: "Providers",
    description:
      "Declare shared services in src/providers.ts. They become typed ctx.services in every handler and hook.",
  },
  {
    icon: FileJson,
    title: "Automatic OpenAPI",
    description:
      "OpenAPI 3.1 is generated from your routes and Zod schemas, so the specification always matches the code.",
  },
  {
    icon: Layers,
    title: "Lifecycle Hooks",
    description:
      "Six named hooks control every request: onRequest, transform, beforeRoute, afterRoute, mapResponse, and onError.",
  },
  {
    icon: Braces,
    title: "TypeScript First",
    description:
      "defineRoute(schema, handler) infers ctx.validated straight from your Zod schema, so there's no generic to write by hand.",
  },
  {
    icon: Zap,
    title: "Bun Native",
    description:
      "Built for Bun from the ground up. Use the runtime's HTTP server, router, and tooling without abstraction layers.",
  },
  {
    icon: Globe,
    title: "Deploy Anywhere",
    description:
      "burger-api build --target=cloudflare|deno|vercel|node generates the entry and platform config for you: WinterCG-compatible, no manual wiring.",
  },
];

export function Features() {
  return (
    <Section id="features" secondary>
      <SectionHeader
        eyebrow="Why BurgerAPI"
        title="Everything you need to ship APIs"
        subtitle="A focused toolkit for Bun backends, made for you and your coding agent: routing, validation, WebSocket, OpenAPI, and lifecycle hooks that work together out of the box."
      />
      <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-10 border-b border-surface-divider">
        {features.map((f) => (
          <div key={f.title} className="ba-menu-row">
            <f.icon size={20} strokeWidth={1.75} className="ba-menu-row__icon" aria-hidden />
            <div>
              <h3 className="text-card-title text-ink m-0 mb-1">{f.title}</h3>
              <p className="text-small text-ink-secondary m-0 leading-relaxed">
                {f.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
