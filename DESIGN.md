# BurgerAPI website design system

Version 3.0. The source of truth for the homepage, the docs theme and the
blog. Tokens live in `src/css/custom.css`; Tailwind maps to the same CSS
variables in `tailwind.config.ts`.

## 0. Brief

BurgerAPI is an AI-native, file-based API framework for Bun. The message:
**AI writes the code. You can read it.** Every route is a folder of small
files with one job each, so a coding agent knows where code goes and a
person with little experience can review the result. The site must say
this in a few seconds and then let people read long technical pages
without effort.

- Mood: warm, bright, playful brand, precise product.
- Signature visuals:
  - **Exploded burger** (hero). Each layer is one file of a route folder
    (`route.ts`, `schema.ts`, `openapi.ts`, `hooks.ts`, `config.ts`, and the
    folder itself as the bottom bun). The top bun carries the mascot face.
  - **Folders become endpoints** (route explorer). A real project tree.
    Click a file and see its code and the live response. Every value on
    screen comes from a real run (see `CONTENT-AUDIT.md`).
- Two priorities:
  - Homepage: expressive and memorable, with large type, one strong product
    visual, and choreographed motion.
  - Docs: calm, fast and readable, with almost no motion.
- The mascot (`static/img/logo.png`) gives personality. The UI gives trust.
  The mascot image appears in the navbar, the hero chip, the final call to
  action and the footer. It is never cropped or recolored. The hero
  illustration is a separate drawing in the same palette.

## 1. Stack

Docusaurus 3 (classic preset), React 19, Tailwind 3 (preflight off, scoped to
`#__docusaurus`), `framer-motion` for interactive motion, CSS keyframes for
entrances, `lucide-react` icons. No other UI libraries.

## 2. Fonts

| Role | Family | Used on |
|---|---|---|
| Display | Bricolage Grotesque (variable) | homepage H1 and H2, docs h1 to h3, navbar title |
| UI and body | Geist (variable) | everything else |
| Code and labels | Geist Mono (variable) | code, terminals, file paths |

All self-hosted through `@fontsource-variable` (OFL). No Google Fonts
requests.

Type scale (homepage):

| Role | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Hero H1 | `clamp(2.6rem, 4.6vw, 4.4rem)`, `text-wrap: balance` | 700 | 1.0 | -0.04em |
| Section H2 | `clamp(2rem, 4vw, 3.25rem)` | 700 | 1.04 | -0.03em |
| Card title | 1.125rem | 600 | 1.3 | -0.015em |
| Lede | `clamp(1.05rem, 1.4vw, 1.25rem)` | 400 | 1.55 | -0.01em |
| Body | 1rem | 400 | 1.6 | 0 |

Accent words (`.ba-accent`, one to three words per headline) use the
orange to cheese gradient `--ba-accent-grad` as a text fill.

No section eyebrows or numbered labels ("01 / ..."). Headlines stand on
their own.

Docs: body 16.5px / 1.7, `h1` 2.5rem / 700 / -0.03em, `h2` 1.6rem / 650,
`h3` 1.2rem / 600, content max width 46rem.

## 3. Color tokens

Warm neutrals from the bun, a bright orange brand, and the burger colors
(lettuce, tomato, cheese) as supporting accents. Green and red also mark
HTTP status (2xx and 4xx).

