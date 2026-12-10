import type { FloorPlanItem, SiteMediaItem } from "./types";

export const DEFAULT_SITE_MEDIA: Record<string, SiteMediaItem> = {
  hero_2d: {
    key: "hero_2d",
    label: "Hero Showcase — 2D Architectural Plan",
    image_url: "/images/uk-2d-floorplan.jpg",
  },
  hero_3d: {
    key: "hero_3d",
    label: "Hero Showcase — 3D Isometric Plan",
    image_url: "/images/au-3d-floorplan.jpg",
  },
  about_showcase: {
    key: "about_showcase",
    label: "About Page — Architectural Showcase",
    image_url: "/images/es-site-plan.jpg",
  },
  service_2d: {
    key: "service_2d",
    label: "Service Image — 2D Floor Plans",
    image_url: "/images/uk-2d-floorplan.jpg",
  },
  service_3d: {
    key: "service_3d",
    label: "Service Image — 3D Isometric Floor Plans",
    image_url: "/images/au-3d-floorplan.jpg",
  },
  service_site: {
    key: "service_site",
    label: "Service Image — Site & Master Plans",
    image_url: "/images/es-site-plan.jpg",
  },
  service_commercial: {
    key: "service_commercial",
    label: "Service Image — Commercial & Blueprints",
    image_url: "/images/ca-commercial-plan.jpg",
  },
};

export const DEFAULT_FLOOR_PLANS: FloorPlanItem[] = [
  {
    id: "demo-uk-detached",
    title: "Kensington Detached Residence — 2D RICS Plan",
    category: "2D Floor Plan",
    country: "United Kingdom",
    area: "2,640 sq ft / 245 m²",
    style: "Architectural Navy & Gold CAD",
    description:
      "Precision RICS-aligned 2D marketing floor plan featuring dual imperial/metric dimensions, clear structural walls, door swings, compass rose, and curated interior spatial flow for a luxury London residential listing.",
    image_url: "/images/uk-2d-floorplan.jpg",
    featured: true,
    sort_order: 1,
  },
  {
    id: "demo-au-coastal",
    title: "Byron Bay Coastal Villa — 3D Isometric Cutaway",
    category: "3D Floor Plan",
    country: "Australia",
    area: "312 m² / 3,358 sq ft",
    style: "Photorealistic Timber & Daylight 3D",
    description:
      "Furnished 3D isometric floor plan crafted for an Australian coastal agency, showcasing indoor-outdoor alfresco transitions, natural oak textures, designer kitchen island, and plunge pool orientation.",
    image_url: "/images/au-3d-floorplan.jpg",
    featured: true,
    sort_order: 2,
  },
  {
    id: "demo-es-villa",
    title: "Marbella Mediterranean Estate — Master Site Plan",
    category: "Site Plan",
    country: "Spain",
    area: "1,180 m² Plot / 420 m² Built",
    style: "European Architectural Master Plan",
    description:
      "Full property site and ground layout rendering for a Costa del Sol villa, detailing courtyard architecture, landscaped olive groves, swimming pool terrace, driveway approach, and European metric boundaries.",
    image_url: "/images/es-site-plan.jpg",
    featured: true,
    sort_order: 3,
  },
  {
    id: "demo-ca-commercial",
    title: "Toronto Executive Suite — Commercial Leasing Plan",
    category: "Commercial",
    country: "Canada",
    area: "4,850 sq ft / 451 m²",
    style: "BOMA Blueprint Vector Layout",
    description:
      "High-contrast architectural commercial floor plan designed for a Canadian brokerage, highlighting executive boardrooms, glass-partitioned suites, reception lounge, and clear circulation paths.",
    image_url: "/images/ca-commercial-plan.jpg",
    featured: true,
    sort_order: 4,
  },
];

