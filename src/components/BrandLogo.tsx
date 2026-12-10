"use client";

import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark" | "badge";
  showTagline?: boolean;
  className?: string;
}

/**
 * Architectural vector mark faithful to the uploaded acuraFP logo
 * (house cross-section with floor plan walls, door swings & gold roof rafters),
 * plus badge option showcasing the original logo image cleanly.
 */
export function BrandLogo({
  variant = "light",
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const isDarkBg = variant === "dark";
  const wallColor = isDarkBg ? "#F8F7F4" : "#0B1D33";
  const goldColor = "#C5A052";

  if (variant === "badge") {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-2xl bg-white p-3 shadow-sm border border-[#e5e2da] ${className}`}
      >
        <img
          src="/logo.jpg"
          alt="acuraFP — Every Space Tells a Story. We Draw It."
          className="h-28 w-auto object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Architectural House Floor-Plan Mark */}
      <svg
        width="44"
        height="44"
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Pitched Roof */}
        <path
          d="M10 38L40 12L70 38"
          stroke={wallColor}
          strokeWidth="4.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Gold Roof Framing Lines */}
        <path
          d="M40 15V41M40 20L22 36M40 20L58 36"
          stroke={goldColor}
          strokeWidth="1.8"
        />
        {/* Outer Building Shell */}
        <path
          d="M18 35V68H35.5M44.5 68H62V35"
          stroke={wallColor}
          strokeWidth="3.8"
          strokeLinecap="square"
        />
        {/* Top Floor Ceiling Line */}
        <path d="M18 35H34M46 35H62" stroke={wallColor} strokeWidth="2.4" />
        {/* Interior Rooms & Partition Walls */}
        <path
          d="M34 35V46M46 35V46M18 51H34M46 51H62M34 59V68M46 59V68"
          stroke={wallColor}
          strokeWidth="2.4"
        />
        {/* Subtle Gold Window Highlights on Left & Right Walls */}
        <path
          d="M18 41V47M18 55V62M62 41V47M62 55V62"
          stroke={goldColor}
          strokeWidth="3.8"
        />
        {/* Architectural Door Swings (Interior) */}
        <path
          d="M34 46C29.5 46 27 48.2 27 51H34"
          stroke={wallColor}
          strokeWidth="1.4"
        />
        <path
          d="M46 46C50.5 46 53 48.2 53 51H46"
          stroke={wallColor}
          strokeWidth="1.4"
        />
        <path
          d="M34 59C29.5 59 27 56.8 27 54H34"
          stroke={wallColor}
          strokeWidth="1.4"
        />
        <path
          d="M46 59C50.5 59 53 56.8 53 54H46"
          stroke={wallColor}
          strokeWidth="1.4"
        />
        {/* Gold Front Entrance Door Swing */}
        <path
          d="M35.5 68V60.5C39.8 60.5 43.2 63.7 43.5 68"
          stroke={goldColor}
          strokeWidth="1.9"
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline tracking-tight text-[24px] font-bold">
          <span style={{ color: wallColor }}>acura</span>
          <span className="text-gold-gradient font-extrabold ml-[1px]">FP</span>
        </div>
        {showTagline && (
          <span
            className={`mt-1 text-[8.5px] font-medium uppercase tracking-[0.18em] ${
              isDarkBg ? "text-[#b6c2d1]" : "text-[#5c6d82]"
            }`}
          >
            Every Space Tells a Story. We Draw It.
          </span>
        )}
      </div>
    </div>
  );
}
