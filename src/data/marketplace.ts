import { ALL_NCR_LOCATIONS } from "./ncrData";

export const GURUGRAM_LOCATIONS = ALL_NCR_LOCATIONS.map((l) => l.label);

export type WorkerCategorySlug =
  | "mistri-mason"
  | "helper"
  | "labour"
  | "electrician"
  | "plumber"
  | "carpenter"
  | "painter"
  | "tile-worker"
  | "pop-worker"
  | "welder"
  | "shuttering-worker"
  | "bar-bender"
  | "construction-supervisor"
  | "other-skilled-workers";

export interface WorkerCategory {
  slug: WorkerCategorySlug;
  name: string;
  nameHi: string;
  description: string;
  descriptionHi: string;
  activeCount: number;
  avgDailyRate: string;
  iconKey: string;
  accentColor: string;
}

export const WORKER_CATEGORIES: WorkerCategory[] = [
  {
    slug: "mistri-mason",
    name: "Mistri / Mason",
    nameHi: "मिस्त्री / राजमिस्त्री",
    description: "Brickwork, wall plastering, RCC slab masonry & structural finishing.",
    descriptionHi: "ईंट चिनाई, प्लास्टर, आरसीसी स्लैब और मज़बूत निर्माण कार्य।",
    activeCount: 640,
    avgDailyRate: "₹900 – ₹1,100/day",
    iconKey: "brick",
    accentColor: "#F58220",
  },
  {
    slug: "helper",
    name: "Helper",
    nameHi: "हेल्पर",
    description: "Reliable site assistants for masons, electricians, plumbers & carpenters.",
    descriptionHi: "मिस्त्री, इलेक्ट्रीशियन और प्लंबर के लिए कुशल साइट हेल्पर।",
    activeCount: 890,
    avgDailyRate: "₹550 – ₹650/day",
    iconKey: "hardhat",
    accentColor: "#174A78",
  },
  {
    slug: "labour",
    name: "Labour",
    nameHi: "लेबर / मजदूर",
    description: "Excavation, material shifting, debris clearing & general site workforce.",
    descriptionHi: "खुदाई, माल ढुलाई, सफाई और सामान्य साइट कार्य के लिए लेबर।",
    activeCount: 1240,
    avgDailyRate: "₹500 – ₹600/day",
    iconKey: "users",
    accentColor: "#102B4E",
  },
  {
    slug: "electrician",
    name: "Electrician",
    nameHi: "इलेक्ट्रीशियन",
    description: "Concealed house wiring, 3-phase DB panels, inverter & earthing setup.",
    descriptionHi: "अंडरग्राउंड वायरिंग, एमसीबी पैनल, इन्वर्टर और अर्थिंग कार्य।",
    activeCount: 410,
    avgDailyRate: "₹800 – ₹1,000/day",
    iconKey: "zap",
    accentColor: "#D97706",
  },
  {
    slug: "plumber",
    name: "Plumber",
    nameHi: "प्लंबर",
    description: "CPVC/UPVC piping, bathroom diverters, overhead tanks & leakage repair.",
    descriptionHi: "पाइपलाइन फिटिंग, बाथरूम एक्सेसरीज़, टंकी और लीकेज रिपेयर।",
    activeCount: 380,
    avgDailyRate: "₹800 – ₹950/day",
    iconKey: "wrench",
    accentColor: "#0284C7",
  },
  {
    slug: "carpenter",
    name: "Carpenter",
    nameHi: "बढ़ई / कारपेंटर",
    description: "Door frames, flush doors, modular kitchens, wardrobes & wood panelling.",
    descriptionHi: "दरवाज़े, चौखट, मॉड्यूलर किचन, अलमारी और लकड़ी का काम।",
    activeCount: 325,
    avgDailyRate: "₹900 – ₹1,150/day",
    iconKey: "hammer",
    accentColor: "#B45309",
  },
  {
    slug: "painter",
    name: "Painter",
    nameHi: "पेंटर",
    description: "Wall putty, primer, luxury emulsion, exterior weathercoat & texture.",
    descriptionHi: "पुट्टी, प्राइमर, इंटीरियर-एक्सटीरियर पेंट और टेक्सचर फिनिश।",
    activeCount: 460,
    avgDailyRate: "₹750 – ₹900/day",
    iconKey: "paintbrush",
    accentColor: "#7C3AED",
  },
  {
    slug: "tile-worker",
    name: "Tile Worker",
    nameHi: "टाइल मिस्त्री",
    description: "Vitrified floor tiles, Italian marble, granite staircases & epoxy grouting.",
    descriptionHi: "विट्रिफाइड टाइल, मार्बल, ग्रेनाइट सीढ़ी और एपॉक्सी ग्राउटिंग।",
    activeCount: 295,
    avgDailyRate: "₹1,000 – ₹1,300/day",
    iconKey: "grid",
    accentColor: "#0D9488",
  },
  {
    slug: "pop-worker",
    name: "POP Worker",
    nameHi: "पीओपी कारीगर",
    description: "Gypsum false ceilings, cove lighting profiles, wall punning & cornices.",
    descriptionHi: "फॉल्स सीलिंग, जिप्सम बोर्ड, कोव लाइटिंग और पीओपी डिजाइन।",
    activeCount: 230,
    avgDailyRate: "₹850 – ₹1,050/day",
    iconKey: "layers",
    accentColor: "#2563EB",
  },
  {
    slug: "welder",
    name: "Welder",
    nameHi: "वेल्डर",
    description: "MS main gates, balcony grills, SS railings, sheds & structural fabrication.",
    descriptionHi: "लोहे के गेट, ग्रिल, रेलिंग, शेड और वेल्डिंग फैब्रिकेशन।",
    activeCount: 215,
    avgDailyRate: "₹850 – ₹1,050/day",
    iconKey: "flame",
    accentColor: "#DC2626",
  },
  {
    slug: "shuttering-worker",
    name: "Shuttering Worker",
    nameHi: "शटरिंग कारीगर",
    description: "Slab centering, column boxes, beam formwork & waterproof ply shuttering.",
    descriptionHi: "लेंटर शटरिंग, कॉलम बॉक्स, बीम और प्लाई फॉर्मवर्क कार्य।",
    activeCount: 270,
    avgDailyRate: "₹850 – ₹1,000/day",
    iconKey: "box",
    accentColor: "#4F46E5",
  },
  {
    slug: "bar-bender",
    name: "Bar Bender",
    nameHi: "सरिया कारीगर",
    description: "TMT steel cutting, stirrup bending, column cages & RCC slab binding.",
    descriptionHi: "टीएमटी सरिया कटिंग, रिंग बनाना, कॉलम और स्लैब जाल बांधना।",
    activeCount: 255,
    avgDailyRate: "₹850 – ₹1,000/day",
    iconKey: "ruler",
    accentColor: "#334155",
  },
  {
    slug: "construction-supervisor",
    name: "Construction Supervisor",
    nameHi: "साइट सुपरवाइज़र",
    description: "Daily site supervision, drawing checks, labour tracking & quality control.",
    descriptionHi: "दैनिक साइट देखरेख, नक्शा जांच, लेबर मैनेजमेंट और क्वालिटी चेक।",
    activeCount: 165,
    avgDailyRate: "₹1,250 – ₹1,600/day",
    iconKey: "clipboard",
    accentColor: "#16864A",
  },
  {
    slug: "other-skilled-workers",
    name: "Other Skilled Workers",
    nameHi: "अन्य कुशल कारीगर",
    description: "Waterproofing applicators, glass fitters, core cutters & borewell teams.",
    descriptionHi: "वाटरप्रूफिंग, ग्लास फिटिंग, कोर कटिंग व अन्य विशेषज्ञ कारीगर।",
    activeCount: 340,
    avgDailyRate: "₹800 – ₹1,200/day",
    iconKey: "settings",
    accentColor: "#475569",
  },
];

