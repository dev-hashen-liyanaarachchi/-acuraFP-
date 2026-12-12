"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Layers,
  Globe2,
  CheckCircle2,
  Ruler,
  Clock,
  Sparkles,
  Building2,
  ScanLine,
  Eye,
} from "lucide-react";
import {
  INTERNATIONAL_MARKETS,
  SERVICES_CATALOG,
} from "@/lib/defaultData";
import { fetchFloorPlans, fetchSiteMedia } from "@/lib/dataService";
import type { FloorPlanItem, SiteMediaItem } from "@/lib/types";
import { FloorPlanLightbox } from "@/components/FloorPlanLightbox";
import { BlueprintPlaceholder } from "@/components/BlueprintPlaceholder";
import { AppLink } from "@/components/AppLink";

const PORTFOLIO_FILTERS = [
  "All",
  "2D Floor Plan",
  "3D Floor Plan",
  "Site Plan",
  "Commercial",
] as const;

export default function HomePage() {
  const [heroMode, setHeroMode] = useState<"2d" | "3d">("2d");
  const [floorPlans, setFloorPlans] = useState<FloorPlanItem[]>([]);
  const [plansLoading, setPlansLoading] = useState(true);
  const [siteMedia, setSiteMedia] = useState<Record<string, SiteMediaItem>>({});
  const [mediaLoading, setMediaLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedPlan, setSelectedPlan] = useState<FloorPlanItem | null>(null);

  useEffect(() => {
    fetchFloorPlans()
      .then(({ items }) => setFloorPlans(items))
      .finally(() => setPlansLoading(false));

    fetchSiteMedia()
      .then((media) => setSiteMedia(media))
      .finally(() => setMediaLoading(false));
  }, []);

  const featuredOrAll = floorPlans.some((p) => p.featured)
    ? [
        ...floorPlans.filter((p) => p.featured),
        ...floorPlans.filter((p) => !p.featured),
      ]
    : floorPlans;

  const filteredPlans =
    activeFilter === "All"
      ? featuredOrAll.slice(0, 6)
      : featuredOrAll.filter((p) => p.category === activeFilter).slice(0, 6);

  const heroImageUrl =
    heroMode === "2d"
      ? siteMedia.hero_2d?.image_url || ""
      : siteMedia.hero_3d?.image_url || "";

  return (
    <div className="bg-[#fcfbf9]">
      {/* =====================================================================
          HERO SECTION — Architectural Drafting Studio Luxury
      ====================================================================== */}
      <section className="relative overflow-hidden bg-drafting-grid border-b border-[#e5e2da]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-[#c5a052]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#0b1d33]/5 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-7"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#e3decb] shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#c5a052] animate-pulse" />
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#0b1d33]">
                  Colombo, Sri Lanka · UK · AU · CA · ES
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-bold tracking-tight text-[#0b1d33] leading-[1.15]">
                  Every Space Tells a{" "}
                  <span className="font-serif italic font-semibold text-gold-italic">
                    Story.
                  </span>
                  <br />
                  We Draw It.
                </h1>
              </div>

              <p className="text-base sm:text-lg text-[#42556b] leading-relaxed max-w-xl">
                Welcome to <strong className="text-[#0b1d33]">acuraFP</strong>{" "}
                floor plans, a Colombo-based real estate floor plan company in
                Sri Lanka, dedicated to transforming property spaces into clear,
                accurate, and visually appealing floor plans for international
                and local markets.
              </p>

              {/* CTA Row */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <AppLink
                  href="/contact/"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0b1d33] text-white text-sm font-semibold hover:bg-[#143052] transition-all shadow-lg shadow-[#0b1d33]/15 hover:-translate-y-0.5"
                >
                  <span>Request a Floor Plan</span>
                  <ArrowUpRight className="w-4 h-4 text-[#c5a052]" />
                </AppLink>
                <AppLink
                  href="/portfolio/"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#d8d2c3] text-[#0b1d33] text-sm font-semibold hover:border-[#c5a052] hover:bg-[#faf7ef] transition-all"
                >
                  <span>Explore Portfolio</span>
                  <ArrowRight className="w-4 h-4 text-[#c5a052]" />
                </AppLink>
              </div>

              {/* Architectural Trust Indicators */}
              <div className="pt-5 border-t border-[#e5e2da] grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
                <div>
                  <p className="text-2xl font-bold text-[#0b1d33] font-mono">
                    30<span className="text-[#c5a052]">+</span>
                  </p>
                  <p className="text-xs text-[#5c6d82] mt-0.5">
                    Years Experience
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#0b1d33] font-mono">
                    24<span className="text-[#c5a052]">h</span>
                  </p>
                  <p className="text-xs text-[#5c6d82] mt-0.5">
                    Global Turnaround
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#0b1d33] font-mono">
                    4<span className="text-[#c5a052]">+</span>
                  </p>
                  <p className="text-xs text-[#5c6d82] mt-0.5">
                    Key Export Markets
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#0b1d33] font-mono">
                    99.8<span className="text-[#c5a052]">%</span>
                  </p>
                  <p className="text-xs text-[#5c6d82] mt-0.5">
                    Drafting Precision
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Architectural Viewer (100% Live Supabase Media) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="cad-frame bg-white rounded-3xl p-4 sm:p-5 border border-[#e3decb] shadow-[0_24px_70px_rgba(11,29,51,0.11)]">
                {/* Viewer Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#efede6]">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-[#c5a052]" />
                    <span className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#5c6d82]">
                      {heroMode === "2d"
                        ? "SPEC 01 · 2D ARCHITECTURAL CAD"
                        : "SPEC 02 · 3D ISOMETRIC RENDER"}
                    </span>
                  </div>

                  {/* Interactive Mode Switcher */}
                  <div className="inline-flex rounded-full bg-[#f4f1ea] p-1 border border-[#e5e1d5]">
                    <button
                      type="button"
                      onClick={() => setHeroMode("2d")}
                      className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
                        heroMode === "2d"
                          ? "bg-[#0b1d33] text-white shadow-xs"
                          : "text-[#5c6d82] hover:text-[#0b1d33]"
                      }`}
                    >
                      2D CAD Plan
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroMode("3d")}
                      className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
                        heroMode === "3d"
                          ? "bg-[#0b1d33] text-white shadow-xs"
                          : "text-[#5c6d82] hover:text-[#0b1d33]"
                      }`}
                    >
                      3D Isometric
                    </button>
                  </div>
                </div>

                {/* Live Floor Plan Stage */}
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#f8f7f4] border border-[#ece8dd]">
                  {mediaLoading ? (
                    <div className="w-full h-full bg-[#efede6] animate-pulse" />
                  ) : heroImageUrl ? (
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={`${heroMode}-${heroImageUrl}`}
                        src={heroImageUrl}
                        alt={
                          heroMode === "2d"
                            ? "acuraFP 2D Architectural Floor Plan"
                            : "acuraFP 3D Isometric Floor Plan"
                        }
                        initial={{ opacity: 0, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.35 }}
                        className="w-full h-full object-cover"
                      />
                    </AnimatePresence>
                  ) : (
                    <BlueprintPlaceholder
                      title={
                        heroMode === "2d"
                          ? "2D Architectural Floor Plan Showcase"
                          : "3D Isometric Floor Plan Showcase"
                      }
                      subtitle="Upload your live floor plan image in Admin → Website Images"
                    />
                  )}

                  {/* Floating Dimension Tag */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#0b1d33]/88 backdrop-blur-md text-white border border-[#c5a052]/30">
                    <div className="flex items-center gap-2 text-xs">
                      <Ruler className="w-3.5 h-3.5 text-[#c5a052]" />
                      <span className="font-mono">
                        {heroMode === "2d"
                          ? "PRECISION 2D CAD · RICS / PCA / RMS"
                          : "PHOTOREALISTIC 3D FLOOR PLAN"}
                      </span>
                    </div>
                    <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-[#c5a052]/20 text-[#e7ca84] text-[10px] font-mono uppercase">
                      acuraFP Studio
                    </span>
                  </div>
                </div>

                {/* Viewer Footer Strip */}
                <div className="mt-4 flex items-center justify-between text-xs text-[#5c6d82]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a052]" />
                    Dual Imperial &amp; Metric Compliance
                  </span>
                  <AppLink
                    href="/services/"
                    className="font-semibold text-[#0b1d33] hover:text-[#a6823a] inline-flex items-center gap-1"
                  >
                    <span>All Formats</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          GLOBAL REAL ESTATE MARKETS BAR (UK, AU, CA, ES, LK)
      ====================================================================== */}
      <section className="bg-[#0b1d33] text-white bg-blueprint-grid border-b border-[#c5a052]/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#c5a052]">
                <Globe2 className="w-3.5 h-3.5" />
                International Drafting Standards
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
                Crafted in Colombo. Trusted Across Global Property Markets.
              </h2>
            </div>
            <p className="text-sm text-[#aec0d4] max-w-md">
              Most of our partners operate in the UK, Australia, Canada, and
              Spain, so our drafters follow every region&apos;s exact
              measurement units, room terminology, and agency presentation
              rules.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {INTERNATIONAL_MARKETS.map((market) => (
              <div
                key={market.code}
                className="group rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#c5a052]/50 p-5 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-md bg-[#c5a052]/15 border border-[#c5a052]/35 text-[#e6c982] text-xs font-mono font-bold">
                    {market.code}
                  </span>
                  <span className="text-[10px] font-mono text-[#8ea2b8] uppercase">
                    {market.units}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">
                  {market.country}
                </h3>
                <p className="text-xs font-medium text-[#c5a052] mt-1">
                  {market.standard}
                </p>
                <p className="text-xs text-[#b0c0d4] mt-2.5 leading-relaxed">
                  {market.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          EDITORIAL VALUE PROPOSITION
      ====================================================================== */}
      <section className="py-20 lg:py-28 bg-[#fcfbf9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Brand Showcase Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-white p-8 sm:p-10 border border-[#e5e1d5] shadow-[0_18px_50px_rgba(11,29,51,0.07)] text-center">
                <div className="absolute top-4 left-4 text-[10px] font-mono uppercase tracking-[0.2em] text-[#8795a6]">
                  30+ YRS EXPERIENCE
                </div>
                <div className="absolute top-4 right-4 text-[10px] font-mono uppercase tracking-[0.2em] text-[#c5a052]">
                  ACURAFP.COM
                </div>
                <div className="py-6 flex justify-center">
                  <img
                    src="/logo-tight.png"
                    alt="acuraFP Floor Plans Logo"
                    className="w-44 sm:w-52 h-auto object-contain"
                  />
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full bg-[#0b1d33] text-[#e7ca84] text-xs font-mono font-semibold">
                  <span>30+ YEARS OF DRAFTING EXCELLENCE</span>
                </div>
                <div className="pt-5 border-t border-[#efede6] space-y-2">
                  <p className="text-sm font-semibold text-[#0b1d33]">
                    Your Space. Our Expertise. Perfectly Presented.
                  </p>
                  <p className="text-xs text-[#5c6d82]">
                    Residential Homes · Apartments · Commercial Buildings ·
                    Development Projects
                  </p>
                </div>
              </div>
            </div>

            {/* Right Editorial Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-mono uppercase tracking-[0.2em] text-[#a6823a] font-semibold">
                Why acuraFP Floor Plans
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0b1d33] tracking-tight leading-tight">
                Professional Floor Plans.
                <br />
                <span className="font-serif italic font-semibold text-gold-italic">
                  Powerful Property Presentation.
                </span>
              </h2>

              <div className="space-y-4 text-[#42556b] leading-relaxed text-[15px] sm:text-base">
                <p>
                  We turn property layouts into professional, easy-to-understand
                  floor plans that bring spaces to life. Based in Colombo, Sri
                  Lanka, we help real estate businesses, developers, and
                  property owners present their properties with clarity,
                  accuracy, and style.
                </p>
                <p>
                  We help real estate professionals, property developers,
                  architects, and homeowners showcase their properties with
                  professionally designed floor plans that make every space
                  easier to understand and explore.
                </p>
                <p>
                  Combining attention to detail, modern technology, and a
                  commitment to quality, we create floor plans that highlight
                  the true potential of every property. Whether it&apos;s a
                  residential home, apartment, commercial building, or
                  development project, we deliver reliable solutions that help
                  properties stand out in today&apos;s competitive real estate
                  market.
                </p>
                <p className="font-medium text-[#0b1d33] border-l-2 border-[#c5a052] pl-4">
                  From residential homes to commercial spaces, our goal is
                  simple: to make every property easier to visualize and more
                  attractive to potential buyers and tenants.
                </p>
              </div>

              <div className="pt-2">
                <AppLink
                  href="/about/"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0b1d33] hover:text-[#a6823a] transition-colors"
                >
                  <span>Discover Our Colombo Studio &amp; Standards</span>
                  <ArrowRight className="w-4 h-4 text-[#c5a052]" />
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FEATURED PORTFOLIO SHOWCASE (100% Live Supabase — Zero Mock Data)
      ====================================================================== */}
      <section className="py-20 bg-[#f6f4ee] border-y border-[#e6e2d6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#a6823a] font-semibold">
                Curated Floor Plan Gallery
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0b1d33] tracking-tight">
                Architectural Clarity Across Every Style
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {PORTFOLIO_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    activeFilter === cat
                      ? "bg-[#0b1d33] text-white shadow-sm"
                      : "bg-white text-[#4b5d73] border border-[#e3decb] hover:border-[#c5a052]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {plansLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="h-96 rounded-3xl bg-[#ebe7dc] animate-pulse"
                />
              ))}
            </div>
          ) : filteredPlans.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#e5e1d5] p-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#f6eedb] text-[#a6823a] flex items-center justify-center mx-auto">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0b1d33]">
                {floorPlans.length === 0
                  ? "New Floor Plans Coming Soon"
                  : `No "${activeFilter}" floor plans published yet`}
              </h3>
              <p className="text-sm text-[#5c6d82] max-w-md mx-auto">
                {floorPlans.length === 0
                  ? "Our live portfolio showcases real completed projects published directly by our Colombo studio."
                  : "Try selecting another category or view all published floor plans."}
              </p>
              {activeFilter !== "All" && (
                <button
                  type="button"
                  onClick={() => setActiveFilter("All")}
                  className="px-5 py-2.5 rounded-full bg-[#0b1d33] text-white text-xs font-semibold"
                >
                  Show All Categories
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-7">
              {filteredPlans.map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan)}
                  className="group cursor-pointer rounded-3xl bg-white border border-[#e5e1d5] overflow-hidden shadow-xs hover:shadow-[0_20px_50px_rgba(11,29,51,0.1)] hover:border-[#c5a052]/60 transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-[#f8f7f4] overflow-hidden">
                    <img
                      src={plan.image_url}
                      alt={plan.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#0b1d33]/90 text-[#e7ca84] text-[11px] font-mono uppercase">
                        {plan.category}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/95 text-[#0b1d33] text-[11px] font-semibold shadow-xs">
                        {plan.country}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-[#0b1d33]/0 group-hover:bg-[#0b1d33]/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#0b1d33] text-xs font-bold shadow-lg">
                        <Eye className="w-3.5 h-3.5 text-[#c5a052]" />
                        Inspect Plan
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#0b1d33] group-hover:text-[#a6823a] transition-colors">
                        {plan.title}
                      </h3>
                      {plan.description && (
                        <p className="mt-2 text-sm text-[#56687c] line-clamp-2 leading-relaxed">
                          {plan.description}
                        </p>
                      )}
                    </div>
                    <div className="pt-4 border-t border-[#f0ede5] flex items-center justify-between text-xs font-mono text-[#5c6d82]">
                      <span>{plan.area || "Custom Scale"}</span>
                      <span className="text-[#a6823a] font-semibold">
                        {plan.style || "Precision Vector"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <AppLink
              href="/portfolio/"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-[#d9d2c1] text-[#0b1d33] text-sm font-bold hover:bg-[#0b1d33] hover:text-white hover:border-[#0b1d33] transition-all"
            >
              <span>View Full Floor Plan Portfolio</span>
              <ArrowRight className="w-4 h-4 text-[#c5a052]" />
            </AppLink>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CORE SERVICES HIGHLIGHT
      ====================================================================== */}
      <section className="py-20 lg:py-24 bg-[#fcfbf9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#a6823a] font-semibold">
              Specialized Drafting Services
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0b1d33] tracking-tight">
              Tailored Floor Plan Solutions for Every Property Type
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES_CATALOG.slice(0, 4).map((service, idx) => {
              const icons = [Layers, Sparkles, Compass, Building2];
              const Icon = icons[idx] || Layers;
              return (
                <AppLink
                  key={service.id}
                  href={`/services/#${service.id}`}
                  className="group rounded-3xl bg-white border border-[#e5e1d5] p-7 hover:border-[#c5a052] hover:shadow-[0_18px_45px_rgba(11,29,51,0.08)] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-[#0b1d33] text-[#c5a052] flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-[#a0aabb]">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0b1d33] group-hover:text-[#a6823a] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#56687c] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#f0ede5] flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 font-mono text-[#5c6d82]">
                      <Clock className="w-3.5 h-3.5 text-[#c5a052]" />
                      {service.turnaround}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#0b1d33] group-hover:text-[#c5a052] transition-colors" />
                  </div>
                </AppLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4-STEP PRECISION WORKFLOW
      ====================================================================== */}
      <section className="py-20 bg-[#f6f4ee] border-t border-[#e6e2d6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#a6823a] font-semibold">
              Seamless Global Delivery
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0b1d33] tracking-tight">
              From Rough Sketch to Publication-Ready Floor Plan
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                icon: ScanLine,
                title: "Share Your Input",
                desc: "Upload a hand sketch, Matterport link, CubiCasa scan, CAD file, or reference blueprint with your agency style.",
              },
              {
                step: "02",
                icon: Ruler,
                title: "Precision Drafting",
                desc: "Our Colombo architectural drafters redraw every wall, door swing, dimension, and fixture to regional standards.",
              },
              {
                step: "03",
                icon: CheckCircle2,
                title: "Dual Quality Audit",
                desc: "A senior reviewer verifies measurements, room labels, north orientation, and brand consistency before export.",
              },
              {
                step: "04",
                icon: Globe2,
                title: "24-Hour Delivery",
                desc: "Receive crisp web & print-ready PNG, JPG, PDF, or SVG floor plans ready for UK, AU, CA & ES portals.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-3xl bg-white border border-[#e5e1d5] p-7 relative overflow-hidden"
                >
                  <span className="absolute top-4 right-5 font-mono text-3xl font-bold text-[#f1ece0]">
                    {item.step}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-[#f6eedb] text-[#0b1d33] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[#a6823a]" />
                  </div>
                  <h3 className="text-base font-bold text-[#0b1d33]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#56687c] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CLOSING CTA BANNER
      ====================================================================== */}
      <section className="py-20 bg-[#fcfbf9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="relative rounded-[32px] bg-[#0b1d33] bg-blueprint-grid text-white p-10 sm:p-14 lg:p-16 overflow-hidden border border-[#c5a052]/35 shadow-2xl">
            <div className="relative z-10 max-w-3xl">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#c5a052]/15 border border-[#c5a052]/40 text-[#e7ca84] text-xs font-mono uppercase tracking-[0.18em]">
                Partner With acuraFP
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                Your Space. Our Expertise.
                <br />
                <span className="font-serif italic font-semibold text-gold-italic-dark">
                  Perfectly Presented.
                </span>
              </h2>
              <p className="mt-4 text-base text-[#b7c7da] leading-relaxed max-w-2xl">
                Ready to elevate your property listings in the UK, Australia,
                Canada, Spain, or Sri Lanka? Send us your brief and receive a
                prompt response directly from our Colombo studio.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <AppLink
                  href="/contact/"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#c5a052] text-[#0b1d33] text-sm font-bold hover:bg-[#dcb96d] transition-colors"
                >
                  <span>Contact Our Studio</span>
                  <ArrowUpRight className="w-4 h-4" />
                </AppLink>
                <AppLink
                  href="/services/"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/20 text-white text-sm font-semibold hover:border-[#c5a052] hover:text-[#e7ca84] transition-colors"
                >
                  <span>Explore Services</span>
                </AppLink>
              </div>
            </div>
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
