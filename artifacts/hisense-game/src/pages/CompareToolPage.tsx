import { useState, useMemo } from "react";
import { BarChart2, Check, Minus, ChevronDown, ChevronRight, X, SlidersHorizontal, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";

interface CompareToolPageProps {
  onBack: () => void;
  onAdmin: () => void;
}

const ACCENT   = "#00D4B8";
const CARD_BG  = "rgba(255,255,255,0.04)";
const CARD_BDR = "1px solid rgba(255,255,255,0.08)";

// ─── Catalog types ─────────────────────────────────────────────────────────────

type Division = "AV" | "HA";
type BrandId  = "hisense" | "samsung" | "lg" | "sony" | "tcl";

interface SpecRowDef { key: string; label: string; }
interface CatalogCategory {
  id: string; icon: string; label: string; division: Division;
  specRows: SpecRowDef[];
  tip: string;
}
interface CatalogProduct {
  id: string; brand: BrandId; categoryId: string;
  name: string; tag: string; price?: string;
  specs: Record<string, string>;
}

// ─── Catalog data ──────────────────────────────────────────────────────────────

const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: "uled", icon: "📺", label: "ULED TV", division: "AV",
    specRows: [
      { key: "sizes",   label: "Available Sizes"  },
      { key: "panel",   label: "Panel Technology" },
      { key: "hz",      label: "Refresh Rate"     },
      { key: "hdr",     label: "HDR Formats"      },
      { key: "dimming", label: "Local Dimming"    },
      { key: "os",      label: "Smart OS"         },
      { key: "audio",   label: "Built-in Audio"   },
    ],
    tip: "Hisense U8NQ's 1,500+ dimming zones and 144 Hz at its size class is a clear spec advantage over Sony's 120 Hz cap and TCL's lower zone count. Lead with ULED X and VIDAA's gaming features for gaming-focused customers.",
  },
  {
    id: "laser", icon: "🔦", label: "Laser TV / UST", division: "AV",
    specRows: [
      { key: "sizes",    label: "Screen Range"    },
      { key: "type",     label: "Laser Type"      },
      { key: "bright",   label: "Brightness"      },
      { key: "color",    label: "Colour Gamut"    },
      { key: "res",      label: "Resolution"      },
      { key: "lifespan", label: "Laser Lifespan"  },
      { key: "hdr",      label: "HDR Formats"     },
      { key: "os",       label: "Smart OS"        },
    ],
    tip: "Hisense invented the Laser TV category. The L9Q's 107% BT.2020 and 3,000 ANSI Lm outperforms Samsung's Premiere on brightness and colour volume. Remind customers: no bulb, 25,000-hour laser lifespan, and a true cinema-scale image from 1.5 m throw distance.",
  },
  {
    id: "soundbar", icon: "🔊", label: "Soundbar", division: "AV",
    specRows: [
      { key: "config",      label: "Channel Config"      },
      { key: "power",       label: "Total Output Power"  },
      { key: "dolby",       label: "Dolby Atmos"         },
      { key: "dtsx",        label: "DTS:X"               },
      { key: "rears",       label: "Wireless Rear Spkrs" },
      { key: "earc",        label: "HDMI eARC"           },
      { key: "bt",          label: "Bluetooth"           },
    ],
    tip: "Hisense AX5100G delivers a genuine 7.1.4ch Dolby Atmos experience with wireless rears included in the box — Samsung's Q990F matches on channels but costs significantly more. Emphasise the included wireless rear speakers and DTS:X dual-codec support.",
  },
  {
    id: "fridge", icon: "❄️", label: "Refrigerator", division: "HA",
    specRows: [
      { key: "capacity", label: "Gross Capacity"  },
      { key: "type",     label: "Door Style"      },
      { key: "inverter", label: "Inverter Motor"  },
      { key: "cooling",  label: "Cooling System"  },
      { key: "energy",   label: "Energy Rating"   },
      { key: "water",    label: "Water Dispenser" },
      { key: "wifi",     label: "Smart Control"   },
      { key: "price",    label: "Price (AED)"     },
    ],
    tip: "PureView's Multi Air Flow 360° keeps food fresher longer — measurably better than Single Air Flow competitors. A++ energy and WiFi at this price point beats Samsung and LG on value.",
  },
  {
    id: "washer", icon: "🫧", label: "Washing Machine", division: "HA",
    specRows: [
      { key: "load",   label: "Capacity"      },
      { key: "rpm",    label: "Spin Speed"    },
      { key: "energy", label: "Energy Rating" },
      { key: "steam",  label: "Steam Wash"    },
      { key: "ai",     label: "AI Smart"      },
      { key: "noise",  label: "Noise Level"   },
      { key: "price",  label: "Price (AED)"   },
    ],
    tip: "Hisense offers A+++ energy, AI Wash, and Steam for AED 1,000 less than the Samsung equivalent — the strongest value pitch in the category.",
  },
  {
    id: "ac", icon: "🌬️", label: "Air Conditioner", division: "HA",
    specRows: [
      { key: "btu",    label: "Cooling Capacity"  },
      { key: "seer",   label: "Energy Efficiency" },
      { key: "noise",  label: "Indoor Noise"      },
      { key: "filter", label: "Air Filtration"    },
      { key: "wifi",   label: "WiFi Control"      },
      { key: "price",  label: "Price (AED)"       },
    ],
    tip: "Hisense Hi-Nano air purification technology is a unique differentiator — no competitor at this price includes an integrated ioniser.",
  },
];

const BRANDS: Record<BrandId, { name: string; color: string }> = {
  hisense: { name: "Hisense", color: ACCENT    },
  samsung: { name: "Samsung", color: "#4B8EFF" },
  lg:      { name: "LG",      color: "#FF6B8A" },
  sony:    { name: "Sony",    color: "#B0B8C8" },
  tcl:     { name: "TCL",     color: "#FFA726" },
};