export interface WorkerReview {
  id: string;
  customerName: string;
  area: string;
  rating: number;
  date: string;
  comment: string;
}

export interface WorkerProfile {
  id: string;
  name: string;
  categorySlug: WorkerCategorySlug;
  categoryName: string;
  experienceYears: number;
  skills: string[];
  location: string;
  citySlug: string;
  cityName: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  verified: boolean;
  otpVerified: boolean;
  availability: "today" | "tomorrow" | "busy";
  dailyRate: string;
  completedProjects: number;
  languages: string[];
  photo: string;
  bio: string;
  teamSize: string;
  reviews: WorkerReview[];
}

export const WORKERS: WorkerProfile[] = [
  {
    id: "rajesh-kumar-mason",
    name: "Rajesh Kumar",
    categorySlug: "mistri-mason",
    categoryName: "Mistri / Mason",
    experienceYears: 12,
    skills: ["Brickwork", "Wall Plastering", "RCC Slab", "AAC Block Masonry"],
    location: "Sector 56, Gurugram",
    citySlug: "gurugram",
    cityName: "Gurugram",
    distanceKm: 1.2,
    rating: 4.9,
    reviewCount: 128,
    verified: true,
    otpVerified: true,
    availability: "today",
    dailyRate: "₹950/day",
    completedProjects: 184,
    languages: ["Hindi", "Basic English"],
    photo: "/images/worker-mason.jpg",
    bio: "Master mason with 12+ years building luxury residential builder floors and kothis across Gurugram & South Delhi. Known for laser-straight brick alignment and crack-free plastering.",
    teamSize: "Individual + 2 Helpers available",
    reviews: [
      {
        id: "r1",
        customerName: "Ankit Mehra",
        area: "Sector 56, Gurugram",
        rating: 5,
        date: "2 weeks ago",
        comment: "Very neat plastering work on our 3rd floor renovation. Finished on time with zero material wastage.",
      },
      {
        id: "r2",
        customerName: "Priya Malhotra",
        area: "Sushant Lok 2",
        rating: 5,
        date: "1 month ago",
        comment: "Punctual, respectful, and understands architectural drawings well. Highly recommended!",
      },
    ],
  },
  {
    id: "manoj-yadav-electrician",
    name: "Manoj Yadav",
    categorySlug: "electrician",
    categoryName: "Electrician",
    experienceYears: 9,
    skills: ["Concealed Wiring", "3-Phase DB Panel", "Inverter & Earthing", "Smart Switches"],
    location: "Dwarka Sector 12, New Delhi",
    citySlug: "delhi",
    cityName: "Delhi",
    distanceKm: 1.6,
    rating: 4.9,
    reviewCount: 112,
    verified: true,
    otpVerified: true,
    availability: "today",
    dailyRate: "₹850/day",
    completedProjects: 158,
    languages: ["Hindi", "English"],
    photo: "/images/worker-electrician.jpg",
    bio: "ITI-certified residential & commercial electrician serving Delhi & Gurugram border sectors with Havells, Legrand & Schneider safety standards.",
    teamSize: "2-person certified team",
    reviews: [
      {
        id: "r3",
        customerName: "Vikram Oberoi",
        area: "Dwarka, New Delhi",
        rating: 5,
        date: "10 days ago",
        comment: "Rewired our entire 4BHK floor safely and labeled every MCB circuit clearly.",
      },
    ],
  },
  {
    id: "ramesh-chauhan-supervisor",
    name: "Ramesh Chauhan",
    categorySlug: "construction-supervisor",
    categoryName: "Construction Supervisor",
    experienceYears: 14,
    skills: ["Drawing Reading", "Quality Audits", "BOQ & Material Tracking", "Labour Management"],
    location: "Sector 62, Noida",
    citySlug: "noida",
    cityName: "Noida",
    distanceKm: 1.5,
    rating: 5.0,
    reviewCount: 68,
    verified: true,
    otpVerified: true,
    availability: "today",
    dailyRate: "₹1,400/day",
    completedProjects: 76,
    languages: ["Hindi", "English"],
    photo: "/images/worker-supervisor.jpg",
    bio: "Diploma civil supervisor managing Noida & Indirapuram residential plots from excavation to handover with daily WhatsApp curing & progress reports.",
    teamSize: "Site Supervision Lead",
    reviews: [
      {
        id: "r4",
        customerName: "Dr. Sanjay Gupta",
        area: "Sector 50, Noida",
        rating: 5,
        date: "3 weeks ago",
        comment: "Saved us lakhs by catching steel & concrete mistakes early and managing labour tightly.",
      },
    ],
  },
  {
    id: "imran-khan-tile",
    name: "Imran Khan",
    categorySlug: "tile-worker",
    categoryName: "Tile Worker",
    experienceYears: 10,
    skills: ["Italian Marble", "Vitrified 4x2 Tiles", "Epoxy Grouting", "Granite Staircase"],
    location: "Indirapuram, Ghaziabad",
    citySlug: "ghaziabad",
    cityName: "Ghaziabad",
    distanceKm: 2.1,
    rating: 4.9,
    reviewCount: 91,
    verified: true,
    otpVerified: true,
    availability: "today",
    dailyRate: "₹1,100/day",
    completedProjects: 124,
    languages: ["Hindi", "Urdu"],
    photo: "/images/worker-craftsman.jpg",
    bio: "Precision tile and stone craftsman using spacer-leveling clips and laser levels across Ghaziabad, East Delhi & Noida for zero-lippage luxury floors.",
    teamSize: "Individual + 1 Cutter Helper",
    reviews: [
      {
        id: "r5",
        customerName: "Neha Kapoor",
        area: "Indirapuram, Ghaziabad",
        rating: 5,
        date: "2 weeks ago",
        comment: "Flawless bathroom tile alignment and clean mitered edges on granite.",
      },
    ],
  },
  {
    id: "suresh-sharma-plumber",
    name: "Suresh Sharma",
    categorySlug: "plumber",
    categoryName: "Plumber",
    experienceYears: 11,
    skills: ["CPVC/UPVC Lines", "Concealed Diverters", "Pressure Booster Pump", "Solar Piping"],
    location: "Greater Faridabad (Neharpar)",
    citySlug: "faridabad",
    cityName: "Faridabad",
    distanceKm: 2.4,
    rating: 4.8,
    reviewCount: 84,
    verified: true,
    otpVerified: true,
    availability: "today",
    dailyRate: "₹850/day",
    completedProjects: 141,
    languages: ["Hindi"],
    photo: "/images/worker-electrician.jpg",
    bio: "Specialist in full-building plumbing lines, pressure-tested Jaquar/Kohler concealed fittings, and terrace waterproofing lines across Faridabad & South Delhi.",
    teamSize: "Individual + 1 Assistant",
    reviews: [],
  },
  {
    id: "deepak-verma-carpenter",
    name: "Deepak Verma",
    categorySlug: "carpenter",
    categoryName: "Carpenter",
    experienceYears: 8,
    skills: ["Modular Kitchen", "Flush Doors & Locks", "Wardrobes", "Wooden Flooring"],
    location: "Noida Extension (Techzone 4)",
    citySlug: "greater-noida",
    cityName: "Greater Noida",
    distanceKm: 2.8,
    rating: 4.8,
    reviewCount: 72,
    verified: true,
    otpVerified: true,
    availability: "today",
    dailyRate: "₹950/day",
    completedProjects: 98,
    languages: ["Hindi"],
    photo: "/images/worker-craftsman.jpg",
    bio: "Detail-oriented carpenter with modern power tools for laminate pressing, Hettich/Hafele soft-close kitchens, and custom teak doors in Greater Noida & Noida.",
    teamSize: "3-member carpentry team",
    reviews: [],
  },
  {
    id: "vikram-saini-painter",
    name: "Vikram Saini",
    categorySlug: "painter",
    categoryName: "Painter",
    experienceYears: 7,
    skills: ["Birla Putty", "Royale Emulsion", "Exterior Apex Ultima", "Texture & Polish"],
    location: "South Delhi (Saket / Malviya Nagar)",
    citySlug: "delhi",
    cityName: "Delhi",
    distanceKm: 3.1,
    rating: 4.7,
    reviewCount: 64,
    verified: true,
    otpVerified: true,
    availability: "today",
    dailyRate: "₹800/day",
    completedProjects: 92,
    languages: ["Hindi"],
    photo: "/images/worker-mason.jpg",
    bio: "Clean, floor-masked interior & exterior painting team trained in mechanized sanding and damp-proof primers across Delhi NCR.",
    teamSize: "4-member painting crew",
    reviews: [],
  },
  {
    id: "babloo-paswan-bar-bender",
    name: "Babloo Paswan",
    categorySlug: "bar-bender",
    categoryName: "Bar Bender",
    experienceYears: 9,
    skills: ["TMT Steel Binding", "Column Rings", "Raft Foundation", "Slab Reinforcement"],
    location: "Sonipat / Kundli, Haryana NCR",
    citySlug: "haryana-ncr",
    cityName: "Haryana NCR",
    distanceKm: 2.2,
    rating: 4.8,
    reviewCount: 51,
    verified: true,
    otpVerified: true,
    availability: "tomorrow",
    dailyRate: "₹900/day",
    completedProjects: 109,
    languages: ["Hindi"],
    photo: "/images/worker-supervisor.jpg",
    bio: "Accurate bar bender following structural BBS schedules strictly across Sonipat, Bahadurgarh, Rohini & North Delhi with minimal steel scrap.",
    teamSize: "4-member steel team",
    reviews: [],
  },
  {
    id: "santosh-thakur-pop",
    name: "Santosh Thakur",
    categorySlug: "pop-worker",
    categoryName: "POP Worker",
    experienceYears: 10,
    skills: ["Gypsum False Ceiling", "Cove Lighting", "Wall Punning", "Profile Channels"],
    location: "Sector 137, Noida",
    citySlug: "noida",
    cityName: "Noida",
    distanceKm: 2.3,
    rating: 4.9,
    reviewCount: 63,
    verified: true,
    otpVerified: true,
    availability: "today",
    dailyRate: "₹950/day",
    completedProjects: 115,
    languages: ["Hindi"],
    photo: "/images/worker-craftsman.jpg",
    bio: "Saint-Gobain Gyproc experienced POP & false ceiling expert delivering crisp shadow-line ceilings across Noida, Greater Noida & Ghaziabad.",
    teamSize: "3-member POP team",
    reviews: [],
  },
  {
    id: "harish-shuttering",
    name: "Harish Pal",
    categorySlug: "shuttering-worker",
    categoryName: "Shuttering Worker",
    experienceYears: 11,
    skills: ["Slab Centering", "Ply Shuttering", "Column & Beam Boxes", "Staircase Formwork"],
    location: "Sohna Road, Gurugram",
    citySlug: "gurugram",
    cityName: "Gurugram",
    distanceKm: 1.7,
    rating: 4.8,
    reviewCount: 47,
    verified: true,
    otpVerified: true,
    availability: "today",
    dailyRate: "₹900/day",
    completedProjects: 129,
    languages: ["Hindi"],
    photo: "/images/worker-mason.jpg",
    bio: "Experienced shuttering carpenter ensuring leak-free joints, plumb columns, and solid prop bracing for residential & commercial slabs.",
    teamSize: "4-member shuttering team",
    reviews: [],
  },
  {
    id: "arif-welder",
    name: "Arif Malik",
    categorySlug: "welder",
    categoryName: "Welder",
    experienceYears: 8,
    skills: ["MS Main Gates", "Balcony Grills", "SS 304 Railings", "Industrial Sheds"],
    location: "Bhiwadi / Neemrana NCR",
    citySlug: "nearby-ncr",
    cityName: "Nearby NCR",
    distanceKm: 3.2,
    rating: 4.8,
    reviewCount: 49,
    verified: true,
    otpVerified: true,
    availability: "today",
    dailyRate: "₹950/day",
    completedProjects: 94,
    languages: ["Hindi"],
    photo: "/images/worker-electrician.jpg",
    bio: "On-site arc & TIG welder with portable fabrication unit for custom CNC gates, safety grills, and factory roof sheds in Bhiwadi, Manesar & Gurugram.",
    teamSize: "2-person fabrication unit",
    reviews: [],
  },
  {
    id: "sonu-helper",
    name: "Sonu Kumar",
    categorySlug: "helper",
    categoryName: "Helper",
    experienceYears: 4,
    skills: ["Mason Assistance", "Mortar Mixing", "Curing & Site Prep", "Tool Support"],
    location: "Vaishali, Ghaziabad",
    citySlug: "ghaziabad",
    cityName: "Ghaziabad",
    distanceKm: 1.1,
    rating: 4.7,
    reviewCount: 68,
    verified: true,
    otpVerified: true,
    availability: "today",
    dailyRate: "₹600/day",
    completedProjects: 162,
    languages: ["Hindi"],
    photo: "/images/worker-mason.jpg",
    bio: "Energetic, dependable construction helper available for daily shifts across Vaishali, Indirapuram, Kaushambi & East Delhi.",
    teamSize: "Individual",
    reviews: [],
  },
  {
    id: "ramu-labour-team",
    name: "Ramu Yadav & Crew",
    categorySlug: "labour",
    categoryName: "Labour",
    experienceYears: 6,
    skills: ["Excavation", "Cement & Brick Unloading", "Malba Shifting", "Site Cleaning"],
    location: "Bahadurgarh / Rohtak Rd, Haryana",
    citySlug: "haryana-ncr",
    cityName: "Haryana NCR",
    distanceKm: 2.6,
    rating: 4.7,
    reviewCount: 85,
    verified: true,
    otpVerified: true,
    availability: "today",
    dailyRate: "₹550/day",
    completedProjects: 235,
    languages: ["Hindi"],
    photo: "/images/worker-supervisor.jpg",
    bio: "Hardworking general site labour group ready for bulk material unloading, foundation digging, and floor cleaning across Haryana NCR & West Delhi.",
    teamSize: "1 to 10 workers on demand",
    reviews: [],
  },
  {
    id: "pankaj-waterproofing",
    name: "Pankaj Tiwari",
    categorySlug: "other-skilled-workers",
    categoryName: "Other Skilled Workers",
    experienceYears: 9,
    skills: ["Dr. Fixit Waterproofing", "Core Cutting", "Glass Partition", "Epoxy Injection"],
    location: "Sector 15, Faridabad",
    citySlug: "faridabad",
    cityName: "Faridabad",
    distanceKm: 3.4,
    rating: 4.9,
    reviewCount: 44,
    verified: true,
    otpVerified: true,
    availability: "tomorrow",
    dailyRate: "₹1,050/day",
    completedProjects: 78,
    languages: ["Hindi", "Basic English"],
    photo: "/images/worker-craftsman.jpg",
    bio: "Specialized waterproofing and RCC core-cutting technician handling terrace seepage, basement grouting, and AC/plumbing core holes across Faridabad & Delhi NCR.",
    teamSize: "2-person specialist team",
    reviews: [],
  },
];

