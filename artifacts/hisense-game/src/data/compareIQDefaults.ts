export type Division = "AV" | "HA";
export type BrandId  = "hisense" | "samsung" | "lg" | "sony" | "tcl";

export interface SpecRowDef { key: string; label: string; }

export interface CatalogCategory {
  id: string; icon: string; label: string; division: Division;
  specRows: SpecRowDef[];
  tip: string;
}

export interface CatalogProduct {
  id: string; brand: BrandId; categoryId: string;
  name: string; tag: string; price?: string;
  specs: Record<string, string>;
}

export const BRANDS: Record<BrandId, { name: string; color: string }> = {
  hisense: { name: "Hisense", color: "#00D4B8" },
  samsung: { name: "Samsung", color: "#4B8EFF" },
  lg:      { name: "LG",      color: "#FF6B8A" },
  sony:    { name: "Sony",    color: "#B0B8C8" },
  tcl:     { name: "TCL",     color: "#FFA726" },
};

export const DEFAULT_CATEGORIES: CatalogCategory[] = [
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
      { key: "sizes",    label: "Screen Range"   },
      { key: "type",     label: "Laser Type"     },
      { key: "bright",   label: "Brightness"     },
      { key: "color",    label: "Colour Gamut"   },
      { key: "res",      label: "Resolution"     },
      { key: "lifespan", label: "Laser Lifespan" },
      { key: "hdr",      label: "HDR Formats"    },
      { key: "os",       label: "Smart OS"       },
    ],
    tip: "Hisense invented the Laser TV category. The L9Q's 107% BT.2020 and 3,000 ANSI Lm outperforms Samsung's Premiere on brightness and colour volume. Remind customers: no bulb, 25,000-hour laser lifespan, and a true cinema-scale image from 1.5 m throw distance.",
  },
  {
    id: "soundbar", icon: "🔊", label: "Soundbar", division: "AV",
    specRows: [
      { key: "config", label: "Channel Config"      },
      { key: "power",  label: "Total Output Power"  },
      { key: "dolby",  label: "Dolby Atmos"         },
      { key: "dtsx",   label: "DTS:X"               },
      { key: "rears",  label: "Wireless Rear Spkrs" },
      { key: "earc",   label: "HDMI eARC"           },
      { key: "bt",     label: "Bluetooth"           },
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

export const DEFAULT_PRODUCTS: CatalogProduct[] = [
  // ── ULED TV ──────────────────────────────────────────────
  { id: "h-u8nq-85",    brand: "hisense", categoryId: "uled", name: "U8NQ",             tag: '85" Mini-LED ULED X — 2025',            specs: { sizes: '65", 75", 85", 100"',           panel: "Mini-LED ULED X (Quantum Dot)",               hz: "144 Hz (VRR, ALLM, G-Sync Compatible)", hdr: "Dolby Vision IQ · HDR10+ Adaptive · HLG", dimming: "1,500+ Local Dimming Zones",           os: "VIDAA U8", audio: "4.1.2ch · 80 W · Dolby Atmos"          } },
  { id: "h-u7nq-75",    brand: "hisense", categoryId: "uled", name: "U7NQ",             tag: '75" Mini-LED ULED — 2025',              specs: { sizes: '55", 65", 75", 85"',            panel: "Mini-LED ULED (Quantum Dot)",                 hz: "144 Hz (VRR, ALLM)",                   hdr: "Dolby Vision IQ · HDR10+ · HLG",          dimming: "1,000 Local Dimming Zones",            os: "VIDAA U8", audio: "2.1ch · 40 W · Dolby Atmos"            } },
  { id: "h-u6nq-65",    brand: "hisense", categoryId: "uled", name: "U6NQ",             tag: '65" ULED — 2025',                       specs: { sizes: '50", 55", 65", 75"',            panel: "ULED LCD (Quantum Dot)",                      hz: "60 Hz",                                hdr: "Dolby Vision · HDR10+ · HLG",             dimming: "Full-Array Local Dimming",             os: "VIDAA U8", audio: "2.0ch · 24 W · DTS Virtual:X"          } },
  { id: "s-qn90f-85",   brand: "samsung", categoryId: "uled", name: "Neo QLED QN90F",  tag: '85" Neo QLED — 2025',                   specs: { sizes: '55", 65", 75", 85", 98"',       panel: "Neo QLED (Mini-LED Quantum Dot)",              hz: "144 Hz (VRR, ALLM)",                   hdr: "HDR10+ Adaptive",                          dimming: "Quantum Matrix Technology Pro",        os: "Tizen 9.0", audio: "4.2.2ch OTS+ · 60 W"              } },
  { id: "s-s95f-65",    brand: "samsung", categoryId: "uled", name: "OLED S95F",       tag: '65" QD-OLED — 2025',                    specs: { sizes: '55", 65", 77"',                 panel: "QD-OLED (Self-Emissive)",                     hz: "144 Hz (VRR, ALLM, G-Sync Ultimate)",  hdr: "HDR10+ Adaptive · Dolby Vision",           dimming: "Self-Emissive — Pixel-Level",          os: "Tizen 9.0", audio: "4.2.2ch OTS Pro · 60 W"           } },
  { id: "s-qn85f-75",   brand: "samsung", categoryId: "uled", name: "Neo QLED QN85F",  tag: '75" Neo QLED — 2025',                   specs: { sizes: '55", 65", 75", 85"',            panel: "Neo QLED (Mini-LED Quantum Dot)",              hz: "144 Hz (VRR, ALLM)",                   hdr: "HDR10+ Adaptive",                          dimming: "Quantum Matrix Technology",            os: "Tizen 9.0", audio: "2.2.2ch OTS · 40 W"               } },
  { id: "lg-g5-77",     brand: "lg",      categoryId: "uled", name: "OLED G5",         tag: '77" OLED evo Gallery — 2025',           specs: { sizes: '55", 65", 77", 83", 97"',       panel: "OLED evo Gallery (MLA+ Panel)",               hz: "165 Hz (VRR, ALLM, G-Sync Compatible)", hdr: "Dolby Vision IQ · HDR10+ · HLG",          dimming: "Self-Emissive — Pixel-Level",          os: "webOS 25", audio: "5.1.2ch · 60 W · Dolby Atmos"         } },
  { id: "lg-c5-65",     brand: "lg",      categoryId: "uled", name: "OLED C5",         tag: '65" OLED evo — 2025',                   specs: { sizes: '42", 48", 55", 65", 77", 83"',  panel: "OLED evo (MLA Panel)",                        hz: "144 Hz (VRR, ALLM, G-Sync Compatible)", hdr: "Dolby Vision IQ · HDR10+ · HLG",          dimming: "Self-Emissive — Pixel-Level",          os: "webOS 25", audio: "5.1.2ch · 60 W · Dolby Atmos"         } },
  { id: "lg-qned91-86", brand: "lg",      categoryId: "uled", name: "QNED91",          tag: '86" QNED Mini-LED — 2025',              specs: { sizes: '75", 86"',                      panel: "QNED Mini-LED (Quantum Dot NanoCell)",         hz: "120 Hz (VRR, ALLM)",                   hdr: "Dolby Vision IQ · HDR10+ · HLG",          dimming: "Mini-LED Local Dimming Pro",           os: "webOS 25", audio: "2.2ch · 40 W · Dolby Atmos"           } },
  { id: "sony-b9-85",   brand: "sony",    categoryId: "uled", name: "BRAVIA 9 (XR90)", tag: '85" Mini-LED — 2025',                   specs: { sizes: '65", 75", 85"',                 panel: "Mini-LED XR (Cognitive XR Processor)",         hz: "120 Hz (VRR, ALLM)",                   hdr: "Dolby Vision · HDR10+ · HLG",             dimming: "XR Backlight Master Drive",            os: "Google TV", audio: "5.1.2ch · 85 W · Dolby Atmos"         } },
  { id: "sony-b8-65",   brand: "sony",    categoryId: "uled", name: "BRAVIA 8 II (XR80)", tag: '65" OLED — 2025',                   specs: { sizes: '55", 65", 77"',                 panel: "OLED XR (Cognitive XR Processor)",             hz: "120 Hz (VRR, ALLM)",                   hdr: "Dolby Vision · HDR10+ · HLG",             dimming: "Self-Emissive — Pixel-Level",          os: "Google TV", audio: "3.2ch · 60 W · Dolby Atmos"           } },
  { id: "sony-b7-75",   brand: "sony",    categoryId: "uled", name: "BRAVIA 7 (XR70)", tag: '75" Mini-LED — 2025',                   specs: { sizes: '55", 65", 75", 85"',            panel: "Mini-LED XR (Cognitive XR Processor)",         hz: "120 Hz (VRR, ALLM)",                   hdr: "Dolby Vision · HDR10+ · HLG",             dimming: "XR Backlight Master Drive",            os: "Google TV", audio: "2.1ch · 50 W · Dolby Atmos"           } },
  { id: "tcl-qm891g",   brand: "tcl",     categoryId: "uled", name: "QM891G",          tag: '85" QD-Mini LED — 2025',                specs: { sizes: '65", 75", 85", 98"',            panel: "QD-Mini LED (AiPQ Engine Pro)",                hz: "144 Hz (VRR, ALLM, G-Sync Compatible)", hdr: "Dolby Vision IQ · HDR10+ Adaptive",        dimming: "Multi-Zone Mini-LED Dimming",          os: "Google TV", audio: "2.1ch · 60 W · Dolby Atmos"           } },
  { id: "tcl-c855pro",  brand: "tcl",     categoryId: "uled", name: "C855 Pro",        tag: '75" QD-Mini LED — 2025',                specs: { sizes: '65", 75", 85"',                 panel: "QD-Mini LED (AiPQ Engine)",                    hz: "144 Hz (VRR, ALLM)",                   hdr: "Dolby Vision IQ · HDR10+",                dimming: "Local Dimming — Full Array",           os: "Google TV", audio: "2.1ch · 40 W · Dolby Atmos"           } },
  { id: "tcl-c755-65",  brand: "tcl",     categoryId: "uled", name: "C755",            tag: '65" QLED — 2025',                       specs: { sizes: '55", 65", 75", 85"',            panel: "QLED (Quantum Dot)",                           hz: "60 Hz",                                hdr: "Dolby Vision · HDR10+",                   dimming: "Direct Full-Array Dimming",            os: "Google TV", audio: "2.0ch · 24 W · Dolby Digital"          } },

  // ── Laser TV ─────────────────────────────────────────────
  { id: "h-l9q",        brand: "hisense", categoryId: "laser", name: "Laser TV L9Q",       tag: '100"–130" Triple-Laser UST',        specs: { sizes: '100" – 130" (adj. from 1.5 m)', type: "Triple-Laser Ultra-Short Throw", bright: "3,000 ANSI Lumens", color: "107% BT.2020",   res: "Native 4K UHD", lifespan: "25,000 hours", hdr: "Dolby Vision · HDR10",              os: "VIDAA Smart OS"         } },
  { id: "h-px3-pro",    brand: "hisense", categoryId: "laser", name: "TriChroma PX3-Pro",  tag: '100" Triple-Laser UST — 2025',      specs: { sizes: '100" (adj. from 1.0 m)',        type: "TriChroma Triple-Laser UST",     bright: "3,200 ANSI Lumens", color: "110% BT.2020",   res: "Native 4K UHD", lifespan: "25,000 hours", hdr: "Dolby Vision · HDR10+ · HLG",       os: "VIDAA Smart OS"         } },
  { id: "h-l5g",        brand: "hisense", categoryId: "laser", name: "Laser TV L5G",       tag: '80"–120" Single-Laser UST',         specs: { sizes: '80" – 120" (adj. from 1.5 m)', type: "Single-Laser Ultra-Short Throw", bright: "2,200 ANSI Lumens", color: "98% DCI-P3",     res: "Native 4K UHD", lifespan: "25,000 hours", hdr: "HDR10 · HLG",                       os: "VIDAA Smart OS"         } },
  { id: "s-lsp9tg",     brand: "samsung", categoryId: "laser", name: "The Premiere LSP9TG", tag: '100"–130" Triple-Laser UST',       specs: { sizes: '100" – 130" (adj. from 1.5 m)', type: "Triple-Laser Ultra-Short Throw", bright: "2,800 ANSI Lumens", color: "100% DCI-P3",    res: "Native 4K UHD", lifespan: "20,000 hours", hdr: "HDR10+",                            os: "Tizen (Smart TV UI)"    } },
  { id: "lg-hu915qe",   brand: "lg",      categoryId: "laser", name: "CineBeam HU915QE",   tag: '90"–120" Triple-Laser UST',         specs: { sizes: '90" – 120" (adj. from 1.0 m)', type: "Triple-Laser Ultra-Short Throw", bright: "3,700 ANSI Lumens", color: "100% DCI-P3",    res: "Native 4K UHD", lifespan: "20,000 hours", hdr: "Dolby Vision · HDR10 · HLG",        os: "webOS (Smart TV UI)"   } },

  // ── Soundbar ─────────────────────────────────────────────
  { id: "h-ax5100g",    brand: "hisense", categoryId: "soundbar", name: "AX5100G",       tag: "7.1.4ch 510W — Dolby Atmos",           specs: { config: "7.1.4ch (bar + sub + wireless rears)", power: "510 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X (Object-Based)",          rears: "Included Wireless Rear Speakers",       earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.0" } },
  { id: "h-ax3120g",    brand: "hisense", categoryId: "soundbar", name: "AX3120G",       tag: "3.1.2ch 320W — Dolby Atmos",           specs: { config: "3.1.2ch (bar + wireless sub)",         power: "320 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X (Object-Based)",          rears: "Not Included",                         earc: "HDMI 2.0 eARC", bt: "Bluetooth 5.0" } },
  { id: "s-hwq990f",    brand: "samsung", categoryId: "soundbar", name: "HW-Q990F",      tag: "11.1.4ch 656W — 2025 Flagship",        specs: { config: "11.1.4ch (bar + sub + wireless rears)", power: "656 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X (Object-Based)",          rears: "Included Wireless Rear Speakers",       earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.3" } },
  { id: "s-hwq800f",    brand: "samsung", categoryId: "soundbar", name: "HW-Q800F",      tag: "5.1.2ch 360W — 2025",                  specs: { config: "5.1.2ch (bar + sub + wireless rears)", power: "360 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X (Object-Based)",          rears: "Included Wireless Rear Speakers",       earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.3" } },
  { id: "lg-sc9s",      brand: "lg",      categoryId: "soundbar", name: "SC9S",          tag: "3.1.3ch 400W — 2025",                  specs: { config: "3.1.3ch (bar + wireless subwoofer)",   power: "400 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS Virtual:X (not native DTS:X)", rears: "Not Included",                        earc: "HDMI 2.0 eARC", bt: "Bluetooth 5.0" } },
  { id: "lg-s95qr",     brand: "lg",      categoryId: "soundbar", name: "S95QR",         tag: "9.1.5ch 810W — Meridian Audio",        specs: { config: "9.1.5ch (bar + sub + wireless rears)", power: "810 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X Pro (Object-Based)",      rears: "Included Wireless Rear Speakers",       earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.0" } },
  { id: "sony-hta9m2",  brand: "sony",    categoryId: "soundbar", name: "HT-A9M2",       tag: "7.1.4ch 504W — 360 Spatial Sound",     specs: { config: "7.1.4ch (4 wireless omni spkrs + sub)", power: "504 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X (Object-Based)",         rears: "4 Wireless Omni Speakers Included",    earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.0" } },
  { id: "sony-hta5000", brand: "sony",    categoryId: "soundbar", name: "HT-A5000",      tag: "5.1.2ch 450W — Dolby Atmos",           specs: { config: "5.1.2ch (bar + wireless subwoofer)",   power: "450 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X (Object-Based)",          rears: "Optional (RS5 add-on)",                earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.0" } },
  { id: "tcl-ts9030",   brand: "tcl",     categoryId: "soundbar", name: "TS9030",        tag: "3.1.2ch 400W — Ray·Danz",              specs: { config: "3.1.2ch (Ray·Danz bar + wireless sub)", power: "400 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "No DTS:X",                     rears: "Not Included",                         earc: "HDMI 2.0 eARC", bt: "Bluetooth 5.0" } },
  { id: "tcl-ts9132",   brand: "tcl",     categoryId: "soundbar", name: "TS9132",        tag: "5.1.2ch 420W — Dolby Atmos",           specs: { config: "5.1.2ch (bar + sub + wireless rears)", power: "420 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "No DTS:X",                     rears: "Included Wireless Rear Speakers",       earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.0" } },

  // ── Refrigerator ─────────────────────────────────────────
  { id: "h-px3pro",     brand: "hisense", categoryId: "fridge", price: "AED 3,499", name: "PureView PX3-Pro", tag: "601L French Door",    specs: { capacity: "601 L", type: "4-Door French",  inverter: "Premium Inverter",  cooling: "Multi Air Flow 360°", energy: "A++", water: "Yes — External", wifi: "Yes — VIDAA Connect", price: "AED 3,499" } },
  { id: "h-rf752n4swd", brand: "hisense", categoryId: "fridge", price: "AED 2,899", name: "RF752N4SWD",       tag: "752L Side-by-Side",   specs: { capacity: "752 L", type: "Side-by-Side",   inverter: "Inverter",          cooling: "Twin Fan Cooling",    energy: "A+",  water: "Yes — External", wifi: "No",                  price: "AED 2,899" } },
  { id: "s-rf65a",      brand: "samsung", categoryId: "fridge", price: "AED 5,999", name: "RF65A977FSR",      tag: "647L French Door",    specs: { capacity: "647 L", type: "4-Door French",  inverter: "Digital Inverter",  cooling: "Twin Cooling Plus",   energy: "A+",  water: "Yes — Internal", wifi: "Yes — SmartThings",   price: "AED 5,999" } },
  { id: "s-rs68a",      brand: "samsung", categoryId: "fridge", price: "AED 4,499", name: "RS68A8530S9",      tag: "634L Side-by-Side",   specs: { capacity: "634 L", type: "Side-by-Side",   inverter: "Digital Inverter",  cooling: "Twin Cooling",        energy: "A",   water: "Yes — External", wifi: "Yes — SmartThings",   price: "AED 4,499" } },
  { id: "lg-gbp62",     brand: "lg",      categoryId: "fridge", price: "AED 2,299", name: "GBP62PZNB",        tag: "509L Bottom Freezer", specs: { capacity: "509 L", type: "Bottom Freezer", inverter: "Linear Inverter",   cooling: "Smart Diagnosis",     energy: "A++", water: "No",             wifi: "No",                  price: "AED 2,299" } },
  { id: "lg-gsjv91",    brand: "lg",      categoryId: "fridge", price: "AED 4,999", name: "GSJV91BSAE",       tag: "635L Side-by-Side",   specs: { capacity: "635 L", type: "Side-by-Side",   inverter: "Linear Inverter",   cooling: "Door Cooling+",       energy: "A+",  water: "Yes — External", wifi: "Yes — ThinQ",         price: "AED 4,999" } },

  // ── Washing Machine ──────────────────────────────────────
  { id: "h-wf5s1045",   brand: "hisense", categoryId: "washer", price: "AED 1,899", name: "WF5S1045BT",   tag: "10kg A+++ Inverter",  specs: { load: "10 kg", rpm: "1,400 RPM", energy: "A+++ (Best)", steam: "Yes", ai: "AI Wash + Sensor Load", noise: "48 dB wash / 74 dB spin", price: "AED 1,899" } },
  { id: "h-wfga90141",  brand: "hisense", categoryId: "washer", price: "AED 1,299", name: "WFGA90141VM",  tag: "9kg A++ Inverter",    specs: { load: "9 kg",  rpm: "1,400 RPM", energy: "A++",         steam: "No",  ai: "Standard",               noise: "52 dB wash / 76 dB spin", price: "AED 1,299" } },
  { id: "s-wd10t654",   brand: "samsung", categoryId: "washer", price: "AED 2,899", name: "WD10T654DBX",  tag: "10kg A+++ Digital",   specs: { load: "10 kg", rpm: "1,400 RPM", energy: "A+++ (Best)", steam: "Yes", ai: "AI Control via App",     noise: "44 dB wash / 72 dB spin", price: "AED 2,899" } },
  { id: "s-ww11bb744",  brand: "samsung", categoryId: "washer", price: "AED 2,499", name: "WW11BB744DGB", tag: "11kg Ecobubble",       specs: { load: "11 kg", rpm: "1,400 RPM", energy: "A+++",        steam: "Yes", ai: "AI Wash",                noise: "46 dB wash / 74 dB spin", price: "AED 2,499" } },
  { id: "lg-f4v510",    brand: "lg",      categoryId: "washer", price: "AED 2,199", name: "F4V510SSE",    tag: "10kg A+++ AI DD™",    specs: { load: "10 kg", rpm: "1,400 RPM", energy: "A+++ (Best)", steam: "Yes", ai: "AI Direct Drive™",       noise: "47 dB wash / 74 dB spin", price: "AED 2,199" } },
  { id: "lg-f6v1010",   brand: "lg",      categoryId: "washer", price: "AED 1,999", name: "F6V1010BTSE",  tag: "10kg A+++ Steam",     specs: { load: "10 kg", rpm: "1,000 RPM", energy: "A+++",        steam: "Yes", ai: "AI DD™ Basic",           noise: "49 dB wash / 75 dB spin", price: "AED 1,999" } },

  // ── Air Conditioner ──────────────────────────────────────
  { id: "h-as-24cw4rxs", brand: "hisense", categoryId: "ac", price: "AED 1,799", name: "Hi-Nano 24000 BTU", tag: "24K BTU SEER 17", specs: { btu: "24,000 BTU", seer: "SEER 17", noise: "24 dB (Ultra Quiet)", filter: "Hi-Nano Ion Filter", wifi: "Yes — VIDAA Connect", price: "AED 1,799" } },
  { id: "h-as-18cw4rxs", brand: "hisense", categoryId: "ac", price: "AED 1,299", name: "Hi-Nano 18000 BTU", tag: "18K BTU SEER 16", specs: { btu: "18,000 BTU", seer: "SEER 16", noise: "25 dB",              filter: "Hi-Nano Ion Filter", wifi: "Yes — VIDAA Connect", price: "AED 1,299" } },
  { id: "s-ar24txhqb",   brand: "samsung", categoryId: "ac", price: "AED 2,299", name: "WindFree 24000 BTU", tag: "24K BTU SEER 15", specs: { btu: "24,000 BTU", seer: "SEER 15", noise: "28 dB",              filter: "Tri-Care Filter",    wifi: "Yes — SmartThings",   price: "AED 2,299" } },
  { id: "lg-s4nw24k",    brand: "lg",      categoryId: "ac", price: "AED 1,999", name: "DualCool 24000 BTU", tag: "24K BTU SEER 15", specs: { btu: "24,000 BTU", seer: "SEER 15", noise: "26 dB",              filter: "PM 1.0 Filter",      wifi: "Yes — ThinQ",         price: "AED 1,999" } },
];
