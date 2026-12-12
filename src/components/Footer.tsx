import React from "react";
import { Mail, MapPin, Globe2, Phone, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { AppLink } from "./AppLink";
import { COMPANY_EMAIL } from "@/lib/emailjs";

export function Footer() {
  return (
    <footer className="relative bg-[#0b1d33] text-[#d7e0eb] bg-blueprint-grid border-t border-[#c5a052]/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <BrandLogo variant="dark" showTagline />
            <p className="text-sm text-[#b2c1d4] leading-relaxed max-w-md">
              Backed by 30+ years of architectural and real estate drafting
              experience, acuraFP is a Colombo-based floor plan studio in Sri
              Lanka transforming property spaces into clear, accurate, and
              visually compelling floor plans for clients across the United
              Kingdom, Australia, Canada, Spain, and beyond.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 border border-[#c5a052]/30 text-xs font-mono text-[#e5c984]">
              <Globe2 className="w-3.5 h-3.5 text-[#c5a052]" />
              <span>UK · AUSTRALIA · CANADA · SPAIN · SRI LANKA</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#c5a052]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about/", label: "About Us" },
                { href: "/services/", label: "Services" },
                { href: "/portfolio/", label: "Portfolio" },
                { href: "/contact/", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <AppLink
                    href={link.href}
                    className="text-[#c1cedd] hover:text-[#e5c984] transition-colors"
                  >
                    {link.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#c5a052]">
              Floor Plans
            </h3>
            <ul className="space-y-2.5 text-sm text-[#c1cedd]">
              <li>
                <AppLink href="/services/#2d-floor-plans" className="hover:text-[#e5c984] transition-colors">
                  2D Floor Plans
                </AppLink>
              </li>
              <li>
                <AppLink href="/services/#3d-floor-plans" className="hover:text-[#e5c984] transition-colors">
                  3D Isometric Plans
                </AppLink>
              </li>
              <li>
                <AppLink href="/services/#site-master-plans" className="hover:text-[#e5c984] transition-colors">
                  Site &amp; Lot Plans
                </AppLink>
              </li>
              <li>
                <AppLink href="/services/#commercial-development" className="hover:text-[#e5c984] transition-colors">
                  Commercial Plans
                </AppLink>
              </li>
              <li>
                <AppLink href="/services/#sketch-matterport-redraw" className="hover:text-[#e5c984] transition-colors">
                  Scan &amp; Sketch Redraws
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#c5a052]">
              Colombo Studio
            </h3>
            <ul className="space-y-3 text-sm text-[#c1cedd]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c5a052] shrink-0 mt-0.5" />
                <span>Colombo, Sri Lanka | Serving International Real Estate Markets</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#c5a052] shrink-0" />
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="hover:text-[#e5c984] transition-colors"
                >
                  {COMPANY_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#c5a052] shrink-0" />
                <div className="flex items-center gap-2 flex-wrap">
                  <a
                    href="tel:+94716226472"
                    className="font-mono hover:text-[#e5c984] transition-colors"
                  >
                    +94 71 622 6472
                  </a>
                  <a
                    href="tel:+94716226472"
                    title="Call +94 71 622 6472"
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 hover:bg-[#c5a052] text-[#e7ca84] hover:text-[#0b1d33] transition-colors"
                  >
                    <Phone className="w-3 h-3" />
                  </a>
                  <a
                    href="https://wa.me/94716226472"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="WhatsApp +94 71 622 6472"
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-white transition-colors"
                  >
                    <WhatsAppIcon className="w-3 h-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#c5a052] shrink-0" />
                <div className="flex items-center gap-2 flex-wrap">
                  <a
                    href="tel:+94112970301"
                    className="font-mono hover:text-[#e5c984] transition-colors"
                  >
                    +94 11 297 0301
                  </a>
                  <a
                    href="tel:+94112970301"
                    title="Call +94 11 297 0301"
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 hover:bg-[#c5a052] text-[#e7ca84] hover:text-[#0b1d33] transition-colors"
                  >
                    <Phone className="w-3 h-3" />
                  </a>
                </div>
              </li>
            </ul>
            <AppLink
              href="/contact/"
              className="inline-flex items-center gap-2 mt-2 px-4 py-2.5 rounded-full bg-[#c5a052] text-[#0b1d33] text-xs font-bold uppercase tracking-wider hover:bg-[#d8b76d] transition-colors"
            >
              <span>Send Your Brief</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </AppLink>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#899bb1]">
          <p>
            © {new Date().getFullYear()} acuraFP Floor Plans. Every Space Tells
            a Story. We Draw It.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span>Precision Real Estate Drafting</span>
            <span className="text-white/25">·</span>
            <span>
              Developed by{" "}
              <span className="font-semibold text-[#e5c984]">
                Hash Software Solutions
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