export interface MaterialItem {
  id: string;
  name: string;
  category: string;
  brands: string[];
  priceRange: string;
  unit: string;
  dealerName: string;
  location: string;
  citySlug: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  verified: boolean;
  minOrder: string;
  deliveryTime: string;
}

export const MATERIALS: MaterialItem[] = [
  {
    id: "cement-opc-ppc",
    name: "OPC 43/53 & PPC Cement (50kg Bag)",
    category: "Cement",
    brands: ["UltraTech", "ACC", "Ambuja", "JK Super"],
    priceRange: "₹365 – ₹415",
    unit: "per bag",
    dealerName: "Shree Balaji Building Materials",
    location: "Sector 56, Gurugram & South Delhi",
    citySlug: "gurugram",
    distanceKm: 1.9,
    rating: 4.9,
    reviewCount: 214,
    verified: true,
    minOrder: "25 Bags",
    deliveryTime: "Same-day NCR drop",
  },
  {
    id: "tmt-steel-bars",
    name: "TMT Steel Bars (Fe 550D — 8mm to 25mm)",
    category: "Steel & TMT",
    brands: ["Tata Tiscon", "JSW Neosteel", "Jindal Panther", "Kamdhenu"],
    priceRange: "₹61,500 – ₹64,800",
    unit: "per MT",
    dealerName: "NCR Steel & Loha Mandi Hub",
    location: "Ghaziabad & Noida Expressway",
    citySlug: "ghaziabad",
    distanceKm: 2.6,
    rating: 4.8,
    reviewCount: 168,
    verified: true,
    minOrder: "500 kg",
    deliveryTime: "Within 6 hours",
  },
  {
    id: "river-sand-aggregates",
    name: "Washed Badarpur Sand & 10mm/20mm Rodi",
    category: "Sand & Aggregates",
    brands: ["Yamuna Fine Sand", "Coarse Plaster Dust", "Crusher Rodi"],
    priceRange: "₹58 – ₹68",
    unit: "per cu.ft",
    dealerName: "Haryana-Delhi Aggregates & Sand Co.",
    location: "Faridabad & Sohna Road",
    citySlug: "faridabad",
    distanceKm: 3.1,
    rating: 4.8,
    reviewCount: 129,
    verified: true,
    minOrder: "1 Hyva / Dumper",
    deliveryTime: "Same-day weighbridge slip",
  },
  {
    id: "aac-blocks-bricks",
    name: "AAC Lightweight Blocks & First-Class Red Bricks",
    category: "Bricks & Blocks",
    brands: ["Magicrete", "Biltech", "UltraTech Xtralite", "Awwal Red Bricks"],
    priceRange: "₹3,920 / cu.m • ₹8.4",
    unit: "per brick",
    dealerName: "Capital Infra Mart NCR",
    location: "Noida Extension & Greater Noida",
    citySlug: "greater-noida",
    distanceKm: 2.4,
    rating: 4.8,
    reviewCount: 112,
    verified: true,
    minOrder: "1,000 Bricks / 5 cu.m",
    deliveryTime: "Within 24 hours",
  },
  {
    id: "rmc-concrete",
    name: "Ready Mix Concrete (M20 / M25 / M30 with Pump)",
    category: "RMC Concrete",
    brands: ["UltraTech RMC", "ACC Concrete", "Nuvoco"],
    priceRange: "₹4,850 – ₹5,400",
    unit: "per cu.m",
    dealerName: "Apex Concrete Solutions NCR",
    location: "Dwarka / Manesar / Noida Plants",
    citySlug: "delhi",
    distanceKm: 4.2,
    rating: 4.9,
    reviewCount: 98,
    verified: true,
    minOrder: "6 cu.m (1 Transit Mixer)",
    deliveryTime: "Scheduled slab slot",
  },
  {
    id: "tiles-sanitary-electrical",
    name: "Vitrified Tiles, Sanitaryware & Concealed Wires",
    category: "Finishing Materials",
    brands: ["Kajaria", "Somany", "Jaquar", "Polycab", "Finolex"],
    priceRange: "Up to 24% Off MRP",
    unit: "bulk dealer rate",
    dealerName: "Royal Ceramics & Electricals",
    location: "Kirti Nagar Delhi & MG Road Gurugram",
    citySlug: "delhi",
    distanceKm: 3.5,
    rating: 4.9,
    reviewCount: 146,
    verified: true,
    minOrder: "₹15,000 GST Invoice",
    deliveryTime: "Next-day NCR delivery",
  },
];

