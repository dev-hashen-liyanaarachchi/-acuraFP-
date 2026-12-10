import { SITE_MEDIA_SLOTS } from "./defaultData";
import { getSupabaseClient } from "./supabase";
import type { FloorPlanItem, SiteMediaItem } from "./types";

/**
 * Fetches live floor plans strictly from Supabase `floor_plans`.
 * Never falls back to mock or locally cached data.
 */
export async function fetchFloorPlans(): Promise<{
  items: FloorPlanItem[];
  error?: string;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      items: [],
      error: "Supabase connection is not configured.",
    };
  }

  try {
    const { data, error } = await supabase
      .from("floor_plans")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      return { items: [], error: error.message };
    }

    return { items: (data as FloorPlanItem[]) ?? [] };
  } catch (err) {
    return {
      items: [],
      error:
        err instanceof Error ? err.message : "Failed to load floor plans.",
    };
  }
}

/**
 * Fetches live website showcase media strictly from Supabase `site_media`.
 * Unuploaded slots remain empty (image_url: "") until uploaded in Admin Panel.
 */
export async function fetchSiteMedia(): Promise<Record<string, SiteMediaItem>> {
  const map: Record<string, SiteMediaItem> = {};
  for (const slot of SITE_MEDIA_SLOTS) {
    map[slot.key] = { ...slot };
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return map;
  }

  try {
    const { data, error } = await supabase.from("site_media").select("*");
    if (error || !data) {
      return map;
    }

    for (const row of data as SiteMediaItem[]) {
      if (row.key) {
        map[row.key] = row;
      }
    }
    return map;
  } catch {
    return map;
  }
}
