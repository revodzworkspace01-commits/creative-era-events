import React from "react";

interface CreativeEraLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Clean vector wordmark for CreativeEra.
 * Pure SVG geometry — zero raster watermarks or corner artifacts.
 */
export function CreativeEraLogo({
  size = "sm",
  className = "",
}: CreativeEraLogoProps) {
  const heightClass =
    size === "lg"
      ? "h-10 sm:h-12 w-auto"
      : size === "md"
      ? "h-7 sm:h-8 w-auto"
      : "h-5 sm:h-6 w-auto";

  return (
    <svg
      viewBox="0 0 360 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="CreativeEra"
      className={`${heightClass} ${className}`}
    >
      {/* Square orange-gold terminal accent on the 'C' */}
      <rect x="4" y="13" width="9" height="9" fill="#E58A2B" />

      {/* Open geometric 'C' */}
      <path
        d="M36 22.5C33.4 18.8 29.3 16.6 24.4 16.6C16.2 16.6 10.3 22.8 10.3 32C10.3 41.2 16.2 47.4 24.4 47.4C29.4 47.4 33.5 45.1 36.1 41.3"
        stroke="#F4F4F5"
        strokeWidth="6.2"
        strokeLinecap="butt"
      />

      {/* 'reativeEra' in a single text element for exact native kerning */}
      <text
        x="41"
        y="46"
        fill="#F4F4F5"
        fontFamily="var(--font-display), 'Space Grotesk', system-ui, sans-serif"
        fontSize="43"
        fontWeight="700"
        letterSpacing="-1.4"
      >
        reative<tspan fill="#E58A2B">Era</tspan>
      </text>

      {/* Orange dot override for the 'i' in Creative */}
      <circle cx="142.5" cy="14.5" r="3.8" fill="#E58A2B" />
    </svg>
  );
}