const CATALOG_PRODUCTS: CatalogProduct[] = [

  // ═══════════════════════════════════════════════════════════
  // ULED TV  —  2025 UAE models, no prices
  // ═══════════════════════════════════════════════════════════

  // Hisense 2025 ULED lineup
  {
    id: "h-u8nq-85", brand: "hisense", categoryId: "uled",
    name: "U8NQ", tag: '85" Mini-LED ULED X — 2025',
    specs: {
      sizes:   '65", 75", 85", 100"',
      panel:   "Mini-LED ULED X (Quantum Dot)",
      hz:      "144 Hz (VRR, ALLM, G-Sync Compatible)",
      hdr:     "Dolby Vision IQ · HDR10+ Adaptive · HLG",
      dimming: "1,500+ Local Dimming Zones",
      os:      "VIDAA U8",
      audio:   "4.1.2ch · 80 W · Dolby Atmos",
    },
  },
  {
    id: "h-u7nq-75", brand: "hisense", categoryId: "uled",
    name: "U7NQ", tag: '75" Mini-LED ULED — 2025',
    specs: {
      sizes:   '55", 65", 75", 85"',
      panel:   "Mini-LED ULED (Quantum Dot)",
      hz:      "144 Hz (VRR, ALLM)",
      hdr:     "Dolby Vision IQ · HDR10+ · HLG",
      dimming: "1,000 Local Dimming Zones",
      os:      "VIDAA U8",
      audio:   "2.1ch · 40 W · Dolby Atmos",
    },
  },
  {
    id: "h-u6nq-65", brand: "hisense", categoryId: "uled",
    name: "U6NQ", tag: '65" ULED — 2025',
    specs: {
      sizes:   '50", 55", 65", 75"',
      panel:   "ULED LCD (Quantum Dot)",
      hz:      "60 Hz",
      hdr:     "Dolby Vision · HDR10+ · HLG",
      dimming: "Full-Array Local Dimming",
      os:      "VIDAA U8",
      audio:   "2.0ch · 24 W · DTS Virtual:X",
    },
  },

  // Samsung 2025 UAE TV lineup
  {
    id: "s-qn90f-85", brand: "samsung", categoryId: "uled",
    name: "Neo QLED QN90F", tag: '85" Neo QLED — 2025',
    specs: {
      sizes:   '55", 65", 75", 85", 98"',
      panel:   "Neo QLED (Mini-LED Quantum Dot)",
      hz:      "144 Hz (VRR, ALLM)",
      hdr:     "HDR10+ Adaptive",
      dimming: "Quantum Matrix Technology Pro",
      os:      "Tizen 9.0",
      audio:   "4.2.2ch OTS+ · 60 W",
    },
  },
  {
    id: "s-s95f-65", brand: "samsung", categoryId: "uled",
    name: "OLED S95F", tag: '65" QD-OLED — 2025',
    specs: {
      sizes:   '55", 65", 77"',
      panel:   "QD-OLED (Self-Emissive)",
      hz:      "144 Hz (VRR, ALLM, G-Sync Ultimate)",
      hdr:     "HDR10+ Adaptive · Dolby Vision",
      dimming: "Self-Emissive — Pixel-Level",
      os:      "Tizen 9.0",
      audio:   "4.2.2ch OTS Pro · 60 W",
    },
  },
  {
    id: "s-qn85f-75", brand: "samsung", categoryId: "uled",
    name: "Neo QLED QN85F", tag: '75" Neo QLED — 2025',
    specs: {
      sizes:   '55", 65", 75", 85"',
      panel:   "Neo QLED (Mini-LED Quantum Dot)",
      hz:      "144 Hz (VRR, ALLM)",
      hdr:     "HDR10+ Adaptive",
      dimming: "Quantum Matrix Technology",
      os:      "Tizen 9.0",
      audio:   "2.2.2ch OTS · 40 W",
    },
  },

  // LG 2025 UAE TV lineup
  {
    id: "lg-g5-77", brand: "lg", categoryId: "uled",
    name: "OLED G5", tag: '77" OLED evo Gallery — 2025',
    specs: {
      sizes:   '55", 65", 77", 83", 97"',
      panel:   "OLED evo Gallery (MLA+ Panel)",
      hz:      "165 Hz (VRR, ALLM, G-Sync Compatible)",
      hdr:     "Dolby Vision IQ · HDR10+ · HLG",
      dimming: "Self-Emissive — Pixel-Level",
      os:      "webOS 25",
      audio:   "5.1.2ch · 60 W · Dolby Atmos",
    },
  },
  {
    id: "lg-c5-65", brand: "lg", categoryId: "uled",
    name: "OLED C5", tag: '65" OLED evo — 2025',
    specs: {
      sizes:   '42", 48", 55", 65", 77", 83"',
      panel:   "OLED evo (MLA Panel)",
      hz:      "144 Hz (VRR, ALLM, G-Sync Compatible)",
      hdr:     "Dolby Vision IQ · HDR10+ · HLG",
      dimming: "Self-Emissive — Pixel-Level",
      os:      "webOS 25",
      audio:   "5.1.2ch · 60 W · Dolby Atmos",
    },
  },
  {
    id: "lg-qned91-86", brand: "lg", categoryId: "uled",
    name: "QNED91", tag: '86" QNED Mini-LED — 2025',
    specs: {
      sizes:   '75", 86"',
      panel:   "QNED Mini-LED (Quantum Dot NanoCell)",
      hz:      "120 Hz (VRR, ALLM)",
      hdr:     "Dolby Vision IQ · HDR10+ · HLG",
      dimming: "Mini-LED Local Dimming Pro",
      os:      "webOS 25",
      audio:   "2.2ch · 40 W · Dolby Atmos",
    },
  },

  // Sony 2025 UAE TV lineup
  {
    id: "sony-bravia9-85", brand: "sony", categoryId: "uled",
    name: "BRAVIA 9 (XR90)", tag: '85" Mini-LED — 2025',
    specs: {
      sizes:   '65", 75", 85"',
      panel:   "Mini-LED XR (Cognitive XR Processor)",
      hz:      "120 Hz (VRR, ALLM)",
      hdr:     "Dolby Vision · HDR10+ · HLG",
      dimming: "XR Backlight Master Drive",
      os:      "Google TV",
      audio:   "5.1.2ch · 85 W · Dolby Atmos",
    },
  },
  {
    id: "sony-bravia8-65", brand: "sony", categoryId: "uled",
    name: "BRAVIA 8 II (XR80)", tag: '65" OLED — 2025',
    specs: {
      sizes:   '55", 65", 77"',
      panel:   "OLED XR (Cognitive XR Processor)",
      hz:      "120 Hz (VRR, ALLM)",
      hdr:     "Dolby Vision · HDR10+ · HLG",
      dimming: "Self-Emissive — Pixel-Level",
      os:      "Google TV",
      audio:   "3.2ch · 60 W · Dolby Atmos",
    },
  },
  {
    id: "sony-bravia7-75", brand: "sony", categoryId: "uled",
    name: "BRAVIA 7 (XR70)", tag: '75" Mini-LED — 2025',
    specs: {
      sizes:   '55", 65", 75", 85"',
      panel:   "Mini-LED XR (Cognitive XR Processor)",
      hz:      "120 Hz (VRR, ALLM)",
      hdr:     "Dolby Vision · HDR10+ · HLG",
      dimming: "XR Backlight Master Drive",
      os:      "Google TV",
      audio:   "2.1ch · 50 W · Dolby Atmos",
    },
  },

  // TCL 2025 UAE TV lineup
  {
    id: "tcl-qm891g-85", brand: "tcl", categoryId: "uled",
    name: "QM891G", tag: '85" QD-Mini LED — 2025',
    specs: {
      sizes:   '65", 75", 85", 98"',
      panel:   "QD-Mini LED (AiPQ Engine Pro)",
      hz:      "144 Hz (VRR, ALLM, G-Sync Compatible)",
      hdr:     "Dolby Vision IQ · HDR10+ Adaptive",
      dimming: "Multi-Zone Mini-LED Dimming",
      os:      "Google TV",
      audio:   "2.1ch · 60 W · Dolby Atmos",
    },
  },
  {
    id: "tcl-c855pro-75", brand: "tcl", categoryId: "uled",
    name: "C855 Pro", tag: '75" QD-Mini LED — 2025',
    specs: {
      sizes:   '65", 75", 85"',
      panel:   "QD-Mini LED (AiPQ Engine)",
      hz:      "144 Hz (VRR, ALLM)",
      hdr:     "Dolby Vision IQ · HDR10+",
      dimming: "Local Dimming — Full Array",
      os:      "Google TV",
      audio:   "2.1ch · 40 W · Dolby Atmos",
    },
  },
  {
    id: "tcl-c755-65", brand: "tcl", categoryId: "uled",
    name: "C755", tag: '65" QLED — 2025',
    specs: {
      sizes:   '55", 65", 75", 85"',
      panel:   "QLED (Quantum Dot)",
      hz:      "60 Hz",
      hdr:     "Dolby Vision · HDR10+",
      dimming: "Direct Full-Array Dimming",
      os:      "Google TV",
      audio:   "2.0ch · 24 W · Dolby Digital",
    },
  },

  // ═══════════════════════════════════════════════════════════
  // LASER TV / UST  —  2025 UAE models, no prices
  // Note: TCL has no UST Laser TV in UAE. Sony's laser line is
  //       long-throw cinema projectors, not UST — not included.
  // ═══════════════════════════════════════════════════════════

  // Hisense Laser TV 2025
  {
    id: "h-l9q-2025", brand: "hisense", categoryId: "laser",
    name: "Laser TV L9Q", tag: '100"–130" Triple-Laser UST',
    specs: {
      sizes:    "100\" – 130\" (adjustable from 1.5 m)",
      type:     "Triple-Laser Ultra-Short Throw",
      bright:   "3,000 ANSI Lumens",
      color:    "107% BT.2020 Colour Volume",
      res:      "Native 4K UHD",
      lifespan: "25,000 hours",
      hdr:      "Dolby Vision · HDR10",
      os:       "VIDAA Smart OS",
    },
  },
  {
    id: "h-px3-2025", brand: "hisense", categoryId: "laser",
    name: "TriChroma PX3-Pro", tag: '100" Triple-Laser UST — 2025',
    specs: {
      sizes:    "100\" (adjustable from 1.0 m)",
      type:     "TriChroma Triple-Laser UST",
      bright:   "3,200 ANSI Lumens",
      color:    "110% BT.2020 Colour Volume",
      res:      "Native 4K UHD",
      lifespan: "25,000 hours",
      hdr:      "Dolby Vision · HDR10+ · HLG",
      os:       "VIDAA Smart OS",
    },
  },
  {
    id: "h-l5g-2025", brand: "hisense", categoryId: "laser",
    name: "Laser TV L5G", tag: '80"–120" Single-Laser UST',
    specs: {
      sizes:    "80\" – 120\" (adjustable from 1.5 m)",
      type:     "Single-Laser Ultra-Short Throw",
      bright:   "2,200 ANSI Lumens",
      color:    "98% DCI-P3",
      res:      "Native 4K UHD",
      lifespan: "25,000 hours",
      hdr:      "HDR10 · HLG",
      os:       "VIDAA Smart OS",
    },
  },

  // Samsung UST competitor — The Premiere LSP9TG (current UAE model)
  {
    id: "s-lsp9tg", brand: "samsung", categoryId: "laser",
    name: "The Premiere LSP9TG", tag: '100"–130" Triple-Laser UST',
    specs: {
      sizes:    "100\" – 130\" (adjustable from 1.5 m)",
      type:     "Triple-Laser Ultra-Short Throw",
      bright:   "2,800 ANSI Lumens",
      color:    "100% DCI-P3",
      res:      "Native 4K UHD",
      lifespan: "20,000 hours",
      hdr:      "HDR10+",
      os:       "Tizen (Smart TV UI)",
    },
  },

  // LG UST competitor — HU915QE (current UAE model)
  {
    id: "lg-hu915qe", brand: "lg", categoryId: "laser",
    name: "CineBeam HU915QE", tag: '90"–120" Triple-Laser UST',
    specs: {
      sizes:    "90\" – 120\" (adjustable from 1.0 m)",
      type:     "Triple-Laser Ultra-Short Throw",
      bright:   "3,700 ANSI Lumens",
      color:    "100% DCI-P3",
      res:      "Native 4K UHD",
      lifespan: "20,000 hours",
      hdr:      "Dolby Vision · HDR10 · HLG",
      os:       "webOS (Smart TV UI)",
    },
  },

  // ═══════════════════════════════════════════════════════════
  // SOUNDBAR  —  2025 UAE models, no prices
  // ═══════════════════════════════════════════════════════════

  // Hisense Soundbars 2025
  {
    id: "h-ax5100g", brand: "hisense", categoryId: "soundbar",
    name: "AX5100G", tag: "7.1.4ch 510W — Dolby Atmos",
    specs: {
      config:  "7.1.4ch (bar + wireless sub + wireless rears)",
      power:   "510 W Total",
      dolby:   "Dolby Atmos (Object-Based)",
      dtsx:    "DTS:X (Object-Based)",
      rears:   "Included Wireless Rear Speakers",
      earc:    "HDMI 2.1 eARC",
      bt:      "Bluetooth 5.0",
    },
  },
  {
    id: "h-ax3120g", brand: "hisense", categoryId: "soundbar",
    name: "AX3120G", tag: "3.1.2ch 320W — Dolby Atmos",
    specs: {
      config:  "3.1.2ch (bar + wireless sub)",
      power:   "320 W Total",
      dolby:   "Dolby Atmos (Object-Based)",
      dtsx:    "DTS:X (Object-Based)",
      rears:   "Not Included",
      earc:    "HDMI 2.0 eARC",
      bt:      "Bluetooth 5.0",
    },
  },

  // Samsung Soundbars 2025 UAE
  {
    id: "s-hwq990f", brand: "samsung", categoryId: "soundbar",
    name: "HW-Q990F", tag: "11.1.4ch 656W — 2025 Flagship",
    specs: {
      config:  "11.1.4ch (bar + wireless sub + wireless rears)",
      power:   "656 W Total",
      dolby:   "Dolby Atmos (Object-Based)",
      dtsx:    "DTS:X (Object-Based)",
      rears:   "Included Wireless Rear Speakers",
      earc:    "HDMI 2.1 eARC",
      bt:      "Bluetooth 5.3",
    },
  },
  {
    id: "s-hwq800f", brand: "samsung", categoryId: "soundbar",
    name: "HW-Q800F", tag: "5.1.2ch 360W — 2025",
    specs: {
      config:  "5.1.2ch (bar + wireless sub + wireless rears)",
      power:   "360 W Total",
      dolby:   "Dolby Atmos (Object-Based)",
      dtsx:    "DTS:X (Object-Based)",
      rears:   "Included Wireless Rear Speakers",
      earc:    "HDMI 2.1 eARC",
      bt:      "Bluetooth 5.3",
    },
  },

  // LG Soundbars 2025 UAE
  {
    id: "lg-sc9s", brand: "lg", categoryId: "soundbar",
    name: "SC9S", tag: "3.1.3ch 400W — 2025",
    specs: {
      config:  "3.1.3ch (bar + wireless subwoofer)",
      power:   "400 W Total",
      dolby:   "Dolby Atmos (Object-Based)",
      dtsx:    "DTS Virtual:X (not native DTS:X)",
      rears:   "Not Included",
      earc:    "HDMI 2.0 eARC",
      bt:      "Bluetooth 5.0",
    },
  },
  {
    id: "lg-s95qr", brand: "lg", categoryId: "soundbar",
    name: "S95QR", tag: "9.1.5ch 810W — Meridian Audio",
    specs: {
      config:  "9.1.5ch (bar + wireless sub + wireless rears)",
      power:   "810 W Total",
      dolby:   "Dolby Atmos (Object-Based)",
      dtsx:    "DTS:X Pro (Object-Based)",
      rears:   "Included Wireless Rear Speakers",
      earc:    "HDMI 2.1 eARC",
      bt:      "Bluetooth 5.0",
    },
  },

  // Sony Soundbars 2025 UAE
  {
    id: "sony-hta9m2", brand: "sony", categoryId: "soundbar",
    name: "HT-A9M2", tag: "7.1.4ch 504W — 360 Spatial Sound",
    specs: {
      config:  "7.1.4ch (4 wireless omni speakers + sub)",
      power:   "504 W Total",
      dolby:   "Dolby Atmos (Object-Based)",
      dtsx:    "DTS:X (Object-Based)",
      rears:   "4 Wireless Omni Speakers Included",
      earc:    "HDMI 2.1 eARC",
      bt:      "Bluetooth 5.0",
    },
  },
  {
    id: "sony-hta5000", brand: "sony", categoryId: "soundbar",
    name: "HT-A5000", tag: "5.1.2ch 450W — Dolby Atmos",
    specs: {
      config:  "5.1.2ch (bar + wireless subwoofer)",
      power:   "450 W Total",
      dolby:   "Dolby Atmos (Object-Based)",
      dtsx:    "DTS:X (Object-Based)",
      rears:   "Optional (RS5 add-on)",
      earc:    "HDMI 2.1 eARC",
      bt:      "Bluetooth 5.0",
    },
  },

  // TCL Soundbars 2025 UAE
  {
    id: "tcl-ts9030", brand: "tcl", categoryId: "soundbar",
    name: "TS9030", tag: "3.1.2ch 400W — Ray·Danz",
    specs: {
      config:  "3.1.2ch (Ray·Danz bar + wireless sub)",
      power:   "400 W Total",
      dolby:   "Dolby Atmos (Object-Based)",
      dtsx:    "No DTS:X",
      rears:   "Not Included",
      earc:    "HDMI 2.0 eARC",
      bt:      "Bluetooth 5.0",
    },
  },
  {
    id: "tcl-ts9132", brand: "tcl", categoryId: "soundbar",
    name: "TS9132", tag: "5.1.2ch 420W — Dolby Atmos",
    specs: {
      config:  "5.1.2ch (bar + wireless sub + wireless rears)",
      power:   "420 W Total",
      dolby:   "Dolby Atmos (Object-Based)",
      dtsx:    "No DTS:X",
      rears:   "Included Wireless Rear Speakers",
      earc:    "HDMI 2.1 eARC",
      bt:      "Bluetooth 5.0",
    },
  },

  // ═══════════════════════════════════════════════════════════
  // HOME APPLIANCES — retain with AED prices
  // ═══════════════════════════════════════════════════════════

  /* ── Refrigerator ── */
  { id: "h-px3pro",     brand: "hisense", categoryId: "fridge", price: "AED 3,499", name: "PureView PX3-Pro", tag: "601L French Door",    specs: { capacity: "601 L", type: "4-Door French",  inverter: "Premium Inverter",  cooling: "Multi Air Flow 360°",  energy: "A++", water: "Yes — External", wifi: "Yes — VIDAA Connect", price: "AED 3,499" } },
  { id: "h-rf752n4swd", brand: "hisense", categoryId: "fridge", price: "AED 2,899", name: "RF752N4SWD",       tag: "752L Side-by-Side",   specs: { capacity: "752 L", type: "Side-by-Side",   inverter: "Inverter",          cooling: "Twin Fan Cooling",     energy: "A+",  water: "Yes — External", wifi: "No",                  price: "AED 2,899" } },
  { id: "s-rf65a",      brand: "samsung", categoryId: "fridge", price: "AED 5,999", name: "RF65A977FSR",       tag: "647L French Door",    specs: { capacity: "647 L", type: "4-Door French",  inverter: "Digital Inverter",  cooling: "Twin Cooling Plus",    energy: "A+",  water: "Yes — Internal", wifi: "Yes — SmartThings",   price: "AED 5,999" } },
  { id: "s-rs68a",      brand: "samsung", categoryId: "fridge", price: "AED 4,499", name: "RS68A8530S9",       tag: "634L Side-by-Side",   specs: { capacity: "634 L", type: "Side-by-Side",   inverter: "Digital Inverter",  cooling: "Twin Cooling",         energy: "A",   water: "Yes — External", wifi: "Yes — SmartThings",   price: "AED 4,499" } },
  { id: "lg-gbp62",     brand: "lg",      categoryId: "fridge", price: "AED 2,299", name: "GBP62PZNB",         tag: "509L Bottom Freezer", specs: { capacity: "509 L", type: "Bottom Freezer", inverter: "Linear Inverter",   cooling: "Smart Diagnosis",      energy: "A++", water: "No",             wifi: "No",                  price: "AED 2,299" } },
  { id: "lg-gsjv91",    brand: "lg",      categoryId: "fridge", price: "AED 4,999", name: "GSJV91BSAE",        tag: "635L Side-by-Side",   specs: { capacity: "635 L", type: "Side-by-Side",   inverter: "Linear Inverter",   cooling: "Door Cooling+",        energy: "A+",  water: "Yes — External", wifi: "Yes — ThinQ",         price: "AED 4,999" } },

  /* ── Washing Machine ── */
  { id: "h-wf5s1045",  brand: "hisense", categoryId: "washer", price: "AED 1,899", name: "WF5S1045BT",   tag: "10kg A+++ Inverter",   specs: { load: "10 kg", rpm: "1,400 RPM", energy: "A+++ (Best)", steam: "Yes", ai: "AI Wash + Sensor Load", noise: "48 dB wash / 74 dB spin", price: "AED 1,899" } },
  { id: "h-wfga90141", brand: "hisense", categoryId: "washer", price: "AED 1,299", name: "WFGA90141VM",  tag: "9kg A++ Inverter",     specs: { load: "9 kg",  rpm: "1,400 RPM", energy: "A++",         steam: "No",  ai: "Standard",               noise: "52 dB wash / 76 dB spin", price: "AED 1,299" } },
  { id: "s-wd10t654",  brand: "samsung", categoryId: "washer", price: "AED 2,899", name: "WD10T654DBX",  tag: "10kg A+++ Digital",    specs: { load: "10 kg", rpm: "1,400 RPM", energy: "A+++ (Best)", steam: "Yes", ai: "AI Control via App",     noise: "44 dB wash / 72 dB spin", price: "AED 2,899" } },
  { id: "s-ww11bb744", brand: "samsung", categoryId: "washer", price: "AED 2,499", name: "WW11BB744DGB", tag: "11kg Ecobubble",        specs: { load: "11 kg", rpm: "1,400 RPM", energy: "A+++",        steam: "Yes", ai: "AI Wash",                noise: "46 dB wash / 74 dB spin", price: "AED 2,499" } },
  { id: "lg-f4v510",   brand: "lg",      categoryId: "washer", price: "AED 2,199", name: "F4V510SSE",    tag: "10kg A+++ AI DD™",     specs: { load: "10 kg", rpm: "1,400 RPM", energy: "A+++ (Best)", steam: "Yes", ai: "AI Direct Drive™",       noise: "47 dB wash / 74 dB spin", price: "AED 2,199" } },
  { id: "lg-f6v1010",  brand: "lg",      categoryId: "washer", price: "AED 1,999", name: "F6V1010BTSE",  tag: "10kg A+++ Steam",      specs: { load: "10 kg", rpm: "1,000 RPM", energy: "A+++",        steam: "Yes", ai: "AI DD™ Basic",           noise: "49 dB wash / 75 dB spin", price: "AED 1,999" } },

  /* ── Air Conditioner ── */
  { id: "h-as-24cw4rxs", brand: "hisense", categoryId: "ac", price: "AED 1,799", name: "Hi-Nano 24000 BTU", tag: "24K BTU Hi-Nano SEER 17", specs: { btu: "24,000 BTU", seer: "SEER 17", noise: "24 dB (Ultra Quiet)", filter: "Hi-Nano Ion Filter",  wifi: "Yes — VIDAA Connect", price: "AED 1,799" } },
  { id: "h-as-18cw4rxs", brand: "hisense", categoryId: "ac", price: "AED 1,299", name: "Hi-Nano 18000 BTU", tag: "18K BTU Hi-Nano SEER 16", specs: { btu: "18,000 BTU", seer: "SEER 16", noise: "25 dB",              filter: "Hi-Nano Ion Filter",  wifi: "Yes — VIDAA Connect", price: "AED 1,299" } },
  { id: "s-ar24txhqb",   brand: "samsung", categoryId: "ac", price: "AED 2,299", name: "WindFree 24000 BTU", tag: "24K BTU WindFree SEER 15", specs: { btu: "24,000 BTU", seer: "SEER 15", noise: "28 dB",              filter: "Tri-Care Filter",     wifi: "Yes — SmartThings",   price: "AED 2,299" } },
  { id: "lg-s4nw24k",    brand: "lg",      categoryId: "ac", price: "AED 1,999", name: "DualCool 24000 BTU", tag: "24K BTU DualCool SEER 15", specs: { btu: "24,000 BTU", seer: "SEER 15", noise: "26 dB",              filter: "PM 1.0 Filter",       wifi: "Yes — ThinQ",         price: "AED 1,999" } },
];

