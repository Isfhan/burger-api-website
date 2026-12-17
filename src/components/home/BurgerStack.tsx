import React, { useEffect, useState } from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { m, useReducedMotion } from "framer-motion";

// The hero illustration: the BurgerAPI logo, drawn from its own layers. The
// bun halves are Bun; the filling is BurgerAPI's route files. The logo stays
// whole; labels point at each layer like a diagram.
// The layers come from static/img/burger-logo.svg, so the logo stays exact.
type Layer = {
  id: string;
  /** Hover group: both bun halves light up together. */
  group: string;
  /** Bun halves are the runtime; the filling is BurgerAPI. */
  bun?: boolean;
  file: string;
  role: string;
  /** Point on the layer's right edge where the leader line starts. */
  anchor: [number, number];
};

// The idea behind the logo: Bun, cut in half, with BurgerAPI as the filling.
const LAYERS: Layer[] = [
  { id: "L-top", group: "bun", bun: true, file: "Bun", role: "The runtime, top half", anchor: [842, 330] },
  { id: "L-lettuce", group: "schema", file: "Validation", role: "Typed input, checked for you", anchor: [878, 548] },
  { id: "L-tomato", group: "openapi", file: "OpenAPI docs", role: "Generated from your routes", anchor: [860, 600] },
  { id: "L-cheese", group: "hooks", file: "Lifecycle hooks", role: "Before and after each request", anchor: [872, 652] },
  { id: "L-patty", group: "route", file: "File routing", role: "Folders become endpoints", anchor: [858, 715] },
  { id: "L-bot", group: "bun", bun: true, file: "Bun", role: "Bottom half, still Bun", anchor: [846, 815] },
];

// Labels sit in an even column, whatever the layer heights are.
const LABEL_TOP = 175;
const LABEL_STEP = 140;
const labelY = (i: number) => LABEL_TOP + i * LABEL_STEP;

export function BurgerStack({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const logo = useBaseUrl("/img/burger-logo.svg");
  const [landed, setLanded] = useState(!!reduce);
  const [hover, setHover] = useState<string | null>(null);

  // Labels appear once the burger has assembled.
  useEffect(() => {
    if (reduce) return setLanded(true);
    const t = setTimeout(() => setLanded(true), 1500);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <svg viewBox="90 95 1490 840" className={className} role="img" aria-labelledby="bs-title bs-desc">
      <title id="bs-title">The BurgerAPI logo: Bun cut in half, with BurgerAPI as the filling</title>
      <desc id="bs-desc">
        The top and bottom buns are Bun, the runtime. The filling is BurgerAPI: validation, OpenAPI docs, lifecycle
        hooks and file routing.
      </desc>

      <defs>
        <radialGradient id="bs-shadow">
          <stop offset="0" stopColor="#000" stopOpacity="0.3" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* shadow, breathes with the float */}
      <m.ellipse
        cx="500"
        cy="925"
        rx="360"
        ry="24"
        fill="url(#bs-shadow)"
        animate={reduce ? undefined : { scaleX: [1, 0.92, 1], opacity: [1, 0.75, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "500px 925px" }}
      />

      {/* the burger: assembles, then floats gently */}
      <m.g
        animate={reduce ? undefined : { y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
      >
        {[...LAYERS].reverse().map((l) => {
          const i = LAYERS.indexOf(l);
          const dim = hover !== null && hover !== l.group;
          return (
            <m.g
              key={l.id}
              onMouseEnter={() => setHover(l.group)}
              onMouseLeave={() => setHover(null)}
              initial={reduce ? false : { y: -360, opacity: 0 }}
              animate={{ y: 0, opacity: dim ? 0.28 : 1 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      y: { type: "spring", stiffness: 220, damping: 20, delay: 0.2 + (LAYERS.length - 1 - i) * 0.12 },
                      opacity: landed ? { duration: 0.25 } : { duration: 0.3, delay: 0.2 + (LAYERS.length - 1 - i) * 0.12 },
                    }
              }
            >
              <use href={`${logo}#${l.id}`} />
            </m.g>
          );
        })}
      </m.g>

      {/* the filling is BurgerAPI */}
      <m.g
        initial={false}
        animate={{ opacity: landed ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.6 }}
        aria-hidden
      >
        <path
          d={`M1462 ${labelY(1) - 42} h18 V${labelY(4) + 46} h-18`}
          fill="none"
          stroke="var(--ba-brand)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <text
          transform={`translate(1520 ${(labelY(1) + labelY(4)) / 2}) rotate(90)`}
          textAnchor="middle"
          style={{ fontFamily: "var(--ba-font-display)", fontSize: 36, fontWeight: 700, fill: "var(--ba-brand-text)" }}
        >
          BurgerAPI
        </text>
      </m.g>

      {/* diagram labels */}
      {LAYERS.map((l, i) => {
        const y = labelY(i);
        const [ax, ay] = l.anchor;
        const active = hover === l.group;
        const color = active ? "var(--ba-brand)" : "color-mix(in srgb, var(--ba-text-muted) 70%, transparent)";
        return (
          <m.g
            key={l.id}
            onMouseEnter={() => setHover(l.group)}
            onMouseLeave={() => setHover(null)}
            initial={false}
            animate={{ opacity: landed ? (hover && !active ? 0.45 : 1) : 0 }}
            transition={{ duration: reduce ? 0 : 0.45, delay: reduce || hover ? 0 : 0.08 * i }}
            style={{ cursor: "default" }}
          >
            <m.path
              d={`M${ax} ${ay} L930 ${ay} L962 ${y} L995 ${y}`}
              fill="none"
              stroke={color}
              strokeWidth={active ? 3.5 : 2.5}
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: landed ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.08 * i, ease: [0.16, 1, 0.3, 1] }}
            />
            <circle cx={ax} cy={ay} r={active ? 9 : 7} fill={active ? "var(--ba-brand)" : "var(--ba-bg)"} stroke={color} strokeWidth="3" />
            <text
              x="1012"
              y={y - 2}
              style={{
                fontFamily: "var(--ba-font-display)",
                fontSize: l.bun ? 44 : 40,
                fontWeight: l.bun ? 700 : 600,
                fill: active ? "var(--ba-brand-text)" : "var(--ba-text)",
              }}
            >
              {l.file}
            </text>
            <text x="1012" y={y + 38} style={{ fontSize: 29, fill: "var(--ba-text-muted)" }}>
              {l.role}
            </text>
          </m.g>
        );
      })}
    </svg>
  );
}
