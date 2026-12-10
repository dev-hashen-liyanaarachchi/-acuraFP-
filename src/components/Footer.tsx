import React from "react";
import Link from "next/link";
import { Mail, MapPin, Globe2, ArrowUpRight, Shield } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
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
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#c1cedd] hover:text-[#e5c984] transition-colors"
                  >
                    {link.label}
                  </Link>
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
                <Link href="/services#2d-floor-plans" className="hover:text-[#e5c984] transition-colors">
                  2D Floor Plans
                </Link>
              </li>
              <li>
                <Link href="/services#3d-floor-plans" className="hover:text-[#e5c984] transition-colors">
                  3D Isometric Plans
                </Link>
              </li>
              <li>
                <Link href="/services#site-master-plans" className="hover:text-[#e5c984] transition-colors">
                  Site & Lot Plans
                </Link>
              </li>
              <li>
                <Link href="/services#commercial-development" className="hover:text-[#e5c984] transition-colors">
                  Commercial Plans
                </Link>
              </li>
              <li>
                <Link href="/services#sketch-matterport-redraw" className="hover:text-[#e5c984] transition-colors">
                  Scan & Sketch Redraws
                </Link>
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
                <span>Colombo, Sri Lanka — Serving International Real Estate Markets</span>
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
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-2 px-4 py-2.5 rounded-full bg-[#c5a052] text-[#0b1d33] text-xs font-bold uppercase tracking-wider hover:bg-[#d8b76d] transition-colors"
            >
              <span>Send Your Brief</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#899bb1]">
          <p>
            © {new Date().getFullYear()} acuraFP Floor Plans. Every Space Tells
            a Story. We Draw It.
          </p>
          <div className="flex items-center gap-5">
            <span>Precision Real Estate Drafting</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[#9eb0c4] hover:text-[#c5a052] transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Panel</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