export interface ServiceItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  startingPrice: string;
  badge: string;
  providersCount: number;
  deliverables: string[];
}

export const CONSTRUCTION_SERVICES: ServiceItem[] = [
  {
    id: "turnkey-construction",
    name: "Turnkey Home & Builder Floor Construction",
    tagline: "Material + Labour + Civil Supervision (Delhi NCR)",
    description:
      "End-to-end plot construction across Delhi, Gurugram, Noida, Ghaziabad & Faridabad with milestone escrow payments, IS-code quality checks, and 10-year structural warranty.",
    startingPrice: "Starts ₹1,650 / sq.ft",
    badge: "Most Popular in NCR",
    providersCount: 74,
    deliverables: ["2D/3D Floor Plans", "IS-Code Quality Checks", "Dedicated Site Engineer", "10-Yr Structural Warranty"],
  },
  {
    id: "home-renovation",
    name: "Complete Home, Flat & Kitchen Renovation",
    tagline: "Structural & Luxury Interior Remodeling",
    description:
      "Upgrade builder floors, society apartments, bathrooms, modular kitchens, flooring, and electrical layouts across Delhi NCR with fixed timelines and zero hidden costs.",
    startingPrice: "Free Site Inspection",
    badge: "4.9★ Rated Teams",
    providersCount: 112,
    deliverables: ["Itemized BOQ Estimate", "Debris Removal Included", "OTP-Verified Multi-Trade Team"],
  },
  {
    id: "waterproofing-service",
    name: "Terrace, Basement & Bathroom Waterproofing",
    tagline: "Dr. Fixit / Fosroc Certified Applicators",
    description:
      "Permanent dampness & seepage control using chemical membranes, PU injection grouting, and brickbat coba treatment with written warranty.",
    startingPrice: "Starts ₹45 / sq.ft",
    badge: "5-Year Warranty",
    providersCount: 58,
    deliverables: ["Moisture Meter Inspection", "Branded Chemicals", "Written 5-Yr Leak Warranty"],
  },
  {
    id: "architecture-structural",
    name: "Architectural Design & MCD / HUDA / Noida Map Approval",
    tagline: "Vastu-Compliant Plans & Structural BBS",
    description:
      "Complete floor plans, 3D elevation designs, structural steel drawings, and MEP layouts by licensed Delhi NCR architects.",
    startingPrice: "Starts ₹25 / sq.ft",
    badge: "Licensed Architects",
    providersCount: 46,
    deliverables: ["Submission Drawings", "3D Exterior Views", "Working Structural BBS"],
  },
];

