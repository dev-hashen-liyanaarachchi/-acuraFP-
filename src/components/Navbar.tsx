"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { AppLink } from "./AppLink";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About Us" },
  { href: "/services/", label: "Services" },
  { href: "/portfolio/", label: "Portfolio" },
  { href: "/contact/", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/" || pathname === "";
    const clean = href.replace(/\/$/, "");
    return pathname === clean || pathname.startsWith(`${clean}/`);
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#e5e2da] shadow-[0_8px_30px_rgba(11,29,51,0.06)]"
          : "bg-[#fcfbf9]/90 backdrop-blur-sm border-b border-[#ece9e0]"
      }`}
    >
      {/* Top Architectural Micro-Bar */}
      <div className="hidden md:block bg-[#0b1d33] text-[#d9e1eb] text-[11px] tracking-wider">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-8 flex items-center justify-between">
          <div className="flex items-center gap-4 font-mono">
            <span className="text-[#c5a052]">COLOMBO, SRI LANKA</span>
            <span className="text-white/25">|</span>
            <span>SERVING UK · AUSTRALIA · CANADA · SPAIN · GLOBAL</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#c5a052] font-medium">
              30+ Years Experience · 24-Hour Precision Turnaround
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <AppLink href="/" className="group focus:outline-none">
          <BrandLogo variant="light" showTagline />
        </AppLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <AppLink
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  active
                    ? "text-[#0b1d33] bg-[#f3ede0]"
                    : "text-[#4b5d73] hover:text-[#0b1d33] hover:bg-[#f5f3ed]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#c5a052]" />
                )}
              </AppLink>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <AppLink
            href="/contact/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0b1d33] text-white text-sm font-semibold hover:bg-[#143052] transition-all shadow-sm hover:shadow-md border border-[#0b1d33]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4 text-[#c5a052]" />
          </AppLink>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#e5e2da] text-[#0b1d33] hover:bg-[#f4f1ea]"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#e5e2da] px-5 pt-4 pb-6 space-y-2 shadow-xl">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <AppLink
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  active
                    ? "bg-[#0b1d33] text-white"
                    : "text-[#0b1d33] hover:bg-[#f6f4ee]"
                }`}
              >
                {item.label}
              </AppLink>
            );
          })}
          <div className="pt-3 border-t border-[#ece9e0] flex flex-col gap-2">
            <AppLink
              href="/contact/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#c5a052] text-[#0b1d33] font-semibold"
            >
              <span>Request a Floor Plan</span>
              <ArrowUpRight className="w-4 h-4" />
            </AppLink>
          </div>
        </div>
      )}
    </header>
  );
}
