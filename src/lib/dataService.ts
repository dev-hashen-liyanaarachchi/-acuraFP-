import { DEFAULT_FLOOR_PLANS, DEFAULT_SITE_MEDIA } from "./defaultData";
import { getSupabaseClient } from "./supabase";
import type { FloorPlanItem, SiteMediaItem } from "./types";

export async function fetchFloorPlans(): Promise<{
  items: FloorPlanItem[];
  source: "supabase" | "default";
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { items: DEFAULT_FLOOR_PLANS, source: "default" };
  }

  try {
    const { data, error } = await supabase
      .from("floor_plans")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return { items: DEFAULT_FLOOR_PLANS, source: "default" };
    }

    return { items: data as FloorPlanItem[], source: "supabase" };
  } catch {
    return { items: DEFAULT_FLOOR_PLANS, source: "default" };
  }
}

export async function fetchSiteMedia(): Promise<Record<string, SiteMediaItem>> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return DEFAULT_SITE_MEDIA;
  }

  try {
    const { data, error } = await supabase.from("site_media").select("*");
    if (error || !data || data.length === 0) {
      return DEFAULT_SITE_MEDIA;
    }

    const merged: Record<string, SiteMediaItem> = { ...DEFAULT_SITE_MEDIA };
    for (const row of data as SiteMediaItem[]) {
      if (row.key && row.image_url) {
        merged[row.key] = row;
      }
    }
    return merged;
  } catch {
    return DEFAULT_SITE_MEDIA;
  }
}
