# BurgerAPI website design system

Version 3.1. The source of truth for the homepage, the docs theme and the
blog. Tokens live in `src/css/custom.css`; Tailwind maps to the same CSS
variables in `tailwind.config.ts`.

## 0. Brief

BurgerAPI is an AI-native, file-based API framework for Bun. The message:
**AI writes code you understand.** Every route is a folder of small
files with one job each, so a coding agent knows where code goes and a
person with little experience can understand it. The site must say
this in a few seconds and then let people read long technical pages
without effort.

- Mood: clean neutral surfaces, a bright orange brand, playful logo, precise product.
- Signature visuals:
  - **Burger diagram** (hero). The real logo (`static/img/burger-logo.svg`),
    kept whole, never exploded. The layers drop in and assemble, then the
    logo floats gently. Leader lines label each layer: the top and bottom
    buns are **Bun** (the runtime, cut in half), and the filling is
    **BurgerAPI**, grouped by an orange bracket: Validation (lettuce),
    OpenAPI docs (tomato), Lifecycle hooks (cheese), File routing (patty).
    Hovering a label dims the other layers. Labels name features, not files.
  - **Folders become endpoints** (route explorer). A real project tree with
    three parts on the right: **Your prompt** (typed at 32ms per character
    with an orange caret), an agent status line ("Writing" then "Wrote"),
    and a separate **Live response** panel. A demo cursor (orange arrow with
    a "You" tag, so it never looks like the system cursor) clicks a file,
    then Send. Once a visitor clicks a file, the demo cursor goes away.
    Every value on screen comes from a real run (see `CONTENT-AUDIT.md`).
    The window has a fixed size; every response, including the long 422,
    must fit without scrolling.
- Two priorities:
  - Homepage: expressive and memorable, with large type, one strong product
    visual, and choreographed motion.
  - Docs: calm, fast and readable, with almost no motion.
- The mascot (`static/img/logo.png`) gives personality. The UI gives trust.
  The mascot image appears in the navbar, the hero chip and the footer. The
  final call to action uses the SVG logo at 176px. Never crop or recolor
  either.

## 1. Stack

Docusaurus 3 (classic preset), React 19, Tailwind 3 (preflight off, scoped to
`#__docusaurus`), `framer-motion` for interactive motion, CSS keyframes for
entrances, `lucide-react` icons, `simple-icons` for the runtime brand
marks. No other UI libraries.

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
| Section H2 | `clamp(2rem, 4vw, 3.25rem)`, `text-wrap: balance` | 700 | 1.04 | -0.03em |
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

Neutral surfaces (pure white in light, charcoal in dark, no warm or brown
tint), a bright orange brand, and the burger colors (lettuce, tomato,
cheese) as supporting accents. Green and red also mark HTTP status (2xx and
4xx).

