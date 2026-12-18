export interface NCRCity {
  slug: string;
  name: string;
  nameHi: string;
  state: string;
  zone: "Delhi" | "Haryana NCR" | "UP NCR" | "Rajasthan NCR";
  activeWorkers: number;
  verifiedDealers: number;
  avgArrivalMins: number;
  popularAreas: string[];
  seoTitle: string;
  seoDescription: string;
  heroSummary: string;
  localInsights: string;
}

export const NCR_CITIES: NCRCity[] = [
  {
    slug: "delhi",
    name: "Delhi (All Zones)",
    nameHi: "दिल्ली (सभी ज़ोन)",
    state: "NCT of Delhi",
    zone: "Delhi",
    activeWorkers: 1450,
    verifiedDealers: 210,
    avgArrivalMins: 35,
    popularAreas: ["Dwarka", "Rohini", "South Delhi / Saket", "Janakpuri", "Mayur Vihar", "Lajpat Nagar", "Pitampura", "Chattarpur"],
    seoTitle: "Hire Verified Construction Workers & Material Dealers in Delhi | WorkerSathi.com",
    seoDescription: "Find Aadhaar & OTP-verified masons, electricians, plumbers, contractors, and GST material dealers within 5 km across South, North, East, West & Central Delhi.",
    heroSummary: "Instant 5 km verified workforce & bulk building material supply across Dwarka, South Delhi, Rohini, East & West Delhi.",
    localInsights: "Delhi's dense builder-floor renovations and MCD-approved plot reconstructions require compact transit mixers, silent demolition breakers, and punctual Aadhaar-verified trade teams.",
  },
  {
    slug: "gurugram",
    name: "Gurugram (Gurgaon)",
    nameHi: "गुरुग्राम (गुड़गांव)",
    state: "Haryana",
    zone: "Haryana NCR",
    activeWorkers: 1180,
    verifiedDealers: 165,
    avgArrivalMins: 30,
    popularAreas: ["Sector 56 & 57", "DLF Phase 1–5", "Sohna Road", "Golf Course Ext. Rd", "Palam Vihar", "Dwarka Expressway", "Sector 45", "IMT Manesar"],
    seoTitle: "Construction Workers, Mistri & Building Materials in Gurugram | WorkerSathi.com",
    seoDescription: "Book verified construction workers within 5 km in Gurugram (DLF, Sohna Road, Sector 56, Dwarka Expressway) + compare cement & TMT steel dealer quotes.",
    heroSummary: "Serving luxury kothis, builder floors & commercial sites across DLF Phases, Sohna Road, Dwarka Expressway, and New Gurgaon.",
    localInsights: "Gurugram leads NCR in 4-floor stilt+4 builder floor construction and luxury interior renovations—requiring specialist Italian marble tile workers, POP crews, and direct RMC pumps.",
  },
  {
    slug: "noida",
    name: "Noida",
    nameHi: "नोएडा",
    state: "Uttar Pradesh",
    zone: "UP NCR",
    activeWorkers: 940,
    verifiedDealers: 138,
    avgArrivalMins: 35,
    popularAreas: ["Sector 18 & 15", "Sector 62 & 63", "Sector 75–79", "Sector 137 & Expressway", "Sector 44 & 50", "Sector 150"],
    seoTitle: "Verified Construction Workers & Material Suppliers in Noida | WorkerSathi.com",
    seoDescription: "Hire verified masons, carpenters, painters, electricians & bulk cement/steel dealers across Noida Sectors 15 to 150 with OTP verification.",
    heroSummary: "Fast local worker dispatch and verified material deliveries across Noida Sectors 15–150 and Noida Expressway.",
    localInsights: "Noida's mix of residential society interiors, independent sector plots, and IT commercial fit-outs creates high demand for modular carpenters, electricians, painters, and tile craftsmen.",
  },
  {
    slug: "greater-noida",
    name: "Greater Noida & Noida Ext.",
    nameHi: "ग्रेटर नोएडा व नोएडा एक्सटेंशन",
    state: "Uttar Pradesh",
    zone: "UP NCR",
    activeWorkers: 620,
    verifiedDealers: 95,
    avgArrivalMins: 40,
    popularAreas: ["Noida Extension (Techzone 4)", "Pari Chowk", "Alpha / Beta / Gamma Sectors", "Knowledge Park", "Yamuna Expressway", "Jewar Corridor"],
    seoTitle: "Construction Workers, Contractors & Materials in Greater Noida | WorkerSathi.com",
    seoDescription: "Find verified construction labour, shuttering teams, bar benders, JCB rentals & material dealers in Greater Noida, Noida Extension & Yamuna Expressway.",
    heroSummary: "Dedicated civil workforce, shuttering crews, and wholesale material supply for Greater Noida, Techzone & Jewar Expressway projects.",
    localInsights: "Rapid plot development along Yamuna Expressway and Noida Extension drives peak demand for turnkey contractors, AAC blocks, TMT steel, and JCB earthmoving equipment.",
  },
  {
    slug: "ghaziabad",
    name: "Ghaziabad",
    nameHi: "गाज़ियाबाद",
    state: "Uttar Pradesh",
    zone: "UP NCR",
    activeWorkers: 710,
    verifiedDealers: 112,
    avgArrivalMins: 35,
    popularAreas: ["Indirapuram", "Vaishali", "Vasundhara", "Raj Nagar Extension", "Crossings Republik", "Kaushambi", "Kavi Nagar"],
    seoTitle: "Hire Construction Workers & Building Material Dealers in Ghaziabad | WorkerSathi.com",
    seoDescription: "Book verified mistri, plumbers, electricians, painters & building material dealers in Indirapuram, Vaishali, Raj Nagar Extension & Ghaziabad.",
    heroSummary: "Trusted skilled trades & direct wholesale building material rates for Indirapuram, Vaishali, Vasundhara & Raj Nagar Extension.",
    localInsights: "Ghaziabad offers strong steel and hardware wholesale hubs—WorkerSathi helps homeowners compare direct yard pricing with weighbridge-verified delivery.",
  },
  {
    slug: "faridabad",
    name: "Faridabad",
    nameHi: "फरीदाबाद",
    state: "Haryana",
    zone: "Haryana NCR",
    activeWorkers: 680,
    verifiedDealers: 108,
    avgArrivalMins: 35,
    popularAreas: ["Greater Faridabad (Neharpar)", "Sector 15 & 16", "NIT Faridabad", "Sector 21C", "Greenfields Colony", "Ballabhgarh"],
    seoTitle: "Construction Workers & Material Suppliers in Faridabad | WorkerSathi.com",
    seoDescription: "Find OTP-verified masons, labour, welders, contractors & wholesale construction materials in Faridabad, Neharpar & Ballabhgarh.",
    heroSummary: "Complete workforce, fabrication welders, and heavy machinery rentals serving Greater Faridabad, NIT, Sector 15–21 & Ballabhgarh.",
    localInsights: "With booming plot constructions in Neharpar (Greater Faridabad) and industrial sheds in Ballabhgarh, verified bar benders, shuttering teams, and MS welders are available daily.",
  },
  {
    slug: "haryana-ncr",
    name: "Haryana NCR (Sonipat, Rohtak, Bahadurgarh, Palwal)",
    nameHi: "हरियाणा एनसीआर (सोनीपत, रोहतक, बहादुरगढ़, पलवल)",
    state: "Haryana",
    zone: "Haryana NCR",
    activeWorkers: 890,
    verifiedDealers: 140,
    avgArrivalMins: 45,
    popularAreas: ["Sonipat & Kundli", "Bahadurgarh", "Rohtak", "Jhajjar", "Palwal", "Rewari", "Panipat", "Sohna"],
    seoTitle: "Haryana NCR Construction Workers & Materials (Sonipat, Bahadurgarh, Rohtak) | WorkerSathi.com",
    seoDescription: "Verified construction workers, turnkey house builders, cement & steel dealers across Haryana NCR districts including Sonipat, Bahadurgarh, Rohtak, Panipat, Rewari & Palwal.",
    heroSummary: "Expanding verified construction labour, tractor/JCB rentals & factory-rate materials across all Haryana NCR districts.",
    localInsights: "KMP Expressway and Delhi-Mumbai Expressway corridors across Sonipat, Bahadurgarh, Rewari, and Palwal have surging demand for residential plots, warehouses, and boundary wall teams.",
  },
  {
    slug: "nearby-ncr",
    name: "Nearby NCR (Bhiwadi, Meerut, Baghpat, Alwar)",
    nameHi: "आस-पास के एनसीआर जिले (भिवाड़ी, मेरठ, बागपत, अलवर)",
    state: "UP & Rajasthan NCR",
    zone: "Rajasthan NCR",
    activeWorkers: 540,
    verifiedDealers: 84,
    avgArrivalMins: 45,
    popularAreas: ["Bhiwadi", "Neemrana", "Meerut", "Hapur", "Bulandshahr", "Baghpat", "Alwar NCR"],
    seoTitle: "Nearby NCR Districts Construction Marketplace (Bhiwadi, Meerut, Alwar) | WorkerSathi.com",
    seoDescription: "Book verified construction workers, industrial fabrication crews & bulk building materials across Bhiwadi, Meerut, Hapur, Bulandshahr & Alwar NCR.",
    heroSummary: "Connecting industrial hubs and fast-growing NCR towns—Bhiwadi, Meerut, Hapur, Bulandshahr & Alwar—with verified manpower and suppliers.",
    localInsights: "Industrial and residential projects in Bhiwadi, Meerut (RRTS corridor), and Bulandshahr benefit from verified group labour teams and direct factory material dispatch.",
  },
];

