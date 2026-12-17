import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";

interface MascotImageProps {
  size?: number;
  className?: string;
  alt?: string;
  priority?: boolean;
}

/** The official BurgerAPI mascot. Never recolor, crop or redraw it. */
export function MascotImage({ size = 192, className, alt = "BurgerAPI mascot", priority = false }: MascotImageProps) {
  const src = useBaseUrl(size > 192 ? "/img/logo.png" : "/img/android-chrome-192x192.png");
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`object-contain ${className ?? ""}`}
    />
  );
}
