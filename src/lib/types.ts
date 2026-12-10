export type FloorPlanCategory =
  | "2D Floor Plan"
  | "3D Floor Plan"
  | "Site Plan"
  | "Commercial"
  | "Sketch Redraw";

export type MarketCountry =
  | "United Kingdom"
  | "Australia"
  | "Canada"
  | "Spain"
  | "Sri Lanka"
  | "International";

export interface FloorPlanItem {
  id: string;
  title: string;
  category: FloorPlanCategory;
  country: MarketCountry;
  area: string;
  style: string;
  description: string;
  image_url: string;
  storage_path?: string | null;
  featured: boolean;
  sort_order?: number;
  created_at?: string;
}

export interface SiteMediaItem {
  key: string;
  label: string;
  image_url: string;
  storage_path?: string | null;
  updated_at?: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  country?: string;
  service_type?: string;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  created_at: string;
}