```css
/* dark (default) */
--ba-bg: #0E0A06;          /* page */
--ba-bg-secondary: #160F09; /* alternate band, footer */
--ba-card: #1C140D;        /* cards, windows */
--ba-card-elevated: #241A11;
--ba-border: rgba(255, 236, 214, 0.09);
--ba-border-strong: rgba(255, 236, 214, 0.16);
--ba-text: #F6F2EB;        /* 17.7:1 on bg */
--ba-text-secondary: #CFC7BB; /* 11.8:1 */
--ba-text-muted: #9C9387;  /* 6.5:1 */
--ba-brand: #FF9F1C;       /* fills, focus, dots */
--ba-brand-text: #FFB23F;  /* links and orange text */
--ba-lettuce: #7BC74D;  --ba-tomato: #FF6B5E;  --ba-cheese: #FFC531;
--ba-accent-grad: linear-gradient(100deg, #FF7A1A, #FFB23F 50%, #FFD34D);
--ba-ok: #5BD08A;  --ba-err: #FF7A70;
--ba-code-bg: #100E0B;

/* light */
--ba-bg: #FFF8EE;          /* warm bun paper, not white */
--ba-bg-secondary: #FCEFDC;
--ba-card: #FFFFFF;
--ba-card-elevated: #FFFDF9;
--ba-border: rgba(60, 40, 20, 0.10);
--ba-border-strong: rgba(60, 40, 20, 0.18);
--ba-text: #1D1812;        /* 16.6:1 */
--ba-text-secondary: #4B4238; /* 9.3:1 */
--ba-text-muted: #6E6458;  /* 5.5:1 */
--ba-brand: #FF9F1C;       /* fills only, never text */
--ba-lettuce: #4E9A2F;  --ba-tomato: #D63B30;  --ba-cheese: #C98A00;
--ba-accent-grad: linear-gradient(100deg, #E8590C, #FF9F1C 55%, #E0A100);
--ba-brand-text: #A84B06;  /* links and orange text, 5.4:1 */
--ba-ok: #1F7A45;  --ba-err: #C2352B;
--ba-code-bg: #FFFFFF;
```

Rules:

- Orange text always uses `--ba-brand-text`. `--ba-brand` is for fills,
  focus rings, dots and the primary button (dark text `#1D1812` on it,
  9:1).
- Product windows (route explorer, terminal, code panels on the homepage)
  stay dark in both themes. Docs code blocks follow the theme.
- Hierarchy comes from the three text tokens. Burger colors mark meaning
  (lifecycle stage kinds, illustration layers), never body text.
- Selection: brand at 30% alpha.
- No purple or blue gradients, no neon. One warm ambient glow behind the
  hero illustration only.
- Code windows hide their scrollbars (`scrollbar-width: none`); content
  is sized to fit, and the route explorer has a fixed size for every file.

## 4. Surfaces

- One material: `.ba-glass` = `background: color-mix(in srgb, var(--ba-card) 72%, transparent)`, `backdrop-filter: blur(14px) saturate(1.2)`, 1px `--ba-border`, `inset 0 1px 0 rgba(255,255,255,.04)`. Used on the navbar when scrolled, chips and secondary buttons.
- Radii: pills for actions; 14px for windows and cards; 10px for docs code blocks; 8px for inline chips.
- Shadow (windows): dark `0 30px 80px -20px rgba(0,0,0,.7)`; light `0 1px 2px rgba(60,40,20,.06), 0 24px 60px -24px rgba(60,40,20,.25)`.
- Grain: an SVG noise layer at 0.05 opacity over the homepage hero only.
- Ambient light: one radial `rgba(255,166,43,.10)` ellipse behind the hero
  window, never "the visual".

## 5. Buttons

- Primary: pill, 44px high, padding 0 22px, 15px/600, `--ba-brand` fill,
  `#1D1812` text, `inset 0 1px 0 rgba(255,255,255,.35)`. Hover: lift 1px,
  brightness 1.05, shine sweep (`linear-gradient(115deg, transparent 30%, rgba(255,255,255,.45) 50%, transparent 70%)`, translateX -130% → 130%, 650ms).
- Secondary: pill, same size, `.ba-glass`, `--ba-text`.
- Install pill: mono 14px, `$` in `--ba-brand-text`, copy button inside
  (32px circle), "Copied" state for 1.6s.
- Focus: 2px `--ba-brand` outline, 3px offset, always visible.

## 6. Homepage

Order, one idea per section:

1. **Hero.** Two columns on desktop. Left: chip (mascot, version,
   "AI-native public beta"), H1 "AI writes the code. / You can *read it.*",
   lede, install pill, "Read the docs" and "GitHub" (with the real star
   count). Right: the exploded burger illustration. Stacked on mobile.
2. **Runtime strip.** "One app, five runtimes", then mono labels: Bun, Node.js, Cloudflare Workers, Deno,
   Vercel. Text only, no logos.
3. **Folders become endpoints.** The route explorer, fixed size
   (27rem high on desktop), auto-cycling until clicked.
4. **Request lifecycle.** Horizontal rail of the real stages. A dot travels
   the rail while the section is in view; each stage lights up and its one-line
   purpose shows below. Toggle "valid request / invalid request" sends the
   dot down the `onError` branch to a 422.
5. **Types from your schema.** `schema.ts` and `route.ts` side by side.
   Hovering a field highlights the same field in both files. Response
   panel toggles between the real 200 and the real 422 body.