```css
/* light (:root) */
--ba-bg: #FFFFFF;
--ba-bg-secondary: #F7F7F8;   /* alternate band, footer */
--ba-card: #FFFFFF;  --ba-card-elevated: #FFFFFF;
--ba-border: rgba(16, 16, 24, 0.10);
--ba-border-strong: rgba(16, 16, 24, 0.18);
--ba-text: #0A0A0C;  --ba-text-secondary: #3F3F46;  --ba-text-muted: #64646D;
--ba-brand: #FF9F1C;          /* fills only, never text */
--ba-brand-text: #C2410C;     /* links and orange text */
--ba-lettuce: #4E9A2F;  --ba-tomato: #D63B30;  --ba-cheese: #C98A00;
--ba-accent-grad: linear-gradient(100deg, #E8590C, #FF9F1C 55%, #E0A100);
--ba-ok: #1F7A45;  --ba-err: #C2352B;
--ba-code-bg: #FFFFFF;

/* dark */
--ba-bg: #09090B;
--ba-bg-secondary: #0F0F12;
--ba-card: #141417;  --ba-card-elevated: #1B1B1F;
--ba-border: rgba(255, 255, 255, 0.09);
--ba-border-strong: rgba(255, 255, 255, 0.16);
--ba-text: #FAFAFA;  --ba-text-secondary: #C8C8CE;  --ba-text-muted: #8F8F98;
--ba-brand: #FF9F1C;          /* fills, focus, dots */
--ba-brand-text: #FFB23F;     /* links and orange text */
--ba-lettuce: #7BC74D;  --ba-tomato: #FF6B5E;  --ba-cheese: #FFC531;
--ba-accent-grad: linear-gradient(100deg, #FF7A1A, #FFB23F 50%, #FFD34D);
--ba-ok: #5BD08A;  --ba-err: #FF7A70;
--ba-code-bg: #0C0C0E;

/* product windows follow the theme (light / dark) */
--ba-win-bg: #FCFCFD / #0C0C0E;  --ba-win-bar: #F4F4F5 / #131316;
--ba-win-border: rgba(16,16,24,.10) / rgba(255,255,255,.10);
--ba-win-text: #18181B / #ECECEF;  --ba-win-muted: #6B6B75 / #8F8F98;
/* plus window accents: --ba-win-accent, -prompt, -ok, -err, -str, -cyan,
   -tint, -tint-strong, -inset, -lineno. Never hardcode a dark-only colour
   inside a window. */
```

Translucent overlays use `rgba(16,16,24,…)` in light and
`rgba(255,255,255,…)` in dark. Never a brown-tinted rgba.

Rules:

- Orange text always uses `--ba-brand-text`. `--ba-brand` is for fills,
  focus rings, dots and the primary button (dark text `#0A0A0C` on it,
  9:1).
- Product windows (route explorer, terminal, code panels on the homepage)
  follow the theme, like docs code blocks. Homepage code uses
  `burgerLight` or `burgerDark` from `src/prism/burgerThemes.ts`.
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
- Shadow (windows): dark `0 30px 80px -20px rgba(0,0,0,.7)`; light `0 1px 2px rgba(16,16,24,.06), 0 24px 60px -24px rgba(16,16,24,.25)`.
- Grain: an SVG noise layer at 0.05 opacity over the homepage hero only.
- Ambient light: one radial `rgba(255,166,43,.10)` ellipse behind the hero
  window, never "the visual".

## 5. Buttons

- Primary: pill, 44px high, padding 0 22px, 15px/600, `--ba-brand` fill,
  `#0A0A0C` text, `inset 0 1px 0 rgba(255,255,255,.35)`. Hover: lift 1px,
  brightness 1.05, shine sweep (`linear-gradient(115deg, transparent 30%, rgba(255,255,255,.45) 50%, transparent 70%)`, translateX -130% → 130%, 650ms).
- Secondary: pill, same size, `.ba-glass`, `--ba-text`.
- Install pill: mono 14px, `$` in `--ba-brand-text`, copy button inside
  (32px circle), "Copied" state for 1.6s.
- Focus: 2px `--ba-brand` outline, 3px offset, always visible.

## 6. Homepage

Order, one idea per section:

1. **Hero.** Two columns on desktop. Left: chip (mascot, version,
   "AI-native public beta"), H1 "AI writes code / you *understand.*",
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
6. **Your frontend knows your API.** OneType: the schema and the
   `generate client` command on the left, the frontend call on the right.
   A button adds a typing mistake and shows the real TypeScript error.
7. **Built for AI. Clear to you.** The real tree of a new project
   with the agent files highlighted, the six local MCP tools, and the docs
   MCP command.
8. **In the box.** Asymmetric bento (7/5, 5/7, 7/5, 12 on a 12-column grid):
   OpenAPI and docs UI, WebSocket, streaming, official hooks and plugins,
   deploy targets, plugins and providers, speed.
9. **CLI.** Terminal with tabs (`create`, `dev`, `doctor`, `add`, `generate`, `client`),
   typed real output.
10. **Final call to action.** Mascot, "Start with one folder.", install pill,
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
