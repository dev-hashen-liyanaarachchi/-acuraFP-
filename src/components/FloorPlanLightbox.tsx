"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  ZoomIn,
  ZoomOut,
  MapPin,
  Layers,
  Maximize2,
  ArrowUpRight,
} from "lucide-react";
import type { FloorPlanItem } from "@/lib/types";
import { AppLink } from "./AppLink";

interface FloorPlanLightboxProps {
  plan: FloorPlanItem | null;
  onClose: () => void;
}

export function FloorPlanLightbox({ plan, onClose }: FloorPlanLightboxProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
    if (!plan) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [plan, onClose]);

  if (!plan) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#06111f]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#c5a052]/30 flex flex-col lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0b1d33]/90 text-white hover:bg-[#c5a052] hover:text-[#0b1d33] flex items-center justify-center transition-colors shadow-lg"
          aria-label="Close floor plan preview"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Viewport */}
        <div className="relative flex-1 bg-[#f8f7f4] flex items-center justify-center overflow-auto min-h-[300px] max-h-[58vh] lg:max-h-[92vh] p-4 sm:p-6">
          <img
            src={plan.image_url}
            alt={plan.title}
            className={`transition-transform duration-300 rounded-xl shadow-md object-contain ${
              zoomed ? "scale-150 cursor-zoom-out" : "max-h-[75vh] cursor-zoom-in"
            }`}
            onClick={() => setZoomed((z) => !z)}
          />
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0b1d33]/85 text-white text-xs font-medium hover:bg-[#0b1d33]"
          >
            {zoomed ? (
              <>
                <ZoomOut className="w-3.5 h-3.5 text-[#c5a052]" />
                <span>Reset Zoom</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-3.5 h-3.5 text-[#c5a052]" />
                <span>Inspect Detail</span>
              </>
            )}
          </button>
        </div>

        {/* Architectural Spec Panel */}
        <div className="w-full lg:w-[340px] shrink-0 bg-[#0b1d33] text-white p-6 sm:p-7 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 pr-8">
              <span className="px-2.5 py-1 rounded-full bg-[#c5a052]/20 border border-[#c5a052]/40 text-[#e8ca83] text-[11px] font-mono uppercase">
                {plan.category}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-[#d3deec] text-[11px] font-mono">
                {plan.country}
              </span>
            </div>

            <div>
              <h3 className="text-xl font-bold leading-snug text-white">
                {plan.title}
              </h3>
              {plan.description && (
                <p className="mt-3 text-sm text-[#b4c4d8] leading-relaxed">
                  {plan.description}
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3 text-xs">
              {plan.area && (
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[#8ea2b8]">
                    <Maximize2 className="w-3.5 h-3.5 text-[#c5a052]" />
                    Floor Area
                  </span>
                  <span className="font-mono text-white">{plan.area}</span>
                </div>
              )}
              {plan.style && (
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[#8ea2b8] shrink-0">
                    <Layers className="w-3.5 h-3.5 text-[#c5a052]" />
                    Drafting Style
                  </span>
                  <span className="text-right text-white">{plan.style}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[#8ea2b8]">
                  <MapPin className="w-3.5 h-3.5 text-[#c5a052]" />
                  Market Standard
                </span>
                <span className="text-white">{plan.country}</span>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/10">
            <AppLink
              href={`/contact/?service=${encodeURIComponent(plan.category)}&country=${encodeURIComponent(plan.country)}`}
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#c5a052] text-[#0b1d33] text-sm font-bold hover:bg-[#dab86c] transition-colors"
            >
              <span>Request Similar Floor Plan</span>
              <ArrowUpRight className="w-4 h-4" />
            </AppLink>
          </div>
        </div>
      </div>
    </div>
  );
}
