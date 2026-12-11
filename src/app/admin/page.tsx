"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import {
  Shield,
  LogOut,
  Upload,
  Image as ImageIcon,
  Layers,
  Mail,
  Settings,
  Trash2,
  Edit3,
  Star,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowLeft,
  ExternalLink,
  Plus,
  X,
  RefreshCw,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Pagination } from "@/components/Pagination";
import {
  getSupabaseClient,
  isSupabaseConfigured,
  STORAGE_BUCKET,
} from "@/lib/supabase";
import {
  checkEmailServiceStatus,
  COMPANY_EMAIL,
  type EmailServiceStatus,
} from "@/lib/emailjs";
import { SITE_MEDIA_SLOTS } from "@/lib/defaultData";
import type {
  ContactInquiry,
  FloorPlanCategory,
  FloorPlanItem,
  MarketCountry,
  SiteMediaItem,
} from "@/lib/types";

type AdminTab = "portfolio" | "media" | "inquiries" | "integrations";

const CATEGORIES: FloorPlanCategory[] = [
  "2D Floor Plan",
  "3D Floor Plan",
  "Site Plan",
  "Commercial",
  "Sketch Redraw",
];

const COUNTRIES: MarketCountry[] = [
  "United Kingdom",
  "Australia",
  "Canada",
  "Spain",
  "Sri Lanka",
  "International",
];

function buildEmptyMediaMap(): Record<string, SiteMediaItem> {
  const map: Record<string, SiteMediaItem> = {};
  for (const slot of SITE_MEDIA_SLOTS) {
    map[slot.key] = { ...slot };
  }
  return map;
}

