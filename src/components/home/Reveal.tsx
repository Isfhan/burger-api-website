import React, { type ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li";
};

/**
 * Fades content up once when it scrolls into view (DESIGN.md section 7).
 * With reduced motion, or before hydration, the content is simply shown.
 */
export function Reveal({ children, delay = 0, className, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = m[as];
  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}

/** Section heading block: eyebrow, title, optional lede. */
export function SectionHead({
  eyebrow,
  title,
  lede,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <span className="ba-eyebrow mb-5">{eyebrow}</span>}
      <h2 className="ba-h2">{title}</h2>
      {lede && <p className={`ba-lede mt-5 ${center ? "mx-auto" : ""} max-w-2xl`}>{lede}</p>}
    </Reveal>
  );
}