6. **Built for AI. Easy to review.** The real tree of a new project
   with the agent files highlighted, the six local MCP tools, and the docs
   MCP command.
7. **In the box.** Asymmetric bento (7/5, 5/7 on a 12-column grid): OpenAPI
   and docs UI, WebSocket, plugins and providers, hooks from the ecosystem,
   pages, deploy targets.
8. **CLI.** Terminal with tabs (`create`, `dev`, `doctor`, `generate`),
   typed real output.
9. **Final call to action.** Mascot, "Start with one folder.", install pill,
   docs button. Then the footer.

Section rhythm: padding `clamp(5rem, 10vw, 8.5rem)` top and bottom,
container 76rem, gutters 20px mobile / 32px tablet / 48px desktop. Sections
alternate `--ba-bg` and `--ba-bg-secondary` with a 1px `--ba-border` hairline
between them.


## 7. Motion

Default easing `cubic-bezier(0.16, 1, 0.3, 1)`; state changes
`cubic-bezier(0.4, 0, 0.2, 1)`.

Hero entrance (CSS keyframes, rest state is visible if animation fails):

| Element | Delay | Duration | From → to |
|---|---|---|---|
| Chip | 0.10s | 0.9s | scale .9, opacity 0 → rest |
| H1 line 1 | 0.25s | 1.0s | translateY 100% inside overflow hidden → 0 |
| H1 line 2 | 0.40s | 1.0s | same |
| Accent word | 0.55s | 1.2s | blur 6px, opacity .4 → sharp |
| Lede | 0.60s | 1.0s | translateY 14px, opacity 0 → rest |
| Actions | 0.75s | 0.9s | translateY 16px, opacity 0 → rest |
| Burger illustration | 0.30s | 1.4s total | layers drop in, then spread apart with labels; hover highlights a layer |

Everything is done by 2.1s. Scroll reveals: once, 15% in view, y 24px,
0.7s, 0.08s stagger. Hovers 150 to 250ms. The lifecycle dot and the
terminal typing only run while their section is in view.

Not animated: backgrounds, the grain, docs navigation, sidebar, TOC.
`prefers-reduced-motion: reduce`: every entrance shows its final state, the
burger shows spread apart and still, the
lifecycle shows all stages lit with no travel, the terminal shows full
output at once.

## 8. Docs theme

- Navbar: 60px, glass once scrolled, logo 28px, links 14.5px/500.
- Sidebar: 14.5px, category labels 600, items 450, active item has a 2px
  brand bar on the left and `--ba-brand-text` text on a 8% brand tint.
- Breadcrumbs: 13px, muted, last item in text color (no pill).
- TOC: 13.5px, hairline left border, active item in brand text with a 2px
  bar.
- Code blocks: radius 10px, 1px border, title bar in mono 12.5px, copy
  button visible on hover and on touch. Custom Prism themes built from the
  tokens.
- Inline code: 0.875em, padding 0.15em 0.4em, radius 6px, tinted background,
  no border.
- Tables: full width, 14.5px, header row in `--ba-bg-secondary`, hairline
  rows, horizontal scroll on small screens.
- Admonitions: 3px left bar in the type color, tinted background, title in
  12.5px uppercase mono.
- Pagination: two cards with label and title, hover border in brand.

## 9. Responsive

| Element | < 640px | ≥ 768px | ≥ 1024px |
|---|---|---|---|
| Hero H1 | 2.6rem, balanced lines | 4rem | up to 4.4rem, one sentence per line |
| Hero illustration | below the text | below the text | right column |
| Hero actions | install pill full width, buttons in a row | row | row |
| Route explorer | file list as horizontal tabs above code, response below | tree left, code right, response below | tree, code, response in three columns |
| Lifecycle rail | vertical list | horizontal | horizontal |
| Bento | 1 column | 2 columns | 12-column asymmetric |
| Terminal | tabs scroll horizontally, 12.5px | 13.5px | 14px |

No horizontal scroll at 375px. Tap targets at least 44px.

## 10. Do not

- No fake testimonials, logos, usage numbers or star counts other than the
  real GitHub count.
- No benchmark numbers, no comparisons with other frameworks.
- No emoji as icons (the mascot image is the brand mark, not an emoji).
- No new UI libraries for one effect.