export const INTERNATIONAL_MARKETS = [
  {
    code: "UK",
    country: "United Kingdom",
    standard: "RICS / IPMS Standards",
    units: "Dual ft/in & Metric m²",
    detail:
      "Rightmove & Zoopla-ready marketing plans with UK room naming conventions, GIA/NIA totals, and agency disclaimers.",
  },
  {
    code: "AU",
    country: "Australia",
    standard: "PCA & REA Ready",
    units: "Metric (m²) & Site Context",
    detail:
      "Clean, bright layouts tailored for realestate.com.au & Domain featuring alfresco zones, north indicators, and site boundaries.",
  },
  {
    code: "CA",
    country: "Canada",
    standard: "RMS & BOMA Aligned",
    units: "Imperial (sq ft) & Metric",
    detail:
      "MLS-compliant residential and commercial plans with crisp level separations, room dimensions, and brokerage branding.",
  },
  {
    code: "ES",
    country: "Spain & Europe",
    standard: "EU Architectural Metric",
    units: "Metric (m²) & Terraces",
    detail:
      "Tailored for Idealista and luxury Mediterranean estates—highlighting terraces, pools, courtyards, and bilingual labels.",
  },
  {
    code: "LK",
    country: "Sri Lanka",
    standard: "Colombo Studio HQ",
    units: "Metric & Perch / sq ft",
    detail:
      "Dedicated support for Colombo luxury residences, condominiums, and commercial developments with local architectural expertise.",
  },
];

export const SERVICES_CATALOG = [
  {
    id: "2d-floor-plans",
    number: "01",
    title: "2D Architectural Floor Plans",
    subtitle: "Clarity, Accuracy & Agency-Ready Polish",
    mediaKey: "service_2d",
    turnaround: "12–24 Hours",
    description:
      "Crystal-clear 2D residential and apartment floor plans engineered to make every room immediately understandable. Delivered in monochrome, subtle textured color, or matched strictly to your agency's brand guidelines.",
    deliverables: [
      "Dual Imperial (ft/in) & Metric (m²) options",
      "Fixed fixtures, furniture layouts & door swings",
      "Compass rose, scale bar & custom agency logo",
      "High-resolution PNG, JPG, PDF & SVG vector files",
    ],
  },
  {
    id: "3d-floor-plans",
    number: "02",
    title: "3D Isometric & Color Floor Plans",
    subtitle: "Bring Spaces to Life Before the First Viewing",
    mediaKey: "service_3d",
    turnaround: "24–48 Hours",
    description:
      "Elevated 3D cutaway floor plans with realistic textures, curated contemporary furniture, flooring finishes, and natural lighting—helping buyers emotionally connect with properties online.",
    deliverables: [
      "Top-down 3D or angled isometric viewpoints",
      "Custom flooring, cabinetry & landscape finishes",
      "Daylight shadows for depth and spatial proportion",
      "Print-ready & web-optimized real estate assets",
    ],
  },
  {
    id: "site-master-plans",
    number: "03",
    title: "Site Plans & Property Lot Layouts",
    subtitle: "Full Exterior Context & Architectural Appeal",
    mediaKey: "service_site",
    turnaround: "24 Hours",
    description:
      "Showcase the full potential of villas, estates, and land developments with precision site plans highlighting gardens, pools, driveways, boundaries, and neighboring context.",
    deliverables: [
      "Combined house footprint + full land parcel context",
      "Landscaping, pools, patios & parking bays",
      "North orientation & boundary measurements",
      "Ideal for Australian, Spanish & UK luxury homes",
    ],
  },
  {
    id: "commercial-development",
    number: "04",
    title: "Commercial & Development Floor Plans",
    subtitle: "Built for Brokers, Architects & Developers",
    mediaKey: "service_commercial",
    turnaround: "24–48 Hours",
    description:
      "Accurate, scalable floor plans for office towers, retail units, hospitality venues, and multi-unit residential developments—designed to strengthen leasing decks and investor brochures.",
    deliverables: [
      "Multi-floor & tenancy split configurations",
      "BOMA / RICS / PCA area schedule alignment",
      "Blueprint navy or crisp white presentation styles",
      "CAD (DWG) & editable vector outputs on request",
    ],
  },
  {
    id: "sketch-matterport-redraw",
    number: "05",
    title: "Sketch, Matterport & LiDAR Redraws",
    subtitle: "From Rough Scan to Publication-Grade Plan",
    mediaKey: "service_2d",
    turnaround: "12–24 Hours",
    description:
      "Send us hand-drawn site sketches, Matterport tours, CubiCasa exports, iGuide scans, or aged architectural PDFs—our Colombo drafting specialists redraw them into sharp, cohesive marketing floor plans.",
    deliverables: [
      "Works with Matterport, iGuide, CubiCasa & hand sketches",
      "Strict two-stage quality assurance verification",
      "Fast overnight turnaround for UK, AU, CA & ES teams",
      "Unlimited minor revisions until 100% accurate",
    ],
  },
];
