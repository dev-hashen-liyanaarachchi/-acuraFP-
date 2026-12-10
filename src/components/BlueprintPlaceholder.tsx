"use client";

import React from "react";
import { Compass } from "lucide-react";

interface BlueprintPlaceholderProps {
  title: string;
  subtitle?: string;
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Pure architectural vector frame shown when an editable Supabase `site_media`
 * slot does not yet have an uploaded image (zero mock/stock photos).
 */
export function BlueprintPlaceholder({
  title,
  subtitle = "Upload via acuraFP Admin Panel",
  variant = "light",
  className = "",
}: BlueprintPlaceholderProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center p-8 text-center relative overflow-hidden ${
        isDark
          ? "bg-[#0b1d33] bg-blueprint-grid text-white"
          : "bg-[#f8f7f4] bg-drafting-grid text-[#0b1d33]"
      } ${className}`}
    >
      {/* Subtle Architectural Floor-Plan Wireframe SVG */}
      <svg
        viewBox="0 0 220 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-44 h-28 mb-4 opacity-80"
        aria-hidden="true"
      >
        <rect
          x="14"
          y="16"
          width="192"
          height="108"
          stroke={isDark ? "#e7d19d" : "#0b1d33"}
          strokeWidth="2.2"
        />
        <line
          x1="92"
          y1="16"
          x2="92"
          y2="82"
          stroke={isDark ? "#e7d19d" : "#0b1d33"}
          strokeWidth="1.6"
        />
        <line
          x1="14"
          y1="72"
          x2="66"
          y2="72"
          stroke={isDark ? "#e7d19d" : "#0b1d33"}
          strokeWidth="1.6"
        />
        <line
          x1="148"
          y1="16"
          x2="148"
          y2="124"
          stroke={isDark ? "#e7d19d" : "#0b1d33"}
          strokeWidth="1.6"
        />
        <line
          x1="148"
          y1="68"
          x2="206"
          y2="68"
          stroke={isDark ? "#e7d19d" : "#0b1d33"}
          strokeWidth="1.6"
        />
        {/* Gold Door Swings & Dimension Accents */}
        <path
          d="M92 82C92 94 102 104 114 104V82"
          stroke="#c5a052"
          strokeWidth="1.5"
        />
        <path
          d="M66 72C66 60 76 50 88 50V72"
          stroke="#c5a052"
          strokeWidth="1.5"
        />
        <line
          x1="14"
          y1="7"
          x2="206"
          y2="7"
          stroke="#c5a052"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="14"
          y1="133"
          x2="206"
          y2="133"
          stroke="#c5a052"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      </svg>

      <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#c5a052] mb-1.5">
        <Compass className="w-3.5 h-3.5" />
        <span>acuraFP Live Studio</span>
      </div>
      <p
        className={`text-sm font-bold ${
          isDark ? "text-white" : "text-[#0b1d33]"
        }`}
      >
        {title}
      </p>
      <p
        className={`text-xs mt-1 ${
          isDark ? "text-[#9cb0c7]" : "text-[#5c6d82]"
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
}
