"use client";

import React, { useEffect, useState } from "react";
import {
  Globe2,
  Award,
  ShieldCheck,
  Clock,
  Users,
  ArrowUpRight,
  Compass,
  CheckCircle2,
} from "lucide-react";
import { INTERNATIONAL_MARKETS } from "@/lib/defaultData";
import { fetchSiteMedia } from "@/lib/dataService";
import type { SiteMediaItem } from "@/lib/types";
import { BlueprintPlaceholder } from "@/components/BlueprintPlaceholder";
import { AppLink } from "@/components/AppLink";

export default function AboutPage() {
  const [siteMedia, setSiteMedia] = useState<Record<string, SiteMediaItem>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSiteMedia()
      .then((media) => setSiteMedia(media))
      .finally(() => setLoading(false));
  }, []);

  const showcaseImage = siteMedia.about_showcase?.image_url || "";

  return (
    <div className="bg-[#fcfbf9]">
      {/* Page Hero */}
      <section className="bg-[#0b1d33] text-white bg-blueprint-grid border-b border-[#c5a052]/30 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#c5a052]/15 border border-[#c5a052]/40 text-[#e7ca84] text-xs font-mono uppercase tracking-[0.18em]">
              <Compass className="w-3.5 h-3.5" />
              30+ Years Experience · Colombo, Sri Lanka
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Every Space Tells a{" "}
              <span className="font-serif italic font-semibold text-gold-italic-dark">
                Story.
              </span>{" "}
              We Draw It.
            </h1>
            <p className="text-base sm:text-lg text-[#bfd0e3] leading-relaxed">
              Welcome to acuraFP floor plans, a Colombo-based real estate floor
              plan company in Sri Lanka, dedicated to transforming property
              spaces into clear, accurate, and visually appealing floor plans
              for real estate markets worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story & Visual Showcase */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#a6823a] font-semibold">
                Our Story &amp; Mission
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0b1d33] tracking-tight leading-tight">
                Your Space. Our Expertise.
                <br />
                <span className="font-serif italic font-semibold text-gold-italic">
                  Perfectly Presented.
                </span>
              </h2>
              <div className="space-y-4 text-[#42556b] leading-relaxed">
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
                <p>
                  We turn property layouts into professional, easy-to-understand
                  floor plans that bring spaces to life. Based in Colombo, Sri
                  Lanka, we help real estate businesses, developers, and
                  property owners present their properties with clarity,
                  accuracy, and style.
                </p>
                <p className="font-semibold text-[#0b1d33] border-l-2 border-[#c5a052] pl-4">
                  From residential homes to commercial spaces, our goal is
                  simple: to make every property easier to visualize and more
                  attractive to potential buyers and tenants.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="cad-frame rounded-3xl bg-white p-4 sm:p-5 border border-[#e3decb] shadow-[0_20px_60px_rgba(11,29,51,0.09)]">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#f8f7f4]">
                  {loading ? (
                    <div className="w-full h-full bg-[#efede6] animate-pulse" />
                  ) : showcaseImage ? (
                    <img
                      src={showcaseImage}
                      alt="acuraFP International Architectural Drafting"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <BlueprintPlaceholder
                      title="About Studio Architectural Showcase"
                      subtitle="Upload via Admin → Website Images (about_showcase)"
                    />
                  )}
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#5c6d82]">
                  <span>30+ YEARS ARCHITECTURAL EXPERIENCE</span>
                  <span className="text-[#a6823a] font-semibold">
                    ISO-LEVEL QC PROCESS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-20 bg-[#f6f4ee] border-y border-[#e6e2d6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#a6823a] font-semibold">
              The acuraFP Standard
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0b1d33] tracking-tight">
              Why International Agencies Choose Our Colombo Team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Globe2,
                title: "Global Market Fluency",
                desc: "Deep familiarity with UK, Australian, Canadian, and Spanish real estate portals, room labels, and measurement rules.",
              },
              {
                icon: ShieldCheck,
                title: "Dual-Stage Accuracy",
                desc: "Every single floor plan undergoes secondary architectural verification before leaving our Colombo studio.",
              },
              {
                icon: Clock,
                title: "Time-Zone Advantage",
                desc: "Submit your sketches at close of business in London, Sydney, Toronto, or Madrid, and wake up to finished floor plans.",
              },
              {
                icon: Award,
                title: "30+ Years of Expertise",
                desc: "Over three decades of architectural drafting mastery and bespoke agency styling matched seamlessly to your brand.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-white border border-[#e5e1d5] p-7 space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0b1d33] text-[#c5a052] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0b1d33]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#56687c] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Regions We Serve */}
      <section className="py-20 bg-[#fcfbf9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#a6823a] font-semibold">
                Global Coverage
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0b1d33] tracking-tight">
                Regional Standards Built Into Every Line
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-[#56687c]">
              <Users className="w-4 h-4 text-[#c5a052]" />
              <span>
                Serving Estate Agents, Photographers, Architects &amp; Developers
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTERNATIONAL_MARKETS.map((market) => (
              <div
                key={market.code}
                className="rounded-3xl bg-white border border-[#e5e1d5] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#0b1d33] text-[#e7ca84] text-xs font-mono font-bold">
                      {market.code}
                    </span>
                    <span className="text-xs font-mono text-[#5c6d82]">
                      {market.units}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0b1d33]">
                    {market.country}
                  </h3>
                  <p className="text-xs font-semibold text-[#a6823a] mt-1">
                    {market.standard}
                  </p>
                  <p className="mt-3 text-sm text-[#56687c] leading-relaxed">
                    {market.detail}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#f0ede5] flex items-center gap-2 text-xs text-[#0b1d33] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a052]" />
                  <span>Ready for local real estate portals</span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-3xl bg-[#0b1d33] text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#c5a052]/30">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold">
                Looking for a reliable long-term floor plan partner?
              </h3>
              <p className="mt-2 text-sm text-[#b7c7da]">
                Let&apos;s discuss a custom agency style guide and priority
                turnaround for your listings.
              </p>
            </div>
            <AppLink
              href="/contact/"
              className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#c5a052] text-[#0b1d33] text-sm font-bold hover:bg-[#dcb96d] transition-colors"
            >
              <span>Talk to Our Team</span>
              <ArrowUpRight className="w-4 h-4" />
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