export interface NCRLocationOption {
  label: string;
  citySlug: string;
  cityName: string;
}

export const ALL_NCR_LOCATIONS: NCRLocationOption[] = [
  // Delhi
  { label: "Dwarka, New Delhi", citySlug: "delhi", cityName: "Delhi" },
  { label: "South Delhi (Saket / GK)", citySlug: "delhi", cityName: "Delhi" },
  { label: "Rohini, North Delhi", citySlug: "delhi", cityName: "Delhi" },
  { label: "Janakpuri, West Delhi", citySlug: "delhi", cityName: "Delhi" },
  { label: "Mayur Vihar, East Delhi", citySlug: "delhi", cityName: "Delhi" },
  // Gurugram
  { label: "Sector 56, Gurugram", citySlug: "gurugram", cityName: "Gurugram" },
  { label: "DLF Phase 3, Gurugram", citySlug: "gurugram", cityName: "Gurugram" },
  { label: "Sohna Road, Gurugram", citySlug: "gurugram", cityName: "Gurugram" },
  { label: "Golf Course Ext. Rd, Gurugram", citySlug: "gurugram", cityName: "Gurugram" },
  { label: "Dwarka Expressway, Gurugram", citySlug: "gurugram", cityName: "Gurugram" },
  { label: "IMT Manesar, Gurugram", citySlug: "gurugram", cityName: "Gurugram" },
  // Noida & Greater Noida
  { label: "Sector 62, Noida", citySlug: "noida", cityName: "Noida" },
  { label: "Sector 137, Noida Expressway", citySlug: "noida", cityName: "Noida" },
  { label: "Sector 75, Central Noida", citySlug: "noida", cityName: "Noida" },
  { label: "Noida Extension (Techzone 4)", citySlug: "greater-noida", cityName: "Greater Noida" },
  { label: "Pari Chowk, Greater Noida", citySlug: "greater-noida", cityName: "Greater Noida" },
  // Ghaziabad
  { label: "Indirapuram, Ghaziabad", citySlug: "ghaziabad", cityName: "Ghaziabad" },
  { label: "Vaishali / Vasundhara, Ghaziabad", citySlug: "ghaziabad", cityName: "Ghaziabad" },
  { label: "Raj Nagar Extension, Ghaziabad", citySlug: "ghaziabad", cityName: "Ghaziabad" },
  // Faridabad
  { label: "Greater Faridabad (Neharpar)", citySlug: "faridabad", cityName: "Faridabad" },
  { label: "Sector 15 / NIT, Faridabad", citySlug: "faridabad", cityName: "Faridabad" },
  // Haryana NCR & Nearby NCR
  { label: "Sonipat / Kundli, Haryana", citySlug: "haryana-ncr", cityName: "Sonipat" },
  { label: "Bahadurgarh, Haryana", citySlug: "haryana-ncr", cityName: "Bahadurgarh" },
  { label: "Rohtak / Panipat, Haryana", citySlug: "haryana-ncr", cityName: "Haryana NCR" },
  { label: "Palwal / Rewari, Haryana", citySlug: "haryana-ncr", cityName: "Haryana NCR" },
  { label: "Bhiwadi / Neemrana, NCR", citySlug: "nearby-ncr", cityName: "Bhiwadi NCR" },
  { label: "Meerut / Hapur / Baghpat, NCR", citySlug: "nearby-ncr", cityName: "Meerut NCR" },
];

export interface LiveMandiRate {
  material: string;
  spec: string;
  rate: string;
  trend: "up" | "down" | "stable";
  delta: string;
}

export const NCR_LIVE_MANDI_RATES: LiveMandiRate[] = [
  { material: "UltraTech / ACC Cement", spec: "OPC 43/53 (50kg)", rate: "₹375 – ₹410/bag", trend: "stable", delta: "0%" },
  { material: "Tata Tiscon / JSW TMT", spec: "Fe 550D (10–16mm)", rate: "₹61,800/MT", trend: "down", delta: "-1.2%" },
  { material: "Washed Badarpur Sand", spec: "Coarse Grade-A", rate: "₹60/cu.ft", trend: "up", delta: "+2.1%" },
  { material: "AAC Blocks (600x200x100)", spec: "Magicrete / Biltech", rate: "₹3,920/cu.m", trend: "stable", delta: "0%" },
  { material: "Awwal Red Clay Bricks", spec: "First Class NCR", rate: "₹8.40/brick", trend: "stable", delta: "0%" },
  { material: "M25 Ready Mix Concrete", spec: "With Pump Delivery", rate: "₹4,950/cu.m", trend: "down", delta: "-0.8%" },
];