export interface MachineryItem {
  id: string;
  name: string;
  category: string;
  description: string;
  rate: string;
  availability: string;
  supplier: string;
  location: string;
  distanceKm: number;
  specs: string[];
}

export const MACHINERY_RENTALS: MachineryItem[] = [
  {
    id: "jcb-3dx",
    name: "JCB 3DX Backhoe Loader (with Operator)",
    category: "Earthmoving",
    description: "Plot excavation, foundation trenching, basement digging & debris loading across Delhi NCR.",
    rate: "₹1,150 / hour",
    availability: "Instant Dispatch",
    supplier: "NCR Earthmovers & Fleet Yards",
    location: "Gurugram • Noida • Faridabad • Delhi",
    distanceKm: 2.8,
    specs: ["Trained Operator Included", "Diesel Optional", "Min 4-Hour Booking"],
  },
  {
    id: "concrete-mixer-vibrator",
    name: "10/7 Hopper Concrete Mixer + Needle Vibrator",
    category: "Concreting",
    description: "Heavy-duty diesel/electric mixer with high-frequency concrete needle vibrator.",
    rate: "₹1,800 / day",
    availability: "Same-Day Delivery",
    supplier: "Capital Equipment Rentals",
    location: "Noida • Ghaziabad • Gurugram",
    distanceKm: 2.1,
    specs: ["1 Bag Capacity", "40mm & 60mm Needles", "Transport Arranged"],
  },
  {
    id: "scaffolding-shuttering",
    name: "MS Cuplock Scaffolding, Props & Shuttering Plates",
    category: "Formwork & Access",
    description: "Clean, straight steel shuttering plates, telescopic jacks, spans & safety H-frames.",
    rate: "₹18 / plate / day",
    availability: "In Stock — Bulk Ready",
    supplier: "Shakti Shuttering & Scaffolding NCR",
    location: "Delhi • Gurugram • Sonipat • Faridabad",
    distanceKm: 2.5,
    specs: ["3x2 ft Heavy Plates", "Adjustable Props", "Monthly Slab Packages"],
  },
  {
    id: "material-hoist-lift",
    name: "Monkey Hoist / Builder Floor Material Lift",
    category: "Lifting",
    description: "300 kg capacity electric hoist for fast vertical lifting of bricks, sand & cement up to 5 floors.",
    rate: "₹950 / day",
    availability: "Available Today",
    supplier: "Metro Infra Rentals",
    location: "Dwarka • South Delhi • Noida",
    distanceKm: 3.2,
    specs: ["360° Swivel Boom", "Single-Phase Motor", "Installation Support"],
  },
  {
    id: "breaker-core-cutter",
    name: "Bosch Demolition Breaker & Concrete Core Cutter",
    category: "Power Tools",
    description: "16 kg demolition hammer, tile cutter & diamond core drilling machine on daily rent.",
    rate: "₹650 / day",
    availability: "Available Today",
    supplier: "ProTool Hire Delhi NCR",
    location: "All Major NCR Sectors",
    distanceKm: 1.4,
    specs: ["Chisel Bits Included", "OTP Verified Dispatch", "Doorstep Pickup"],
  },
  {
    id: "dg-set-generator",
    name: "Silent DG Generator Set (15 kVA – 62.5 kVA)",
    category: "Site Power",
    description: "Uninterrupted 3-phase power backup for lifts, welding machines, pumps & slab casting.",
    rate: "₹3,200 / day",
    availability: "24/7 Dispatch",
    supplier: "NCR Power & DG Rentals",
    location: "Gurugram • Noida • Ghaziabad • Bhiwadi",
    distanceKm: 3.3,
    specs: ["CPCB-IV Silent Canopy", "Auto Changeover", "Weekly/Monthly Plans"],
  },
];
