"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Layers,
  FileCheck2,
  Sparkles,
} from "lucide-react";
import { SERVICES_CATALOG } from "@/lib/defaultData";
import { fetchSiteMedia } from "@/lib/dataService";
import type { SiteMediaItem } from "@/lib/types";
import { BlueprintPlaceholder } from "@/components/BlueprintPlaceholder";
import { AppLink } from "@/components/AppLink";

export default function ServicesPage() {
  const [siteMedia, setSiteMedia] = useState<Record<string, SiteMediaItem>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSiteMedia()
      .then((media) => setSiteMedia(media))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-[#fcfbf9]">
      {/* Page Hero */}
      <section className="bg-[#0b1d33] text-white bg-blueprint-grid border-b border-[#c5a052]/30 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#c5a052]/15 border border-[#c5a052]/40 text-[#e7ca84] text-xs font-mono uppercase tracking-[0.18em]">
              <Layers className="w-3.5 h-3.5" />
              Floor Plan &amp; Drafting Services
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Professional Floor Plans.
              <br />
              <span className="font-serif italic font-semibold text-gold-italic-dark">
                Powerful Property Presentation.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#bfd0e3] leading-relaxed">
              From crisp 2D RICS and MLS marketing plans to photorealistic 3D
              isometric cutaways, site plans, and commercial leasing layouts, we
              deliver publication-grade floor plans tailored to UK, Australian,
              Canadian, Spanish, and Sri Lankan property markets.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Services Stack */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
          {SERVICES_CATALOG.map((service, index) => {
            const mediaUrl = siteMedia[service.mediaKey]?.image_url || "";
            const reversed = index % 2 === 1;

            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-28 rounded-[30px] bg-white border border-[#e5e1d5] overflow-hidden shadow-[0_14px_45px_rgba(11,29,51,0.06)] grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Visual (100% Live Supabase Media) */}
                <div
                  className={`lg:col-span-5 relative bg-[#f8f7f4] min-h-[280px] ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  {loading ? (
                    <div className="w-full h-full bg-[#efede6] animate-pulse" />
                  ) : mediaUrl ? (
                    <img
                      src={mediaUrl}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <BlueprintPlaceholder
                      title={service.title}
                      subtitle={`Upload via Admin → Website Images (${service.mediaKey})`}
                    />
                  )}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0b1d33]/90 text-[#e7ca84] text-xs font-mono">
                    <span>SERVICE {service.number}</span>
                  </div>
                </div>

                {/* Details */}
                <div
                  className={`lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between ${
                    reversed ? "lg:order-1" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#a6823a] font-semibold">
                        {service.subtitle}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f6eedb] text-[#0b1d33] text-xs font-mono font-semibold">
                        <Clock className="w-3.5 h-3.5 text-[#a6823a]" />
                        Turnaround: {service.turnaround}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0b1d33]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-[#4b5d73] leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#0b1d33]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#c5a052] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#f0ede5] flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5c6d82]">
                      <FileCheck2 className="w-4 h-4 text-[#c5a052]" />
                      Outputs: PNG · JPG · PDF · Vector SVG / DWG
                    </span>
                    <AppLink
                      href={`/contact/?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0b1d33] text-white text-sm font-semibold hover:bg-[#143052] transition-colors"
                    >
                      <span>Order This Service</span>
                      <ArrowUpRight className="w-4 h-4 text-[#c5a052]" />
                    </AppLink>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Supported Inputs & Agency Branding Band */}
      <section className="py-16 bg-[#f6f4ee] border-t border-[#e6e2d6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-[#e5e1d5] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] text-[#a6823a] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                White-Label Agency Programs
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0b1d33]">
                Custom Style Templates for Real Estate Agencies &amp;
                Photographers
              </h3>
              <p className="text-sm text-[#56687c] leading-relaxed">
                Send us a sample of your current agency branding once and we
                will build a dedicated acuraFP drafting template with your exact
                palette, typography, logo placement, and regional disclaimers so
                every future listing looks effortlessly consistent.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <AppLink
                href="/contact/?service=Agency%20White-Label%20Program"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#c5a052] text-[#0b1d33] text-sm font-bold hover:bg-[#dcb96d] transition-colors"
              >
                <span>Request Custom Agency Template</span>
                <ArrowUpRight className="w-4 h-4" />
              </AppLink>
              <AppLink
                href="/portfolio/"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-[#d9d2c1] text-[#0b1d33] text-sm font-semibold hover:border-[#0b1d33] transition-colors"
              >
                <span>Browse Completed Samples</span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