export default function AdminPage() {
  const supabaseConfigured = isSupabaseConfigured();
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Login form
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Active tab & toast
  const [activeTab, setActiveTab] = useState<AdminTab>("portfolio");
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Live Supabase data state (zero mock/fallback data)
  const [plans, setPlans] = useState<FloorPlanItem[]>([]);
  const [siteMedia, setSiteMedia] =
    useState<Record<string, SiteMediaItem>>(buildEmptyMediaMap);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [emailStatus, setEmailStatus] = useState<EmailServiceStatus>({
    configured: false,
    provider: "Resend + Cloudflare Worker",
  });

  // Portfolio upload/edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingStoragePath, setEditingStoragePath] = useState<string | null>(
    null
  );
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<FloorPlanCategory>("2D Floor Plan");
  const [country, setCountry] = useState<MarketCountry>("United Kingdom");
  const [area, setArea] = useState("");
  const [style, setStyle] = useState("");
  const [description, setDescription] = useState("");
  const [featured, setFeatured] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [savingPlan, setSavingPlan] = useState(false);
  const [uploadingMediaKey, setUploadingMediaKey] = useState<string | null>(
    null
  );

  // Pagination state
  const PLANS_PER_PAGE = 5;
  const INQUIRIES_PER_PAGE = 5;
  const [plansPage, setPlansPage] = useState(1);
  const [inquiriesPage, setInquiriesPage] = useState(1);

  const totalPlansPages = Math.max(1, Math.ceil(plans.length / PLANS_PER_PAGE));
  const safePlansPage = Math.min(plansPage, totalPlansPages);
  const paginatedPlans = plans.slice(
    (safePlansPage - 1) * PLANS_PER_PAGE,
    safePlansPage * PLANS_PER_PAGE
  );

  const totalInquiriesPages = Math.max(
    1,
    Math.ceil(inquiries.length / INQUIRIES_PER_PAGE)
  );
  const safeInquiriesPage = Math.min(inquiriesPage, totalInquiriesPages);
  const paginatedInquiries = inquiries.slice(
    (safeInquiriesPage - 1) * INQUIRIES_PER_PAGE,
    safeInquiriesPage * INQUIRIES_PER_PAGE
  );

  function showToast(type: "success" | "error", text: string) {
    setToast({ type, text });
    setTimeout(() => setToast(null), 5000);
  }

  // Initialize Supabase Auth listener
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load 100% live Supabase data once authenticated
  useEffect(() => {
    if (session) {
      loadSupabaseData();
      checkEmailServiceStatus().then(setEmailStatus);
    }
  }, [session]);

  async function loadSupabaseData() {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setDataLoading(true);
    try {
      const [plansRes, mediaRes, inqRes] = await Promise.all([
        supabase
          .from("floor_plans")
          .select("*")
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: false }),
        supabase.from("site_media").select("*"),
        supabase
          .from("contact_inquiries")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

      if (plansRes.error) throw new Error(plansRes.error.message);
      setPlans((plansRes.data as FloorPlanItem[]) ?? []);

      const nextMedia = buildEmptyMediaMap();
      if (mediaRes.data) {
        for (const row of mediaRes.data as SiteMediaItem[]) {
          if (row.key) nextMedia[row.key] = row;
        }
      }
      setSiteMedia(nextMedia);

      if (inqRes.error) throw new Error(inqRes.error.message);
      setInquiries((inqRes.data as ContactInquiry[]) ?? []);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error
          ? err.message
          : "Could not fetch Supabase tables. Check schema.sql."
      );
    } finally {
      setDataLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) {
      setLoginError(
        "Supabase environment variables are missing. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY and rebuild."
      );
      return;
    }

    setLoggingIn(true);
    setLoginError("");
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail.trim(),
      password: loginPassword,
    });
    setLoggingIn(false);

    if (error) {
      setLoginError(error.message);
    }
  }

  async function handleLogout() {
    const supabase = getSupabaseClient();
    if (supabase && session) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setPlans([]);
    setInquiries([]);
    setSiteMedia(buildEmptyMediaMap());
  }

  function resetPlanForm() {
    setEditingId(null);
    setEditingStoragePath(null);
    setTitle("");
    setCategory("2D Floor Plan");
    setCountry("United Kingdom");
    setArea("");
    setStyle("");
    setDescription("");
    setFeatured(true);
    setSelectedFile(null);
    setPreviewUrl("");
  }

  function startEditingPlan(plan: FloorPlanItem) {
    setEditingId(plan.id);
    setEditingStoragePath(plan.storage_path ?? null);
    setTitle(plan.title);
    setCategory(plan.category);
    setCountry(plan.country);
    setArea(plan.area || "");
    setStyle(plan.style || "");
    setDescription(plan.description || "");
    setFeatured(Boolean(plan.featured));
    setSelectedFile(null);
    setPreviewUrl(plan.image_url);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleFilePick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  async function uploadToSupabaseStorage(
    file: File,
    folder: string
  ): Promise<{ publicUrl: string; storagePath: string }> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      throw new Error("Supabase is not connected.");
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const storagePath = `${folder}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(storagePath, file, {
        cacheControl: "0",
        upsert: false,
      });

    if (uploadError) {
      throw new Error(uploadError.message);
    }

    const { data } = supabase.storage
      .from(STORAGE_BUCKET)
      .getPublicUrl(storagePath);

    return {
      publicUrl: `${data.publicUrl}?v=${Date.now()}`,
      storagePath,
    };
  }

  async function handleSavePlan(e: React.FormEvent) {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) {
      showToast("error", "Supabase is not connected.");
      return;
    }

    if (!title.trim()) {
      showToast("error", "Please enter a floor plan title.");
      return;
    }
    if (!editingId && !selectedFile) {
      showToast("error", "Please choose a floor plan image to upload.");
      return;
    }

    setSavingPlan(true);
    try {
      let imageUrl = previewUrl;
      let newStoragePath: string | null = null;

      if (selectedFile) {
        const uploaded = await uploadToSupabaseStorage(
          selectedFile,
          "floor-plans"
        );
        imageUrl = uploaded.publicUrl;
        newStoragePath = uploaded.storagePath;
      }

      if (editingId) {
        const updatePayload: Record<string, unknown> = {
          title: title.trim(),
          category,
          country,
          area: area.trim(),
          style: style.trim(),
          description: description.trim(),
          featured,
          image_url: imageUrl,
        };
        if (newStoragePath) {
          updatePayload.storage_path = newStoragePath;
        }

        const { error } = await supabase
          .from("floor_plans")
          .update(updatePayload)
          .eq("id", editingId);
        if (error) throw new Error(error.message);

        // Clean up previous file from Supabase Storage to save 1 GB free space
        if (newStoragePath && editingStoragePath) {
          await supabase.storage
            .from(STORAGE_BUCKET)
            .remove([editingStoragePath]);
        }

        showToast("success", "Floor plan updated and saved to Supabase!");
      } else {
        const { error } = await supabase.from("floor_plans").insert([
          {
            title: title.trim(),
            category,
            country,
            area: area.trim(),
            style: style.trim(),
            description: description.trim(),
            featured,
            image_url: imageUrl,
            storage_path: newStoragePath,
          },
        ]);
        if (error) throw new Error(error.message);
        showToast("success", "New floor plan uploaded to Supabase!");
      }

      resetPlanForm();
      await loadSupabaseData();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to save floor plan."
      );
    } finally {
      setSavingPlan(false);
    }
  }

  async function handleDeletePlan(plan: FloorPlanItem) {
    if (!window.confirm(`Delete "${plan.title}"? This cannot be undone.`)) {
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) return;

    try {
      if (plan.storage_path) {
        await supabase.storage.from(STORAGE_BUCKET).remove([plan.storage_path]);
      }
      const { error } = await supabase
        .from("floor_plans")
        .delete()
        .eq("id", plan.id);
      if (error) throw new Error(error.message);
      setPlans((prev) => prev.filter((p) => p.id !== plan.id));
      showToast("success", "Floor plan & storage image deleted.");
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Could not delete floor plan."
      );
    }
  }

  async function handleToggleFeatured(plan: FloorPlanItem) {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const nextVal = !plan.featured;

    const { error } = await supabase
      .from("floor_plans")
      .update({ featured: nextVal })
      .eq("id", plan.id);

    if (error) {
      showToast("error", error.message);
    } else {
      setPlans((prev) =>
        prev.map((p) => (p.id === plan.id ? { ...p, featured: nextVal } : p))
      );
    }
  }

  async function handleReplaceSiteMedia(
    mediaItem: SiteMediaItem,
    file: File | undefined
  ) {
    if (!file) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setUploadingMediaKey(mediaItem.key);
    try {
      const previousPath = mediaItem.storage_path;
      const uploaded = await uploadToSupabaseStorage(file, "site-media");

      const { error } = await supabase.from("site_media").upsert(
        {
          key: mediaItem.key,
          label: mediaItem.label,
          image_url: uploaded.publicUrl,
          storage_path: uploaded.storagePath,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "key" }
      );

      if (error) throw new Error(error.message);

      // Remove old file from Supabase Storage to keep 1 GB bucket clean
      if (previousPath && previousPath !== uploaded.storagePath) {
        await supabase.storage.from(STORAGE_BUCKET).remove([previousPath]);
      }

      showToast("success", `${mediaItem.label} updated live in Supabase!`);
      await loadSupabaseData();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to upload media image."
      );
    } finally {
      setUploadingMediaKey(null);
    }
  }

  async function handleClearSiteMedia(mediaItem: SiteMediaItem) {
    if (!mediaItem.image_url) return;
    if (!window.confirm(`Remove uploaded image for "${mediaItem.label}"?`)) {
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) return;

    setUploadingMediaKey(mediaItem.key);
    try {
      if (mediaItem.storage_path) {
        await supabase.storage
          .from(STORAGE_BUCKET)
          .remove([mediaItem.storage_path]);
      }
      const { error } = await supabase
        .from("site_media")
        .delete()
        .eq("key", mediaItem.key);
      if (error) throw new Error(error.message);

      showToast("success", `Removed image from ${mediaItem.label}.`);
      await loadSupabaseData();
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to remove image."
      );
    } finally {
      setUploadingMediaKey(null);
    }
  }

  async function handleUpdateInquiryStatus(
    id: string,
    status: ContactInquiry["status"]
  ) {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase
      .from("contact_inquiries")
      .update({ status })
      .eq("id", id);
    if (!error) {
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
      );
    }
  }

  async function handleDeleteInquiry(id: string) {
    if (!window.confirm("Delete this client inquiry?")) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase
      .from("contact_inquiries")
      .delete()
      .eq("id", id);
    if (!error) {
      setInquiries((prev) => prev.filter((inq) => inq.id !== id));
      showToast("success", "Inquiry deleted.");
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0b1d33] flex items-center justify-center text-white">
        <Loader2 className="w-6 h-6 animate-spin text-[#c5a052]" />
      </div>
    );
  }

  // ===========================================================================
  // ADMIN LOGIN GATE (100% Live Supabase Auth — No Demo Mode)
  // ===========================================================================
  if (!session) {
    return (
      <div className="min-h-screen bg-[#0b1d33] bg-blueprint-grid flex flex-col items-center justify-center p-5">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center">
            <Link href="/" className="inline-block">
              <BrandLogo variant="dark" showTagline />
            </Link>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-2xl border border-[#c5a052]/35 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0b1d33] text-[#c5a052] flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#0b1d33]">
                  acuraFP Admin Portal
                </h1>
                <p className="text-xs text-[#5c6d82]">
                  Manage live Supabase floor plans, website images &amp; client
                  inquiries
                </p>
              </div>
            </div>

            {!supabaseConfigured && (
              <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-xs text-rose-900 space-y-1.5">
                <p className="font-bold flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  Supabase Environment Variables Missing
                </p>
                <p className="leading-relaxed">
                  Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                  <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in your build
                  environment and rebuild to enable Admin login.
                </p>
              </div>
            )}

            {loginError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-1.5">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@acurafp.com"
                  className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-4 py-3 text-sm text-[#0b1d33] focus:outline-none focus:border-[#c5a052]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-4 py-3 text-sm text-[#0b1d33] focus:outline-none focus:border-[#c5a052]"
                />
              </div>

              <button
                type="submit"
                disabled={loggingIn || !supabaseConfigured}
                className="w-full py-3 rounded-full bg-[#0b1d33] text-white text-sm font-bold hover:bg-[#143052] disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
              >
                {loggingIn && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Sign In with Supabase</span>
              </button>
            </form>
          </div>

          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#b5c4d6] hover:text-[#e7ca84]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to acuraFP Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ===========================================================================
  // AUTHENTICATED LIVE SUPABASE ADMIN DASHBOARD
  // ===========================================================================
  return (
    <div className="min-h-screen bg-[#f6f4ee] text-[#0b1d33]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 bg-[#0b1d33] text-white border-b border-[#c5a052]/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo variant="dark" />
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[11px] font-mono">
              LIVE SUPABASE
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadSupabaseData}
              disabled={dataLoading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
              title="Refresh live data from Supabase"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#c5a052] ${
                  dataLoading ? "animate-spin" : ""
                }`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#c5a052]" />
              <span className="hidden sm:inline">View Live Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/20 hover:border-[#c5a052] text-xs font-semibold text-[#d5e0ec] hover:text-[#e7ca84] transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Toast Notification */}
        {toast && (
          <div
            className={`rounded-2xl p-4 border flex items-center justify-between gap-3 shadow-sm ${
              toast.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-rose-50 border-rose-200 text-rose-900"
            }`}
          >
            <div className="flex items-center gap-2.5 text-sm font-medium">
              {toast.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600" />
              )}
              <span>{toast.text}</span>
            </div>
            <button type="button" onClick={() => setToast(null)}>
              <X className="w-4 h-4 opacity-60 hover:opacity-100" />
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-[#e5e1d5] shadow-xs">
          {[
            {
              id: "portfolio" as const,
              label: `Floor Plans (${plans.length})`,
              icon: Layers,
            },
            {
              id: "media" as const,
              label: "Website Images",
              icon: ImageIcon,
            },
            {
              id: "inquiries" as const,
              label: `Client Inquiries (${inquiries.length})`,
              icon: Mail,
            },
            {
              id: "integrations" as const,
              label: "System Status",
              icon: Settings,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#0b1d33] text-white shadow-xs"
                    : "text-[#4b5d73] hover:bg-[#f6f4ee]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    active ? "text-[#c5a052]" : "text-[#8795a6]"
                  }`}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ===================================================================
            TAB 1: FLOOR PLANS PORTFOLIO MANAGER
        ==================================================================== */}
        {activeTab === "portfolio" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Upload / Edit Form */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-[#e5e1d5] p-6 sm:p-7 shadow-xs">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#f0ede5]">
                <h2 className="text-lg font-bold text-[#0b1d33] flex items-center gap-2">
                  {editingId ? (
                    <Edit3 className="w-4 h-4 text-[#c5a052]" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#c5a052]" />
                  )}
                  <span>
                    {editingId ? "Edit Floor Plan" : "Upload New Floor Plan"}
                  </span>
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetPlanForm}
                    className="text-xs font-semibold text-[#5c6d82] hover:text-[#0b1d33]"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleSavePlan} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-2">
                    Floor Plan Image {editingId ? "(Optional to replace)" : "*"}
                  </label>
                  <label className="group block cursor-pointer rounded-2xl border-2 border-dashed border-[#d8d2c3] hover:border-[#c5a052] bg-[#fcfbf9] p-4 text-center transition-colors">
                    {previewUrl ? (
                      <div className="space-y-2">
                        <img
                          src={previewUrl}
                          alt="Floor plan preview"
                          className="w-full h-44 object-cover rounded-xl border border-[#ece8dd]"
                        />
                        <p className="text-xs text-[#a6823a] font-semibold">
                          Click to choose a different image
                        </p>
                      </div>
                    ) : (
                      <div className="py-6 space-y-2">
                        <Upload className="w-7 h-7 mx-auto text-[#c5a052]" />
                        <p className="text-sm font-semibold text-[#0b1d33]">
                          Click to upload floor plan image
                        </p>
                        <p className="text-xs text-[#7d8da1]">
                          Stored directly in Supabase Storage (acurafp-media)
                        </p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFilePick}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-1.5">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Chelsea Townhouse | 2D RICS Plan"
                    className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#c5a052]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-1.5">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as FloorPlanCategory)
                      }
                      className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-3 py-2.5 text-sm focus:outline-none focus:border-[#c5a052]"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-1.5">
                      Client Market
                    </label>
                    <select
                      value={country}
                      onChange={(e) =>
                        setCountry(e.target.value as MarketCountry)
                      }
                      className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-3 py-2.5 text-sm focus:outline-none focus:border-[#c5a052]"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-1.5">
                      Floor Area
                    </label>
                    <input
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="2,450 sq ft / 228 m²"
                      className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#c5a052]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-1.5">
                      Drafting Style
                    </label>
                    <input
                      type="text"
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                      placeholder="Navy & Gold CAD"
                      className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#c5a052]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0b1d33] mb-1.5">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Brief description of the floor plan deliverables and market standard..."
                    className="w-full rounded-xl border border-[#dcd6c8] bg-[#fcfbf9] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#c5a052]"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-sm font-medium text-[#0b1d33] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 accent-[#0b1d33]"
                  />
                  <span>Feature on Home Page Showcase</span>
                </label>

                <button
                  type="submit"
                  disabled={savingPlan}
                  className="w-full py-3 rounded-full bg-[#0b1d33] text-white text-sm font-bold hover:bg-[#143052] disabled:opacity-60 flex items-center justify-center gap-2 transition-colors"
                >
                  {savingPlan ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#c5a052]" />
                      <span>Uploading to Supabase...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 text-[#c5a052]" />
                      <span>
                        {editingId ? "Save Changes" : "Publish Floor Plan"}
                      </span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Existing Floor Plans List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#0b1d33]">
                  Live Supabase Floor Plans
                </h2>
                {dataLoading && (
                  <Loader2 className="w-4 h-4 animate-spin text-[#c5a052]" />
                )}
              </div>

              {plans.length === 0 ? (
                <div className="rounded-3xl bg-white border border-[#e5e1d5] p-10 text-center text-sm text-[#5c6d82]">
                  No floor plans in Supabase yet. Upload your first real floor
                  plan using the form on the left!
                </div>
              ) : (
                <div className="space-y-4">
                  {paginatedPlans.map((plan) => (
                    <div
                      key={plan.id}
                      className="rounded-2xl bg-white border border-[#e5e1d5] p-4 flex flex-col sm:flex-row gap-4 shadow-xs"
                    >
                      <img
                        src={plan.image_url}
                        alt={plan.title}
                        className="w-full sm:w-40 h-28 object-cover rounded-xl bg-[#f8f7f4] shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <span className="px-2 py-0.5 rounded-full bg-[#0b1d33] text-[#e7ca84] text-[10px] font-mono">
                              {plan.category}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#f3ede0] text-[#0b1d33] text-[10px] font-semibold">
                              {plan.country}
                            </span>
                            {plan.area && (
                              <span className="text-[10px] font-mono text-[#7d8da1]">
                                · {plan.area}
                              </span>
                            )}
                          </div>
                          <h3 className="font-bold text-sm text-[#0b1d33] truncate">
                            {plan.title}
                          </h3>
                          {plan.description && (
                            <p className="text-xs text-[#5c6d82] line-clamp-2 mt-1">
                              {plan.description}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#f2efe8]">
                          <button
                            type="button"
                            onClick={() => handleToggleFeatured(plan)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                              plan.featured
                                ? "bg-[#f6eedb] text-[#9b762e]"
                                : "bg-[#f5f3ee] text-[#6d7e92]"
                            }`}
                          >
                            <Star
                              className={`w-3.5 h-3.5 ${
                                plan.featured
                                  ? "fill-[#c5a052] text-[#c5a052]"
                                  : ""
                              }`}
                            />
                            <span>{plan.featured ? "Featured" : "Feature"}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => startEditingPlan(plan)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f5f3ee] hover:bg-[#eae5d8] text-xs font-semibold text-[#0b1d33]"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeletePlan(plan)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 ml-auto"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <Pagination
                    currentPage={safePlansPage}
                    totalItems={plans.length}
                    pageSize={PLANS_PER_PAGE}
                    onPageChange={(p) => {
                      setPlansPage(p);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    itemLabel="floor plans"
                    alwaysShow
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 2: WEBSITE SHOWCASE MEDIA MANAGER (Hero / About / Services)
        ==================================================================== */}
        {activeTab === "media" && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-[#0b1d33]">
                Website Hero, About &amp; Services Images
              </h2>
              <p className="text-sm text-[#5c6d82] mt-1">
                Every image below is stored 100% in Supabase Storage (
                <code>acurafp-media</code>). Replacing an image automatically
                deletes the old file to preserve your 1 GB free storage.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SITE_MEDIA_SLOTS.map((slot) => {
                const item = siteMedia[slot.key] ?? slot;
                const isUploading = uploadingMediaKey === item.key;
                return (
                  <div
                    key={item.key}
                    className="rounded-3xl bg-white border border-[#e5e1d5] overflow-hidden shadow-xs flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-[#f8f7f4] relative flex items-center justify-center">
                      {item.image_url ? (
                        <img
                          src={item.image_url}
                          alt={item.label}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center p-4 text-xs text-[#7d8da1] space-y-1.5">
                          <ImageIcon className="w-7 h-7 mx-auto text-[#c5a052]/70" />
                          <p className="font-semibold text-[#0b1d33]">
                            No Image Uploaded Yet
                          </p>
                          <p>Upload an image below to show live</p>
                        </div>
                      )}
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0b1d33]/85 text-[#e7ca84] text-[10px] font-mono">
                        {item.key}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <h3 className="text-sm font-bold text-[#0b1d33]">
                        {item.label}
                      </h3>

                      <div className="flex items-center gap-2">
                        <label className="cursor-pointer flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#0b1d33] text-white text-xs font-bold hover:bg-[#143052] transition-colors">
                          {isUploading ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#c5a052]" />
                              <span>Uploading...</span>
                            </>
                          ) : (
                            <>
                              <Upload className="w-3.5 h-3.5 text-[#c5a052]" />
                              <span>
                                {item.image_url
                                  ? "Replace Image"
                                  : "Upload Image"}
                              </span>
                            </>
                          )}
                          <input
                            type="file"
                            accept="image/*"
                            disabled={isUploading}
                            onChange={(e) =>
                              handleReplaceSiteMedia(item, e.target.files?.[0])
                            }
                            className="hidden"
                          />
                        </label>

                        {item.image_url && (
                          <button
                            type="button"
                            disabled={isUploading}
                            onClick={() => handleClearSiteMedia(item)}
                            className="p-2.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors"
                            title="Remove uploaded image"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 3: CLIENT INQUIRIES
        ==================================================================== */}
        {activeTab === "inquiries" && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#0b1d33]">
              Live Contact Us Inquiries
            </h2>

            {inquiries.length === 0 ? (
              <div className="rounded-3xl bg-white border border-[#e5e1d5] p-12 text-center text-sm text-[#5c6d82]">
                No client inquiries recorded yet. Messages submitted from the
                Contact Us page will appear here live from Supabase.
              </div>
            ) : (
              <div className="space-y-4">
                {paginatedInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-2xl bg-white border border-[#e5e1d5] p-6 shadow-xs space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-base text-[#0b1d33]">
                            {inq.name}
                          </h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold ${
                              inq.status === "new"
                                ? "bg-amber-100 text-amber-900"
                                : inq.status === "replied"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {inq.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#5c6d82] mt-0.5">
                          {inq.email}
                          {inq.country ? ` · ${inq.country}` : ""}
                          {inq.service_type ? ` · ${inq.service_type}` : ""}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={inq.status}
                          onChange={(e) =>
                            handleUpdateInquiryStatus(
                              inq.id,
                              e.target.value as ContactInquiry["status"]
                            )
                          }
                          className="rounded-lg border border-[#dcd6c8] bg-[#fcfbf9] px-2.5 py-1.5 text-xs font-semibold text-[#0b1d33]"
                        >
                          <option value="new">New</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                          <option value="archived">Archived</option>
                        </select>
                        <a
                          href={`mailto:${inq.email}?subject=${encodeURIComponent(
                            `Re: Your Floor Plan Inquiry | acuraFP`
                          )}`}
                          className="px-3 py-1.5 rounded-lg bg-[#0b1d33] text-white text-xs font-semibold hover:bg-[#143052]"
                        >
                          Reply
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(inq.id)}
                          className="p-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100"
                          title="Delete inquiry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-[#33455b] bg-[#fcfbf9] rounded-xl p-4 border border-[#f0ede5] leading-relaxed whitespace-pre-wrap">
                      {inq.message}
                    </p>
                  </div>
                ))}

                <Pagination
                  currentPage={safeInquiriesPage}
                  totalItems={inquiries.length}
                  pageSize={INQUIRIES_PER_PAGE}
                  onPageChange={(p) => {
                    setInquiriesPage(p);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  itemLabel="inquiries"
                  alwaysShow
                />
              </div>
            )}
          </div>
        )}

        {/* ===================================================================
            TAB 4: SYSTEM STATUS
        ==================================================================== */}
        {activeTab === "integrations" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-[#e5e1d5] p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-[#0b1d33]">
                  Supabase Live Database &amp; Storage (1 GB)
                </h3>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-100 text-emerald-800">
                  100% LIVE
                </span>
              </div>
              <p className="text-sm text-[#56687c] leading-relaxed">
                All portfolio floor plans, editable site images, and contact
                inquiries run strictly against Supabase with{" "}
                <code>cache: &quot;no-store&quot;</code> and zero mock or local
                storage caching. Old storage files are automatically cleaned up
                when images are replaced or deleted.
              </p>
              <div className="rounded-xl bg-[#f8f7f4] border border-[#ece8dd] p-4 text-xs font-mono space-y-1 text-[#33455b]">
                <p>Storage Bucket: {STORAGE_BUCKET}</p>
                <p>Published Floor Plans: {plans.length}</p>
                <p>
                  Uploaded Site Media Slots:{" "}
                  {Object.values(siteMedia).filter((m) => m.image_url).length} /{" "}
                  {SITE_MEDIA_SLOTS.length}
                </p>
                <p>Stored Inquiries: {inquiries.length}</p>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#e5e1d5] p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-[#0b1d33]">
                  Resend + Cloudflare Worker Email
                </h3>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                    emailStatus.configured
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {emailStatus.configured ? "ACTIVE" : "PENDING SECRETS"}
                </span>
              </div>
              <p className="text-sm text-[#56687c] leading-relaxed">
                Sends branded HTML inquiry notifications to your company inbox
                and dispatches an automated acuraFP Thank-You reply to every
                client from <strong>{COMPANY_EMAIL}</strong>.
              </p>
              <div className="rounded-xl bg-[#f8f7f4] border border-[#ece8dd] p-4 text-xs font-mono space-y-1 text-[#33455b]">
                <p>Provider: {emailStatus.provider}</p>
                <p>
                  Status:{" "}
                  {emailStatus.configured
                    ? "Connected & Sending Live"
                    : "Add RESEND_API_KEY & COMPANY_EMAIL in Cloudflare Secrets"}
                </p>
                <p>Endpoint: POST /api/contact (3,000 free emails/month)</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
