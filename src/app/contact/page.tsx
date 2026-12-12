"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Mail,
  MapPin,
  Clock,
  Globe2,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  COMPANY_EMAIL,
  checkEmailServiceStatus,
  sendContactEmails,
} from "@/lib/emailjs";
import { getSupabaseClient } from "@/lib/supabase";

const MARKET_OPTIONS = [
  "United Kingdom",
  "Australia",
  "Canada",
  "Spain",
  "Sri Lanka",
  "Other International",
];

const SERVICE_OPTIONS = [
  "2D Architectural Floor Plans",
  "3D Isometric & Color Floor Plans",
  "Site Plans & Property Lot Layouts",
  "Commercial & Development Floor Plans",
  "Sketch, Matterport & LiDAR Redraws",
  "Agency White-Label Program",
];

function ContactFormInner() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState(
    searchParams.get("country") || "United Kingdom"
  );
  const [serviceType, setServiceType] = useState(
    searchParams.get("service") || "2D Architectural Floor Plans"
  );
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [emailActive, setEmailActive] = useState<boolean | null>(null);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "warning" | "error";
    title: string;
    detail: string;
  }>({ type: "idle", title: "", detail: "" });

  useEffect(() => {
    checkEmailServiceStatus().then((res) => setEmailActive(res.configured));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({
        type: "error",
        title: "Missing Required Details",
        detail: "Please enter your name, email address, and project message.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", title: "", detail: "" });

    let savedToSupabase = false;
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const { error } = await supabase.from("contact_inquiries").insert([
          {
            name: name.trim(),
            email: email.trim(),
            country,
            service_type: serviceType,
            message: message.trim(),
            status: "new",
          },
        ]);
        if (!error) savedToSupabase = true;
      } catch {
        // Non-blocking: still proceed with EmailJS delivery
      }
    }

    const emailResult = await sendContactEmails({
      name: name.trim(),
      email: email.trim(),
      country,
      serviceType,
      message: message.trim(),
    });

    setSubmitting(false);

    if (emailResult.adminSent) {
      setStatus({
        type: "success",
        title: "Message Sent Successfully!",
        detail: emailResult.autoReplySent
          ? `Thank you, ${name.trim()}! Your inquiry has been delivered to acuraFP and a confirmation email has been sent to ${email.trim()}.`
          : `Thank you, ${name.trim()}! Your inquiry has been delivered to our Colombo studio. We will respond shortly.`,
      });
      setName("");
      setEmail("");
      setMessage("");
      return;
    }

    if (!emailResult.configured) {
      setStatus({
        type: savedToSupabase ? "success" : "warning",
        title: savedToSupabase
          ? "Message Received by acuraFP!"
          : "Email Service Keys Pending",
        detail: savedToSupabase
          ? `Thank you, ${name.trim()}! Your inquiry has been saved directly to our studio desk and our team will respond shortly.`
          : "Add RESEND_API_KEY and COMPANY_EMAIL in Cloudflare Worker Variables & Secrets to activate automated dual-email delivery.",
      });
      if (savedToSupabase) {
        setName("");
        setEmail("");
        setMessage("");
      }
      return;
    }

    setStatus({
      type: "error",
      title: "Unable to Dispatch Email",
      detail:
        emailResult.error ||
        `Please try again shortly or email us directly at ${COMPANY_EMAIL}.`,
    });
  }

  return (
    <div className="bg-[#fcfbf9] min-h-screen">
      {/* Header */}
      <section className="bg-[#0b1d33] text-white bg-blueprint-grid border-b border-[#c5a052]/30 py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#c5a052]/15 border border-[#c5a052]/40 text-[#e7ca84] text-xs font-mono uppercase tracking-[0.18em]">
              <Mail className="w-3.5 h-3.5" />
              Contact Our Colombo Studio
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Let&apos;s Draw Your Next{" "}
              <span className="font-serif italic font-semibold text-gold-italic-dark">
                Property Story.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#bfd0e3] leading-relaxed">
              Have a residential property, commercial development, or ongoing
              agency floor plan workflow in the UK, Australia, Canada, Spain, or
              Sri Lanka? Send us a message and our team will respond promptly.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split Section */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Studio Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#0b1d33] text-white p-8 sm:p-9 border border-[#c5a052]/30 space-y-7">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#c5a052]">
                    Direct Studio Desk
                  </span>
                  <h2 className="mt-2 text-2xl font-bold">
                    Your Space. Our Expertise. Perfectly Presented.
                  </h2>
                  <p className="mt-2 text-sm text-[#b2c2d6] leading-relaxed">
                    Submit your inquiry using the form and you will receive an
                    instant automated thank-you confirmation while your message
                    is routed straight to our studio inbox.
                  </p>
                </div>

                <div className="space-y-5 pt-4 border-t border-white/10 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/8 border border-[#c5a052]/30 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#c5a052]" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Studio Location</p>
                      <p className="text-[#b2c2d6] mt-0.5">
                        Colombo, Sri Lanka
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/8 border border-[#c5a052]/30 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#c5a052]" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Studio Email</p>
                      <a
                        href={`mailto:${COMPANY_EMAIL}`}
                        className="text-[#e7ca84] hover:underline mt-0.5 block"
                      >
                        {COMPANY_EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/8 border border-[#c5a052]/30 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#c5a052]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-white">
                        Phone &amp; WhatsApp
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-[#c5a052]/30 hover:border-[#c5a052]/65 transition-colors whitespace-nowrap">
                          <a
                            href="tel:+94716226472"
                            className="text-[13px] font-medium text-[#f2dba0] hover:text-white transition-colors"
                          >
                            +94 71 622 6472
                          </a>
                          <span className="w-px h-3.5 bg-white/15" />
                          <a
                            href="tel:+94716226472"
                            title="Call +94 71 622 6472"
                            className="text-[#e7ca84] hover:text-white transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href="https://wa.me/94716226472"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="WhatsApp +94 71 622 6472"
                            className="text-[#25D366] hover:text-[#4be383] transition-colors"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5" />
                          </a>
                        </div>

                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/15 hover:border-[#c5a052]/55 transition-colors whitespace-nowrap">
                          <a
                            href="tel:+94112970301"
                            className="text-[13px] font-medium text-[#dce6f2] hover:text-[#f2dba0] transition-colors"
                          >
                            +94 11 297 0301
                          </a>
                          <span className="w-px h-3.5 bg-white/15" />
                          <a
                            href="tel:+94112970301"
                            title="Call +94 11 297 0301"
                            className="text-[#e7ca84] hover:text-white transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/8 border border-[#c5a052]/30 flex items-center justify-center shrink-0">
                      <Globe2 className="w-4 h-4 text-[#c5a052]" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        Primary Markets Served
                      </p>
                      <p className="text-[#b2c2d6] mt-0.5">
                        United Kingdom · Australia · Canada · Spain · Sri Lanka
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/8 border border-[#c5a052]/30 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-[#c5a052]" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        Standard Turnaround
                      </p>
                      <p className="text-[#b2c2d6] mt-0.5">
                        12–24 Hours for 2D Plans · 24–48 Hours for 3D Plans
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <div className="cad-frame rounded-3xl bg-white border border-[#e5e1d5] p-7 sm:p-10 shadow-[0_18px_50px_rgba(11,29,51,0.06)]">
                <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-[#f0ede5]">
                  <div>
                    <h2 className="text-2xl font-bold text-[#0b1d33]">
                      Send Us a Message
                    </h2>
                    <p className="text-sm text-[#5c6d82] mt-1">
                      Tell us about your property or ongoing floor plan needs.
                    </p>
                  </div>
                  {emailActive && (
                    <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Active
                    </span>
                  )}
                </div>

                {/* Status Alert */}
                {status.type !== "idle" && (
                  <div
                    className={`mb-6 rounded-2xl p-4 border flex items-start gap-3 ${
                      status.type === "success"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                        : status.type === "warning"
                        ? "bg-amber-50 border-amber-200 text-amber-900"
                        : "bg-rose-50 border-rose-200 text-rose-900"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    )}
                    <div className="text-sm">
                      <p className="font-bold">{status.title}</p>
                      <p className="mt-1 opacity-90 leading-relaxed">
                        {status.detail}
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-2"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Oliver Bennett"
                        className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-4 py-3 text-sm text-[#0b1d33] placeholder:text-[#96a3b3] focus:outline-none focus:border-[#c5a052] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="oliver@londonrealty.co.uk"
                        className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-4 py-3 text-sm text-[#0b1d33] placeholder:text-[#96a3b3] focus:outline-none focus:border-[#c5a052] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-country"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-2"
                      >
                        Property Market / Country
                      </label>
                      <select
                        id="contact-country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-4 py-3 text-sm text-[#0b1d33] focus:outline-none focus:border-[#c5a052] focus:bg-white transition-colors"
                      >
                        {MARKET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-2"
                      >
                        Floor Plan Service
                      </label>
                      <select
                        id="contact-service"
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-4 py-3 text-sm text-[#0b1d33] focus:outline-none focus:border-[#c5a052] focus:bg-white transition-colors"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-2"
                    >
                      Project Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the property type, estimated floor area, preferred units (sq ft / m²), or monthly volume..."
                      className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-4 py-3 text-sm text-[#0b1d33] placeholder:text-[#96a3b3] focus:outline-none focus:border-[#c5a052] focus:bg-white transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#0b1d33] text-white text-sm font-bold hover:bg-[#143052] disabled:opacity-60 transition-all shadow-lg shadow-[#0b1d33]/15"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#c5a052]" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#c5a052]" />
                        <span>Send Message &amp; Get Confirmation</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#fcfbf9] flex items-center justify-center text-sm text-[#5c6d82]">
          Loading contact studio...
        </div>
      }
    >
      <ContactFormInner />
    </Suspense>
  );
}
