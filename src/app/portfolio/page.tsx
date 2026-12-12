"use client";

import React, { useEffect, useState } from "react";
import { Eye, Globe2, Layers, ArrowUpRight, Sparkles } from "lucide-react";
import { fetchFloorPlans } from "@/lib/dataService";
import type { FloorPlanItem } from "@/lib/types";
import { FloorPlanLightbox } from "@/components/FloorPlanLightbox";
import { Pagination } from "@/components/Pagination";
import { AppLink } from "@/components/AppLink";

const CATEGORIES = [
  "All",
  "2D Floor Plan",
  "3D Floor Plan",
  "Site Plan",
  "Commercial",
  "Sketch Redraw",
];

const COUNTRIES = [
  "All Markets",
  "United Kingdom",
  "Australia",
  "Canada",
  "Spain",
  "Sri Lanka",
];

export default function PortfolioPage() {
  const [plans, setPlans] = useState<FloorPlanItem[]>([]);
  const [category, setCategory] = useState("All");
  const [country, setCountry] = useState("All Markets");
  const [selectedPlan, setSelectedPlan] = useState<FloorPlanItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 9;

  useEffect(() => {
    fetchFloorPlans()
      .then(({ items }) => setPlans(items))
      .finally(() => setLoading(false));
  }, []);

  const filtered = plans.filter((item) => {
    const matchCat = category === "All" || item.category === category;
    const matchCountry =
      country === "All Markets" || item.country === country;
    return matchCat && matchCountry;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  return (
    <div className="bg-[#fcfbf9] min-h-screen">
      {/* Header */}
      <section className="bg-[#0b1d33] text-white bg-blueprint-grid border-b border-[#c5a052]/30 py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#c5a052]/15 border border-[#c5a052]/40 text-[#e7ca84] text-xs font-mono uppercase tracking-[0.18em]">
              <Sparkles className="w-3.5 h-3.5" />
              acuraFP Floor Plan Showcase
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Crafted Precision Across{" "}
              <span className="font-serif italic font-semibold text-gold-italic-dark">
                Global Markets.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#bfd0e3] leading-relaxed">
              Inspect our 2D architectural floor plans, 3D isometric cutaways,
              Mediterranean site plans, and commercial leasing layouts. Click
              any plan to zoom into the drafting details.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar + Gallery */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="rounded-3xl bg-white border border-[#e5e1d5] p-5 sm:p-6 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-xs">
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#5c6d82]">
                <Layers className="w-3.5 h-3.5 text-[#c5a052]" />
                <span>Filter by Floor Plan Style</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      setCurrentPage(1);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      category === cat
                        ? "bg-[#0b1d33] text-white"
                        : "bg-[#f6f4ee] text-[#4b5d73] hover:bg-[#ece7d9]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#5c6d82]">
                <Globe2 className="w-3.5 h-3.5 text-[#c5a052]" />
                <span>Filter by Market</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {COUNTRIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setCountry(c);
                      setCurrentPage(1);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      country === c
                        ? "bg-[#c5a052] text-[#0b1d33]"
                        : "bg-[#f6f4ee] text-[#4b5d73] hover:bg-[#ece7d9]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-96 rounded-3xl bg-[#efede6] animate-pulse"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#e5e1d5] p-14 text-center space-y-4">
              <p className="text-lg font-bold text-[#0b1d33]">
                {plans.length === 0
                  ? "No floor plans have been published yet."
                  : "No floor plans match this filter."}
              </p>
              <p className="text-sm text-[#5c6d82]">
                {plans.length === 0
                  ? "Publish real floor plan projects through the acuraFP Admin Panel and they will appear here live."
                  : "Reset filters to view all published floor plans, or contact us to request a bespoke sample for your region."}
              </p>
              {plans.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setCategory("All");
                    setCountry("All Markets");
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#0b1d33] text-white text-xs font-semibold"
                >
                  Reset All Filters
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {paginated.map((plan) => (
                <article
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan)}
                  className="group cursor-pointer rounded-3xl bg-white border border-[#e5e1d5] overflow-hidden shadow-xs hover:shadow-[0_22px_55px_rgba(11,29,51,0.1)] hover:border-[#c5a052]/65 transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-[#f8f7f4] overflow-hidden">
                    <img
                      src={plan.image_url}
                      alt={plan.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-[#0b1d33]/90 text-[#e7ca84] text-[10px] font-mono uppercase">
                        {plan.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#0b1d33] text-[10px] font-semibold">
                        {plan.country}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-[#0b1d33]/0 group-hover:bg-[#0b1d33]/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0b1d33] text-xs font-bold shadow-lg">
                        <Eye className="w-3.5 h-3.5 text-[#c5a052]" />
                        Inspect Detail
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h2 className="text-base font-bold text-[#0b1d33] group-hover:text-[#a6823a] transition-colors">
                        {plan.title}
                      </h2>
                      {plan.description && (
                        <p className="mt-2 text-xs text-[#56687c] line-clamp-3 leading-relaxed">
                          {plan.description}
                        </p>
                      )}
                    </div>
                    <div className="pt-3.5 border-t border-[#f0ede5] flex items-center justify-between text-[11px] font-mono text-[#5c6d82]">
                      <span>{plan.area || "Custom Scale"}</span>
                      <span className="text-[#a6823a] font-semibold truncate max-w-[140px]">
                        {plan.style || "CAD Precision"}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
              </div>

              <Pagination
                currentPage={safePage}
                totalItems={filtered.length}
                pageSize={PAGE_SIZE}
                onPageChange={(p) => {
                  setCurrentPage(p);
                  window.scrollTo({ top: 320, behavior: "smooth" });
                }}
                itemLabel="floor plans"
              />
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <AppLink
              href="/contact/"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0b1d33] text-white text-sm font-bold hover:bg-[#143052] transition-colors"
            >
              <span>Want a Custom Floor Plan Like These?</span>
              <ArrowUpRight className="w-4 h-4 text-[#c5a052]" />
            </AppLink>
          </div>
        </div>
      </section>

      <FloorPlanLightbox
        plan={selectedPlan}
        onClose={() => setSelectedPlan(null)}
      />
    </div>
  );
}