// ─── Division logic ─────────────────────────────────────────────────────────────

function getVisibleDivisions(division?: string | null, role?: string): Division[] {
  if (!division || division === "both" || role === "developer_admin" || role === "manager") return ["AV", "HA"];
  if (division === "AV" || division === "TV") return ["AV"];
  if (division === "HA")  return ["HA"];
  return ["AV", "HA"];
}

// ─── Helpers ────────────────────────────────────────────────────────────────────

function getProductsFor(categoryId: string, brandId: BrandId): CatalogProduct[] {
  return CATALOG_PRODUCTS.filter(p => p.categoryId === categoryId && p.brand === brandId);
}

function getBrandsFor(categoryId: string): BrandId[] {
  const brands = new Set(CATALOG_PRODUCTS.filter(p => p.categoryId === categoryId).map(p => p.brand));
  return Array.from(brands) as BrandId[];
}

// ─── Slot picker ────────────────────────────────────────────────────────────────

interface SelectedSlot { brand: BrandId; productId: string; }

function SlotPicker({
  slotLabel, slotColor, categoryId, value, onChange, lockedBrand,
}: {
  slotLabel: string; slotColor: string; categoryId: string | null;
  value: SelectedSlot | null;
  onChange: (s: SelectedSlot | null) => void;
  lockedBrand?: BrandId;
}) {
  const brands = categoryId ? getBrandsFor(categoryId).filter(b => lockedBrand ? b === lockedBrand : true) : [];
  const activeBrand = lockedBrand ?? value?.brand ?? null;
  const products = (categoryId && activeBrand) ? getProductsFor(categoryId, activeBrand) : [];

  const handleBrand = (b: BrandId) => {
    const prods = getProductsFor(categoryId!, b);
    onChange({ brand: b, productId: prods[0]?.id ?? "" });
  };

  return (
    <div className="rounded-xl p-3 space-y-2.5" style={{ backgroundColor: "rgba(255,255,255,0.03)", border: `1px solid ${slotColor}25` }}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-black" style={{ color: slotColor }}>{slotLabel}</p>
        {value && !lockedBrand && (
          <button onClick={() => onChange(null)} className="p-0.5 rounded-full hover:opacity-70" style={{ color: "rgba(255,255,255,0.3)" }}>
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {!categoryId ? (
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.28)" }}>Pick a category first</p>
      ) : (
        <>
          {/* Brand buttons */}
          {!lockedBrand && (
            <div className="flex flex-wrap gap-1">
              {brands.map(b => (
                <button key={b}
                  onClick={() => handleBrand(b)}
                  className="text-xs font-bold px-2 py-1 rounded-lg transition-all"
                  style={{
                    backgroundColor: activeBrand === b ? `${BRANDS[b].color}25` : "rgba(255,255,255,0.05)",
                    color: activeBrand === b ? (b === "hisense" ? ACCENT : "rgba(255,255,255,0.9)") : "rgba(255,255,255,0.45)",
                    border: activeBrand === b ? `1px solid ${BRANDS[b].color}50` : "1px solid rgba(255,255,255,0.07)",
                  }}>
                  {BRANDS[b].name}
                </button>
              ))}
            </div>
          )}

          {/* Model dropdown */}
          {(activeBrand || lockedBrand) && products.length > 0 && (
            <div className="relative">
              <select
                value={value?.productId ?? ""}
                onChange={e => onChange({ brand: activeBrand!, productId: e.target.value })}
                className="w-full text-xs font-bold px-3 py-2 rounded-xl appearance-none pr-8 focus:outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.07)", border: `1px solid ${slotColor}30`, color: "rgba(255,255,255,0.85)" }}
              >
                <option value="" disabled style={{ backgroundColor: "#0C1015" }}>— Select model —</option>
                {products.map(p => (
                  <option key={p.id} value={p.id} style={{ backgroundColor: "#0C1015" }}>{p.name} · {p.tag}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none" style={{ color: "rgba(255,255,255,0.35)" }} />
            </div>
          )}

          {activeBrand && products.length === 0 && (
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>No models for this brand</p>
          )}
        </>
      )}
    </div>
  );
}

// ─── Comparison table ────────────────────────────────────────────────────────────

function CompareTable({
  category, slots,
}: {
  category: CatalogCategory;
  slots: (CatalogProduct | null)[];
}) {
  const activeSlots = slots.filter(Boolean) as CatalogProduct[];
  if (activeSlots.length < 2) return null;

  const hisenseSlot = activeSlots[0];

  return (
    <div className="space-y-5">
      {/* Product headers */}
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${activeSlots.length}, 1fr)` }}>
        {activeSlots.map((product, idx) => {
          const isHisense = product.brand === "hisense";
          const brand = BRANDS[product.brand];
          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.07 }}
              className="rounded-2xl p-3 sm:p-4 flex flex-col items-center text-center border"
              style={{
                backgroundColor: isHisense ? "rgba(0,212,184,0.07)" : CARD_BG,
                borderColor: isHisense ? "rgba(0,212,184,0.35)" : "rgba(255,255,255,0.07)",
                boxShadow: isHisense ? `0 0 0 1px rgba(0,212,184,0.15), 0 4px 20px rgba(0,212,184,0.08)` : "none",
              }}
            >
              {isHisense && (
                <span className="text-xs font-black px-2 py-0.5 rounded-full mb-2"
                  style={{ backgroundColor: "rgba(0,212,184,0.2)", color: ACCENT }}>
                  ★ Hisense
                </span>
              )}
              <div className="w-12 h-12 rounded-xl mb-2 flex items-center justify-center font-black text-lg"
                style={{ backgroundColor: isHisense ? "rgba(0,212,184,0.12)" : "rgba(255,255,255,0.06)", color: isHisense ? ACCENT : "rgba(255,255,255,0.35)" }}>
                {brand.name[0]}
              </div>
              <p className="font-black text-xs sm:text-sm text-white leading-tight">{product.name}</p>
              <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.42)" }}>{product.tag}</p>
              {product.price && (
                <p className="text-xs font-black mt-1.5" style={{ color: isHisense ? ACCENT : "rgba(255,255,255,0.6)" }}>{product.price}</p>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Spec rows */}
      <div className="rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        {category.specRows.map((row, i) => {
          const values = activeSlots.map(p => p.specs[row.key] ?? "—");
          const hisenseVal = hisenseSlot.specs[row.key] ?? "—";
          return (
            <div key={row.key} className="grid items-stretch"
              style={{
                gridTemplateColumns: `1fr repeat(${activeSlots.length}, 1fr)`,
                borderBottom: i < category.specRows.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                backgroundColor: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
              }}>
              {/* Label */}
              <div className="px-3 py-3 sm:px-4 flex items-center">
                <p className="text-xs font-bold" style={{ color: "rgba(255,255,255,0.5)" }}>{row.label}</p>
              </div>
              {/* Values */}
              {activeSlots.map((product, idx) => {
                const isHisense = product.brand === "hisense";
                const val = values[idx];
                const hisenseIsFirst = hisenseSlot.brand === "hisense";
                const hisenseBetter = isHisense && hisenseIsFirst;
                return (
                  <div key={product.id}
                    className="px-2 py-3 sm:px-3 flex items-start gap-1"
                    style={{
                      backgroundColor: isHisense ? "rgba(0,212,184,0.04)" : "transparent",
                      borderLeft: isHisense ? "none" : "1px solid rgba(255,255,255,0.04)",
                    }}>
                    {isHisense ? (
                      val !== "—" && val !== "No" && val !== "—"
                        ? <Check className="w-3 h-3 mt-0.5 shrink-0" style={{ color: ACCENT }} />
                        : <Minus className="w-3 h-3 mt-0.5 shrink-0" style={{ color: "rgba(255,255,255,0.2)" }} />
                    ) : null}
                    <p className="text-xs leading-snug" style={{
                      color: isHisense ? (val === "No" || val === "—" ? "rgba(255,255,255,0.4)" : ACCENT) : "rgba(255,255,255,0.5)",
                      fontWeight: isHisense ? 700 : 400,
                    }}>
                      {val}
                    </p>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Promoter tip */}
      <div className="rounded-2xl p-4 border" style={{ backgroundColor: "rgba(0,212,184,0.05)", borderColor: "rgba(0,212,184,0.15)" }}>
        <p className="text-xs font-black mb-1" style={{ color: ACCENT }}>💡 Promoter Selling Point</p>
        <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>{category.tip}</p>
      </div>
    </div>
  );
}

// ─── Main page ─────────────────────────────────────────────────────────────────

export default function CompareToolPage({ onBack, onAdmin }: CompareToolPageProps) {
  const { user, logout } = useAuth();

  const visibleDivisions = getVisibleDivisions(user?.division, user?.role);
  const availableCategories = CATALOG_CATEGORIES.filter(c => visibleDivisions.includes(c.division));

  const [selectedCatId, setSelectedCatId] = useState<string | null>(null);
  const [slotA, setSlotA] = useState<SelectedSlot | null>(null);
  const [slotB, setSlotB] = useState<SelectedSlot | null>(null);
  const [slotC, setSlotC] = useState<SelectedSlot | null>(null);
  const [showC, setShowC] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);

  const selectedCategory = selectedCatId ? CATALOG_CATEGORIES.find(c => c.id === selectedCatId) ?? null : null;

  const productA = useMemo(() => slotA ? CATALOG_PRODUCTS.find(p => p.id === slotA.productId) ?? null : null, [slotA]);
  const productB = useMemo(() => slotB ? CATALOG_PRODUCTS.find(p => p.id === slotB.productId) ?? null : null, [slotB]);
  const productC = useMemo(() => (slotC && showC) ? CATALOG_PRODUCTS.find(p => p.id === slotC.productId) ?? null : null, [slotC, showC]);

  const handleCategoryChange = (catId: string) => {
    setSelectedCatId(catId);
    const hisenseProds = getProductsFor(catId, "hisense");
    setSlotA({ brand: "hisense", productId: hisenseProds[0]?.id ?? "" });
    setSlotB(null);
    setSlotC(null);
    setShowC(false);
  };

  const divisionLabel = visibleDivisions.length === 1
    ? visibleDivisions[0] === "AV" ? "AV Mode — Televisions & Laser TV" : "HA Mode — Home Appliances"
    : "All Products";
  const divisionColor = visibleDivisions.length === 1 && visibleDivisions[0] === "AV" ? "#8B5CF6" : visibleDivisions.length === 1 ? "#00D4B8" : "#94A3B8";

  const canCompare = !!selectedCategory && !!productA && !!productB;

  return (
    <SidebarLayout
      active="compareIQ"
      onHome={onBack}
      onSpecIQ={onBack}
      onCompareIQ={() => {}}
      onPitchIQ={onBack}
      onTrainingIQ={onBack}
      onHowItWorks={onBack}
      onAdmin={onAdmin}
      onLogout={() => { logout(); onBack(); }}
      hideTopBar={false}
      compactSidebar={true}
    >
      <div style={{ backgroundColor: "#111720", minHeight: "100%" }}>

        {/* ── Page header ── */}
        <div className="px-5 sm:px-6 py-4 border-b flex items-center justify-between"
          style={{ background: "linear-gradient(135deg, #0C1015 0%, #111720 100%)", borderColor: "rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #4F46E5, #7C3AED)" }}>
              <BarChart2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="font-black text-xl text-white">Compare <span style={{ color: ACCENT }}>IQ</span></h1>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.42)" }}>Build your own side-by-side comparison</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: `${divisionColor}18`, color: divisionColor, border: `1px solid ${divisionColor}30` }}>
              {divisionLabel}
            </span>
            <button
              onClick={() => setPanelOpen(o => !o)}
              className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition-all"
              style={{ backgroundColor: panelOpen ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.06)", color: panelOpen ? "#818CF8" : "rgba(255,255,255,0.5)", border: panelOpen ? "1px solid rgba(99,102,241,0.3)" : "1px solid rgba(255,255,255,0.08)" }}>
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {panelOpen ? "Hide picker" : "Open picker"}
            </button>
          </div>
        </div>

        {/* ── Main layout: picker | table ── */}
        <div className="flex" style={{ minHeight: "calc(100vh - 80px)" }}>

          {/* ── Left picker panel ── */}
          <AnimatePresence initial={false}>
            {panelOpen && (
              <motion.aside
                initial={{ width: 0, opacity: 0 }} animate={{ width: 280, opacity: 1 }} exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="shrink-0 border-r overflow-hidden"
                style={{ borderColor: "rgba(255,255,255,0.07)", backgroundColor: "#0C1015" }}
              >
                <div className="w-[280px] p-4 space-y-5 overflow-y-auto" style={{ maxHeight: "calc(100vh - 80px)" }}>

                  {/* Category picker */}
                  <div>
                    <p className="text-xs font-black tracking-wider mb-2 uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>1. Choose Category</p>
                    <div className="space-y-1.5">
                      {availableCategories.map(cat => {
                        const active = selectedCatId === cat.id;
                        const divColor = cat.division === "AV" ? "#8B5CF6" : "#00D4B8";
                        return (
                          <button
                            key={cat.id}
                            onClick={() => handleCategoryChange(cat.id)}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all"
                            style={{
                              backgroundColor: active ? `${divColor}12` : "rgba(255,255,255,0.03)",
                              border: active ? `1px solid ${divColor}35` : "1px solid rgba(255,255,255,0.06)",
                            }}
                          >
                            <span className="text-lg shrink-0">{cat.icon}</span>
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-sm truncate" style={{ color: active ? "#fff" : "rgba(255,255,255,0.65)" }}>{cat.label}</p>
                              <p className="text-xs" style={{ color: divColor, opacity: 0.8 }}>{cat.division === "AV" ? "Audio & Visual" : "Home Appliances"}</p>
                            </div>
                            {active && <ChevronRight className="w-3.5 h-3.5 shrink-0" style={{ color: divColor }} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Slot pickers */}
                  {selectedCatId && (
                    <div className="space-y-3">
                      <p className="text-xs font-black tracking-wider uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>2. Select Products</p>

                      {/* Slot A — always Hisense */}
                      <SlotPicker
                        slotLabel="Column A — Hisense"
                        slotColor={ACCENT}
                        categoryId={selectedCatId}
                        value={slotA}
                        onChange={setSlotA}
                        lockedBrand="hisense"
                      />

                      {/* Slot B — competitor 1 */}
                      <SlotPicker
                        slotLabel="Column B — Competitor 1"
                        slotColor="#F59E0B"
                        categoryId={selectedCatId}
                        value={slotB}
                        onChange={setSlotB}
                      />

                      {/* Add/show slot C */}
                      {!showC ? (
                        <button
                          onClick={() => setShowC(true)}
                          className="w-full py-2 rounded-xl text-xs font-bold transition-all"
                          style={{ border: "1px dashed rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.35)" }}>
                          + Add a 3rd competitor
                        </button>
                      ) : (
                        <SlotPicker
                          slotLabel="Column C — Competitor 2"
                          slotColor="#EF4444"
                          categoryId={selectedCatId}
                          value={slotC}
                          onChange={v => { setSlotC(v); if (!v) setShowC(false); }}
                        />
                      )}
                    </div>
                  )}

                  {/* Ready hint */}
                  {!canCompare && selectedCatId && (
                    <div className="flex items-start gap-2 px-3 py-2.5 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.03)", border: CARD_BDR }}>
                      <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: "rgba(255,255,255,0.3)" }} />
                      <p className="text-xs" style={{ color: "rgba(255,255,255,0.38)" }}>
                        Pick a competitor in Column B to see the comparison table.
                      </p>
                    </div>
                  )}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* ── Right: comparison or empty state ── */}
          <div className="flex-1 overflow-auto px-4 sm:px-6 py-5">
            {!selectedCategory ? (
              /* No category selected yet */
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: "linear-gradient(135deg, #4F46E54A, #7C3AED4A)", border: "1px solid rgba(99,102,241,0.2)" }}>
                  <BarChart2 className="w-8 h-8" style={{ color: "rgba(99,102,241,0.7)" }} />
                </div>
                <h2 className="font-black text-xl text-white mb-2">Build Your Comparison</h2>
                <p className="text-sm max-w-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Use the picker panel on the left to choose a product category and the models you want to compare.
                </p>
                {!panelOpen && (
                  <button onClick={() => setPanelOpen(true)}
                    className="mt-5 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold"
                    style={{ backgroundColor: "rgba(99,102,241,0.15)", color: "#818CF8", border: "1px solid rgba(99,102,241,0.3)" }}>
                    <SlidersHorizontal className="w-4 h-4" /> Open Product Picker
                  </button>
                )}
              </div>
            ) : !canCompare ? (
              /* Category selected but not enough products */
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <span className="text-5xl mb-4">{selectedCategory.icon}</span>
                <h2 className="font-black text-lg text-white mb-2">{selectedCategory.label} ready</h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Now pick a competitor brand and model in Column B to generate the comparison.
                </p>
              </div>
            ) : (
              /* Full comparison table */
              <motion.div
                key={`${selectedCatId}-${slotA?.productId}-${slotB?.productId}-${slotC?.productId}`}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
                <div className="flex items-center gap-2 mb-5">
                  <span className="text-xl">{selectedCategory.icon}</span>
                  <div>
                    <h2 className="font-black text-lg text-white">{selectedCategory.label}</h2>
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                      {[productA, productB, productC].filter(Boolean).map(p => BRANDS[p!.brand].name).join(" vs ")}
                    </p>
                  </div>
                </div>
                <CompareTable
                  category={selectedCategory}
                  slots={[productA, productB, productC].filter(Boolean) as CatalogProduct[]}
                />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </SidebarLayout>
  );
}
