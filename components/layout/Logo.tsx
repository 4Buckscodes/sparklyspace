import React from "react";
import Image from "next/image";

interface LogoProps {
  /** Height classes for the logo. Keep the primary lockup at least ~140px wide (h-10 or taller). */
  className?: string;
  /** Icon only (S and house). Use for tiny spaces; the full lockup is the default. */
  iconOnly?: boolean;
  /** White-and-gold version for dark/navy backgrounds. */
  lightText?: boolean;
  /** Load immediately. Use for the header logo; leave off for the footer. */
  priority?: boolean;
}

/**
 * Brand logo, from the Sparkly Space brand guide (v2). The wordmark is artwork:
 * always use these files, never retype the name beside the icon.
 * Files live in public/brand/.
 */
export default function Logo({ className = "h-10 w-auto", iconOnly = false, lightText = false, priority = false }: LogoProps) {
  const src = iconOnly
    ? lightText ? "/brand/logo-icon-reversed.png" : "/brand/logo-icon.png"
    : lightText ? "/brand/logo-reversed.png" : "/brand/logo-primary.png";
  const [width, height] = iconOnly ? [705, 736] : [2616, 736];

  return (
    <Image
      src={src}
      alt="Sparkly Space Cleaning Services"
      width={width}
      height={height}
      priority={priority}
      className={`select-none object-contain ${className}`}
    />
  );
}
