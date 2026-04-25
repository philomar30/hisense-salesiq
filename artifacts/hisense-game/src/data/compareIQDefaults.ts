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
    tip: "The UR9 RGB MiniLED hits 8,000 nits with 3,584 RGB dimming zones — no competitor matches that brightness. U8Q reaches 5,000 nits at 165 Hz with Devialet-tuned audio. Lead with peak brightness, Hi-View AI Engine, and VIDAA U9's hands-free voice for gamers and cinephiles.",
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
    tip: "Hisense invented the Laser TV category. The TriChroma PX3-Pro reaches 110% BT.2020 at 3,200 ANSI Lm — more colour volume and brightness than Samsung's Premiere. Remind customers: no bulb, 25,000-hour laser lifespan, and a true cinema-scale image from 1.0–1.5 m throw.",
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
      { key: "capacity", label: "Net Capacity"    },
      { key: "type",     label: "Door Style"      },
      { key: "inverter", label: "Inverter Motor"  },
      { key: "cooling",  label: "Cooling System"  },
      { key: "energy",   label: "Energy Rating"   },
      { key: "water",    label: "Water Dispenser" },
      { key: "wifi",     label: "Smart Display"   },
      { key: "price",    label: "Price (AED)"     },
    ],
    tip: "Hisense Multi Airflow + Metal Cooling keeps every shelf at an even temperature — measurably better than single-fan competitors. The 615L flagship features a 6.86\" TFT touchscreen and built-in ice-maker at a price well below Samsung. Lead with freshness tech, capacity, and smart display.",
  },
  {
    id: "washer", icon: "🫧", label: "Washing Machine", division: "HA",
    specRows: [
      { key: "load",   label: "Capacity"          },
      { key: "rpm",    label: "Spin Speed"         },
      { key: "motor",  label: "Motor Technology"  },
      { key: "steam",  label: "Steam Wash"        },
      { key: "wifi",   label: "Smart Control"     },
      { key: "jet",    label: "Jet Wash"          },
      { key: "price",  label: "Price (AED)"       },
    ],
    tip: "Every Hisense washer uses a BLDC Inverter motor — quieter, longer-lasting, and more efficient than standard inverters. WiFi ConnectLife, Allergy Care Steam, and Jet Wash come standard on Series 3 and above. Pitch Hisense as full-featured at a competitive price vs. Samsung and LG.",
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
  // ── ULED TV — Hisense (real GCC 2025 specs from tvSpecData.ts) ───────────────
  {
    id: "h-uled-ur9",
    brand: "hisense", categoryId: "uled",
    name: "UR9 RGB MiniLED",
    tag: '100" · 116" · RGB MiniLED Flagship 2025',
    specs: {
      sizes:   '100" · 116"',
      panel:   "RGB MiniLED (3,456–3,584 RGB Dimming Zones)",
      hz:      "165 Hz Game Mode Ultra · AMD FreeSync Premium Pro · VRR",
      hdr:     "Dolby Vision IQ · HDR10+ Adaptive · IMAX Enhanced · Filmmaker Mode",
      dimming: "3,456–3,584 RGB Local Dimming Zones · Up to 8,000 nits",
      os:      "VIDAA U9 · Hands-Free Voice · Alexa Built-in · Wi-Fi 6E",
      audio:   "6.2.2ch · 110 W · Devialet Tuned · Dolby Atmos · WiSA SoundSend",
    },
  },
  {
    id: "h-uled-u8q",
    brand: "hisense", categoryId: "uled",
    name: "U8Q Mini-LED PRO",
    tag: '55"–100" · Mini-LED PRO Flagship 2025',
    specs: {
      sizes:   '55" · 65" · 75" · 85" · 100"',
      panel:   "Mini-LED PRO · QLED (Quantum Dot)",
      hz:      "165 Hz Game Mode Ultra · AMD FreeSync Premium Pro · VRR",
      hdr:     "Dolby Vision IQ · HDR10+ Adaptive · IMAX Enhanced · Filmmaker Mode",
      dimming: "Multi-Zone Mini-LED PRO · Up to 5,000 nits · Pantone Validated",
      os:      "VIDAA U9 · Hands-Free Voice · Wi-Fi 6E · Infinity Vision Design",
      audio:   "4.1.2ch · 90 W · Devialet Tuned · Dolby Atmos · WiSA SoundSend",
    },
  },
  {
    id: "h-uled-u7q-pro",
    brand: "hisense", categoryId: "uled",
    name: "U7Q PRO Mini-LED PRO",
    tag: '55"–100" · Mini-LED PRO Premium 2025',
    specs: {
      sizes:   '55" · 65" · 75" · 85" · 100"',
      panel:   "Mini-LED PRO · QLED (Quantum Dot)",
      hz:      "165 Hz Game Mode Ultra · AMD FreeSync Premium Pro · VRR",
      hdr:     "Dolby Vision IQ · HDR10+ Adaptive · IMAX Enhanced · Filmmaker Mode",
      dimming: "Mini-LED PRO Local Dimming · Up to 2,000 nits · Pantone Validated",
      os:      "VIDAA U9 · Hands-Free Voice · Wi-Fi 5 · 4× Full HDMI 2.1",
      audio:   "2.1.2ch · 70 W · Dolby Atmos · WiSA SoundSend",
    },
  },
  {
    id: "h-uled-u7q",
    brand: "hisense", categoryId: "uled",
    name: "U7Q Mini-LED",
    tag: '50"–100" · Mini-LED QLED Premium 2025',
    specs: {
      sizes:   '50" · 55" · 65" · 75" · 85" · 100"',
      panel:   "Mini-LED · QLED (Quantum Dot)",
      hz:      "144 Hz Game Mode PRO · AMD FreeSync Premium · VRR · Alexa Built-in",
      hdr:     "Dolby Vision IQ · HDR10+ Adaptive · Filmmaker Mode",
      dimming: "Mini-LED Local Dimming · Up to 1,000 nits",
      os:      "VIDAA U8.5 · Hands-Free Voice · Alexa Built-in · Infinity Vision",
      audio:   "2.1ch · Built-in Subwoofer · Dolby Atmos · WiSA SoundSend",
    },
  },
  {
    id: "h-uled-u6q-pro",
    brand: "hisense", categoryId: "uled",
    name: "U6Q PRO Mini-LED",
    tag: '55" · 65" · Mini-LED QLED Mid 2025',
    specs: {
      sizes:   '55" · 65"',
      panel:   "Mini-LED · QLED (Quantum Dot)",
      hz:      "Game Mode Plus · 120 Hz High Refresh Rate",
      hdr:     "Total HDR Solution · HDR Upscaler · Filmmaker Mode",
      dimming: "Mini-LED Local Dimming · Up to 800 nits · Pure Metal Stand",
      os:      "VIDAA U8.5 · Hands-Free Voice · Wi-Fi 5",
      audio:   "2.1ch · Built-in Subwoofer · Dolby Atmos · DTS Virtual:X",
    },
  },

  // ── ULED TV — Competitors (unchanged) ────────────────────────────────────────
  { id: "s-qn90f-85",   brand: "samsung", categoryId: "uled", name: "Neo QLED QN90F",     tag: '85" Neo QLED — 2025',              specs: { sizes: '55", 65", 75", 85", 98"',      panel: "Neo QLED (Mini-LED Quantum Dot)",            hz: "144 Hz (VRR, ALLM)",                   hdr: "HDR10+ Adaptive",                         dimming: "Quantum Matrix Technology Pro",       os: "Tizen 9.0", audio: "4.2.2ch OTS+ · 60 W"              } },
  { id: "s-s95f-65",    brand: "samsung", categoryId: "uled", name: "OLED S95F",           tag: '65" QD-OLED — 2025',               specs: { sizes: '55", 65", 77"',               panel: "QD-OLED (Self-Emissive)",                    hz: "144 Hz (VRR, ALLM, G-Sync Ultimate)",  hdr: "HDR10+ Adaptive · Dolby Vision",          dimming: "Self-Emissive — Pixel-Level",         os: "Tizen 9.0", audio: "4.2.2ch OTS Pro · 60 W"           } },
  { id: "s-qn85f-75",   brand: "samsung", categoryId: "uled", name: "Neo QLED QN85F",     tag: '75" Neo QLED — 2025',              specs: { sizes: '55", 65", 75", 85"',          panel: "Neo QLED (Mini-LED Quantum Dot)",            hz: "144 Hz (VRR, ALLM)",                   hdr: "HDR10+ Adaptive",                         dimming: "Quantum Matrix Technology",           os: "Tizen 9.0", audio: "2.2.2ch OTS · 40 W"               } },
  { id: "lg-g5-77",     brand: "lg",      categoryId: "uled", name: "OLED G5",             tag: '77" OLED evo Gallery — 2025',      specs: { sizes: '55", 65", 77", 83", 97"',     panel: "OLED evo Gallery (MLA+ Panel)",              hz: "165 Hz (VRR, ALLM, G-Sync Compatible)", hdr: "Dolby Vision IQ · HDR10+ · HLG",         dimming: "Self-Emissive — Pixel-Level",         os: "webOS 25", audio: "5.1.2ch · 60 W · Dolby Atmos"         } },
  { id: "lg-c5-65",     brand: "lg",      categoryId: "uled", name: "OLED C5",             tag: '65" OLED evo — 2025',              specs: { sizes: '42", 48", 55", 65", 77", 83"', panel: "OLED evo (MLA Panel)",                      hz: "144 Hz (VRR, ALLM, G-Sync Compatible)", hdr: "Dolby Vision IQ · HDR10+ · HLG",         dimming: "Self-Emissive — Pixel-Level",         os: "webOS 25", audio: "5.1.2ch · 60 W · Dolby Atmos"         } },
  { id: "lg-qned91-86", brand: "lg",      categoryId: "uled", name: "QNED91",              tag: '86" QNED Mini-LED — 2025',         specs: { sizes: '75", 86"',                    panel: "QNED Mini-LED (Quantum Dot NanoCell)",        hz: "120 Hz (VRR, ALLM)",                   hdr: "Dolby Vision IQ · HDR10+ · HLG",         dimming: "Mini-LED Local Dimming Pro",          os: "webOS 25", audio: "2.2ch · 40 W · Dolby Atmos"           } },
  { id: "sony-b9-85",   brand: "sony",    categoryId: "uled", name: "BRAVIA 9 (XR90)",    tag: '85" Mini-LED — 2025',              specs: { sizes: '65", 75", 85"',               panel: "Mini-LED XR (Cognitive XR Processor)",        hz: "120 Hz (VRR, ALLM)",                   hdr: "Dolby Vision · HDR10+ · HLG",            dimming: "XR Backlight Master Drive",           os: "Google TV", audio: "5.1.2ch · 85 W · Dolby Atmos"         } },
  { id: "sony-b8-65",   brand: "sony",    categoryId: "uled", name: "BRAVIA 8 II (XR80)", tag: '65" OLED — 2025',                  specs: { sizes: '55", 65", 77"',               panel: "OLED XR (Cognitive XR Processor)",            hz: "120 Hz (VRR, ALLM)",                   hdr: "Dolby Vision · HDR10+ · HLG",            dimming: "Self-Emissive — Pixel-Level",         os: "Google TV", audio: "3.2ch · 60 W · Dolby Atmos"           } },
  { id: "sony-b7-75",   brand: "sony",    categoryId: "uled", name: "BRAVIA 7 (XR70)",    tag: '75" Mini-LED — 2025',              specs: { sizes: '55", 65", 75", 85"',          panel: "Mini-LED XR (Cognitive XR Processor)",        hz: "120 Hz (VRR, ALLM)",                   hdr: "Dolby Vision · HDR10+ · HLG",            dimming: "XR Backlight Master Drive",           os: "Google TV", audio: "2.1ch · 50 W · Dolby Atmos"           } },
  { id: "tcl-qm891g",   brand: "tcl",     categoryId: "uled", name: "QM891G",              tag: '85" QD-Mini LED — 2025',           specs: { sizes: '65", 75", 85", 98"',          panel: "QD-Mini LED (AiPQ Engine Pro)",               hz: "144 Hz (VRR, ALLM, G-Sync Compatible)", hdr: "Dolby Vision IQ · HDR10+ Adaptive",       dimming: "Multi-Zone Mini-LED Dimming",         os: "Google TV", audio: "2.1ch · 60 W · Dolby Atmos"           } },
  { id: "tcl-c855pro",  brand: "tcl",     categoryId: "uled", name: "C855 Pro",            tag: '75" QD-Mini LED — 2025',           specs: { sizes: '65", 75", 85"',               panel: "QD-Mini LED (AiPQ Engine)",                   hz: "144 Hz (VRR, ALLM)",                   hdr: "Dolby Vision IQ · HDR10+",               dimming: "Local Dimming — Full Array",          os: "Google TV", audio: "2.1ch · 40 W · Dolby Atmos"           } },
  { id: "tcl-c755-65",  brand: "tcl",     categoryId: "uled", name: "C755",                tag: '65" QLED — 2025',                  specs: { sizes: '55", 65", 75", 85"',          panel: "QLED (Quantum Dot)",                          hz: "60 Hz",                                hdr: "Dolby Vision · HDR10+",                  dimming: "Direct Full-Array Dimming",          os: "Google TV", audio: "2.0ch · 24 W · Dolby Digital"          } },

  // ── Laser TV ─────────────────────────────────────────────────────────────────
  { id: "h-l9q",        brand: "hisense", categoryId: "laser", name: "Laser TV L9Q",        tag: '100"–130" Triple-Laser UST',    specs: { sizes: '100" – 130" (adj. from 1.5 m)', type: "Triple-Laser Ultra-Short Throw", bright: "3,000 ANSI Lumens", color: "107% BT.2020",  res: "Native 4K UHD", lifespan: "25,000 hours", hdr: "Dolby Vision · HDR10",         os: "VIDAA Smart OS" } },
  { id: "h-px3-pro",    brand: "hisense", categoryId: "laser", name: "TriChroma PX3-Pro",   tag: '100" Triple-Laser UST — 2025', specs: { sizes: '100" (adj. from 1.0 m)',         type: "TriChroma Triple-Laser UST",     bright: "3,200 ANSI Lumens", color: "110% BT.2020",  res: "Native 4K UHD", lifespan: "25,000 hours", hdr: "Dolby Vision · HDR10+ · HLG", os: "VIDAA Smart OS" } },
  { id: "h-l5g",        brand: "hisense", categoryId: "laser", name: "Laser TV L5G",        tag: '80"–120" Single-Laser UST',    specs: { sizes: '80" – 120" (adj. from 1.5 m)', type: "Single-Laser Ultra-Short Throw", bright: "2,200 ANSI Lumens", color: "98% DCI-P3",    res: "Native 4K UHD", lifespan: "25,000 hours", hdr: "HDR10 · HLG",                 os: "VIDAA Smart OS" } },
  { id: "s-lsp9tg",     brand: "samsung", categoryId: "laser", name: "The Premiere LSP9TG", tag: '100"–130" Triple-Laser UST',   specs: { sizes: '100" – 130" (adj. from 1.5 m)', type: "Triple-Laser Ultra-Short Throw", bright: "2,800 ANSI Lumens", color: "100% DCI-P3",   res: "Native 4K UHD", lifespan: "20,000 hours", hdr: "HDR10+",                      os: "Tizen (Smart TV UI)" } },
  { id: "lg-hu915qe",   brand: "lg",      categoryId: "laser", name: "CineBeam HU915QE",    tag: '90"–120" Triple-Laser UST',    specs: { sizes: '90" – 120" (adj. from 1.0 m)', type: "Triple-Laser Ultra-Short Throw", bright: "3,700 ANSI Lumens", color: "100% DCI-P3",   res: "Native 4K UHD", lifespan: "20,000 hours", hdr: "Dolby Vision · HDR10 · HLG", os: "webOS (Smart TV UI)" } },

  // ── Soundbar ─────────────────────────────────────────────────────────────────
  { id: "h-ax5100g",    brand: "hisense", categoryId: "soundbar", name: "AX5100G",    tag: "7.1.4ch 510W — Dolby Atmos",        specs: { config: "7.1.4ch (bar + sub + wireless rears)",  power: "510 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X (Object-Based)",             rears: "Included Wireless Rear Speakers",      earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.0" } },
  { id: "h-ax3120g",    brand: "hisense", categoryId: "soundbar", name: "AX3120G",    tag: "3.1.2ch 320W — Dolby Atmos",        specs: { config: "3.1.2ch (bar + wireless sub)",          power: "320 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X (Object-Based)",             rears: "Not Included",                        earc: "HDMI 2.0 eARC", bt: "Bluetooth 5.0" } },
  { id: "s-hwq990f",    brand: "samsung", categoryId: "soundbar", name: "HW-Q990F",   tag: "11.1.4ch 656W — 2025 Flagship",     specs: { config: "11.1.4ch (bar + sub + wireless rears)", power: "656 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X (Object-Based)",             rears: "Included Wireless Rear Speakers",      earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.3" } },
  { id: "s-hwq800f",    brand: "samsung", categoryId: "soundbar", name: "HW-Q800F",   tag: "5.1.2ch 360W — 2025",               specs: { config: "5.1.2ch (bar + sub + wireless rears)", power: "360 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X (Object-Based)",             rears: "Included Wireless Rear Speakers",      earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.3" } },
  { id: "lg-sc9s",      brand: "lg",      categoryId: "soundbar", name: "SC9S",        tag: "3.1.3ch 400W — 2025",               specs: { config: "3.1.3ch (bar + wireless subwoofer)",   power: "400 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS Virtual:X (not native DTS:X)", rears: "Not Included",                        earc: "HDMI 2.0 eARC", bt: "Bluetooth 5.0" } },
  { id: "lg-s95qr",     brand: "lg",      categoryId: "soundbar", name: "S95QR",       tag: "9.1.5ch 810W — Meridian Audio",     specs: { config: "9.1.5ch (bar + sub + wireless rears)", power: "810 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X Pro (Object-Based)",         rears: "Included Wireless Rear Speakers",      earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.0" } },
  { id: "sony-hta9m2",  brand: "sony",    categoryId: "soundbar", name: "HT-A9M2",    tag: "7.1.4ch 504W — 360 Spatial Sound",  specs: { config: "7.1.4ch (4 wireless omni spkrs + sub)", power: "504 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X (Object-Based)",            rears: "4 Wireless Omni Speakers Included",   earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.0" } },
  { id: "sony-hta5000", brand: "sony",    categoryId: "soundbar", name: "HT-A5000",   tag: "5.1.2ch 450W — Dolby Atmos",        specs: { config: "5.1.2ch (bar + wireless subwoofer)",   power: "450 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "DTS:X (Object-Based)",             rears: "Optional (RS5 add-on)",               earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.0" } },
  { id: "tcl-ts9030",   brand: "tcl",     categoryId: "soundbar", name: "TS9030",      tag: "3.1.2ch 400W — Ray·Danz",           specs: { config: "3.1.2ch (Ray·Danz bar + wireless sub)", power: "400 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "No DTS:X",                         rears: "Not Included",                        earc: "HDMI 2.0 eARC", bt: "Bluetooth 5.0" } },
  { id: "tcl-ts9132",   brand: "tcl",     categoryId: "soundbar", name: "TS9132",      tag: "5.1.2ch 420W — Dolby Atmos",        specs: { config: "5.1.2ch (bar + sub + wireless rears)", power: "420 W Total", dolby: "Dolby Atmos (Object-Based)", dtsx: "No DTS:X",                         rears: "Included Wireless Rear Speakers",      earc: "HDMI 2.1 eARC", bt: "Bluetooth 5.0" } },

  // ── Refrigerator — Hisense (real GCC 2026 specs from coolingSpecData.ts) ─────
  {
    id: "h-fridge-615-multidoor",
    brand: "hisense", categoryId: "fridge", price: "AED 3,499",
    name: "4-Door French Door 615L",
    tag: "RQ9P780TTB1 · Black / Inox",
    specs: {
      capacity: "615 L net (780 L gross) · 365 L fridge + 129 L flex",
      type:     "4-Door French (Multi-Door)",
      inverter: "Yes — Inverter Compressor · Frost Free",
      cooling:  "Multi Airflow + Metal Cooling + Super Cooling",
      energy:   "UAE 1 Star · 400 kWh/year",
      water:    "Yes — Built-in Water & Ice Dispenser",
      wifi:     "6.86\" TFT Smart Touchscreen",
      price:    "AED 3,499",
    },
  },
  {
    id: "h-fridge-583-multidoor",
    brand: "hisense", categoryId: "fridge", price: "AED 2,999",
    name: "4-Door French Door 583L",
    tag: "RQ5G728NAB · Black Glass",
    specs: {
      capacity: "583 L net (728 L gross) · 392 L fridge + 95 L flex",
      type:     "4-Door French (Multi-Door)",
      inverter: "Yes — Inverter Compressor · Frost Free",
      cooling:  "Multi Airflow + Metal Cooling + Super Cooling",
      energy:   "UAE 1 Star · 399 kWh/year",
      water:    "No",
      wifi:     "Inside Top Control Panel",
      price:    "AED 2,999",
    },
  },
  {
    id: "h-fridge-614-sbs",
    brand: "hisense", categoryId: "fridge", price: "AED 2,899",
    name: "Side-by-Side 614L",
    tag: "RS9P819GTB · Black · Water & Ice",
    specs: {
      capacity: "614 L net (819 L gross) · 399 L fridge + 215 L freezer",
      type:     "Side-by-Side",
      inverter: "Yes — Inverter Compressor · Frost Free",
      cooling:  "Multi Airflow + Metal Cooling + Super Cooling",
      energy:   "UAE 1 Star · 428 kWh/year",
      water:    "Yes — Built-in Water & Ice Dispenser",
      wifi:     "Smart Screen Control",
      price:    "AED 2,899",
    },
  },
  {
    id: "h-fridge-637-sbs",
    brand: "hisense", categoryId: "fridge", price: "AED 2,699",
    name: "Side-by-Side 637L",
    tag: "RS3N668SMI3 · Inox · Water Dispenser",
    specs: {
      capacity: "637 L net (869 L gross) · 416 L fridge + 221 L freezer",
      type:     "Side-by-Side",
      inverter: "Yes — Inverter Compressor · Frost Free",
      cooling:  "Multi Airflow + Metal Cooling + Super Cooling",
      energy:   "UAE 1 Star · 443 kWh/year",
      water:    "Yes — Built-in Water Dispenser",
      wifi:     "Door Display Panel",
      price:    "AED 2,699",
    },
  },

  // ── Refrigerator — Competitors (unchanged) ────────────────────────────────────
  { id: "s-rf65a",  brand: "samsung", categoryId: "fridge", price: "AED 5,999", name: "RF65A977FSR",  tag: "647L French Door",    specs: { capacity: "647 L", type: "4-Door French",  inverter: "Digital Inverter",  cooling: "Twin Cooling Plus",  energy: "A+",  water: "Yes — Internal", wifi: "Yes — SmartThings", price: "AED 5,999" } },
  { id: "s-rs68a",  brand: "samsung", categoryId: "fridge", price: "AED 4,499", name: "RS68A8530S9",  tag: "634L Side-by-Side",   specs: { capacity: "634 L", type: "Side-by-Side",   inverter: "Digital Inverter",  cooling: "Twin Cooling",       energy: "A",   water: "Yes — External", wifi: "Yes — SmartThings", price: "AED 4,499" } },
  { id: "lg-gbp62", brand: "lg",      categoryId: "fridge", price: "AED 2,299", name: "GBP62PZNB",   tag: "509L Bottom Freezer", specs: { capacity: "509 L", type: "Bottom Freezer", inverter: "Linear Inverter",   cooling: "Smart Diagnosis",    energy: "A++", water: "No",             wifi: "No",                price: "AED 2,299" } },
  { id: "lg-gsjv91",brand: "lg",      categoryId: "fridge", price: "AED 4,999", name: "GSJV91BSAE",  tag: "635L Side-by-Side",   specs: { capacity: "635 L", type: "Side-by-Side",   inverter: "Linear Inverter",   cooling: "Door Cooling+",      energy: "A+",  water: "Yes — External", wifi: "Yes — ThinQ",       price: "AED 4,999" } },

  // ── Washing Machine — Hisense (real GCC 2024 specs from wmSpecData.ts) ────────
  {
    id: "h-washer-12s5",
    brand: "hisense", categoryId: "washer", price: "AED 2,199",
    name: "Front Load 12kg Series 5",
    tag: "WF5S1245BB · Premium Black",
    specs: {
      load:  "12 kg",
      rpm:   "1,400 RPM",
      motor: "BLDC Inverter — quieter & longer-lasting",
      steam: "Yes — Allergy Care + Baby Steam + Refresh",
      wifi:  "Yes — ConnectLife App Control",
      jet:   "Yes — Jet Wash technology",
      price: "AED 2,199",
    },
  },
  {
    id: "h-washer-105s5",
    brand: "hisense", categoryId: "washer", price: "AED 1,799",
    name: "Front Load 10.5kg Series 5",
    tag: "WF5S1045BW / WF5S1045BB",
    specs: {
      load:  "10.5 kg",
      rpm:   "1,400 RPM",
      motor: "BLDC Inverter — quieter & longer-lasting",
      steam: "Yes — Allergy Care + Baby Steam",
      wifi:  "Yes — ConnectLife App Control",
      jet:   "Yes — Jet Wash technology",
      price: "AED 1,799",
    },
  },
  {
    id: "h-washer-9s3",
    brand: "hisense", categoryId: "washer", price: "AED 1,399",
    name: "Front Load 9kg Series 3",
    tag: "WF3S9043BW · White",
    specs: {
      load:  "9 kg",
      rpm:   "1,400 RPM",
      motor: "BLDC Inverter — quieter & longer-lasting",
      steam: "Yes — Allergy Care Steam",
      wifi:  "Yes — ConnectLife App Control",
      jet:   "Yes — Jet Wash technology",
      price: "AED 1,399",
    },
  },
  {
    id: "h-washer-9basic",
    brand: "hisense", categoryId: "washer", price: "AED 1,099",
    name: "Front Load 9kg",
    tag: "WFQP9014T · Titanium Gray",
    specs: {
      load:  "9 kg",
      rpm:   "1,400 RPM",
      motor: "BLDC Inverter — quieter & longer-lasting",
      steam: "Yes — Allergy Care Steam",
      wifi:  "No",
      jet:   "Yes — Jet Wash technology",
      price: "AED 1,099",
    },
  },

  // ── Washing Machine — Competitors (unchanged) ─────────────────────────────────
  { id: "s-wd10t654",  brand: "samsung", categoryId: "washer", price: "AED 2,899", name: "WD10T654DBX",  tag: "10kg A+++ Digital",  specs: { load: "10 kg", rpm: "1,400 RPM", motor: "Digital Inverter",  steam: "Yes", wifi: "Yes — SmartThings App",   jet: "No", price: "AED 2,899" } },
  { id: "s-ww11bb744", brand: "samsung", categoryId: "washer", price: "AED 2,499", name: "WW11BB744DGB", tag: "11kg Ecobubble",      specs: { load: "11 kg", rpm: "1,400 RPM", motor: "Digital Inverter",  steam: "Yes", wifi: "Yes — SmartThings App",   jet: "No", price: "AED 2,499" } },
  { id: "lg-f4v510",   brand: "lg",      categoryId: "washer", price: "AED 2,199", name: "F4V510SSE",    tag: "10kg A+++ AI DD™",   specs: { load: "10 kg", rpm: "1,400 RPM", motor: "AI Direct Drive™",  steam: "Yes", wifi: "Yes — ThinQ App",        jet: "No", price: "AED 2,199" } },
  { id: "lg-f6v1010",  brand: "lg",      categoryId: "washer", price: "AED 1,999", name: "F6V1010BTSE",  tag: "10kg A+++ Steam",    specs: { load: "10 kg", rpm: "1,000 RPM", motor: "Direct Drive™",    steam: "Yes", wifi: "Yes — ThinQ App",        jet: "No", price: "AED 1,999" } },

  // ── Air Conditioner ───────────────────────────────────────────────────────────
  { id: "h-as-24cw4rxs", brand: "hisense", categoryId: "ac", price: "AED 1,799", name: "Hi-Nano 24000 BTU", tag: "24K BTU SEER 17", specs: { btu: "24,000 BTU", seer: "SEER 17", noise: "24 dB (Ultra Quiet)", filter: "Hi-Nano Ion Filter", wifi: "Yes — VIDAA Connect", price: "AED 1,799" } },
  { id: "h-as-18cw4rxs", brand: "hisense", categoryId: "ac", price: "AED 1,299", name: "Hi-Nano 18000 BTU", tag: "18K BTU SEER 16", specs: { btu: "18,000 BTU", seer: "SEER 16", noise: "25 dB",              filter: "Hi-Nano Ion Filter", wifi: "Yes — VIDAA Connect", price: "AED 1,299" } },
  { id: "s-ar24txhqb",   brand: "samsung", categoryId: "ac", price: "AED 2,299", name: "WindFree 24000 BTU", tag: "24K BTU SEER 15", specs: { btu: "24,000 BTU", seer: "SEER 15", noise: "28 dB",              filter: "Tri-Care Filter",    wifi: "Yes — SmartThings",   price: "AED 2,299" } },
  { id: "lg-s4nw24k",    brand: "lg",      categoryId: "ac", price: "AED 1,999", name: "DualCool 24000 BTU", tag: "24K BTU SEER 15", specs: { btu: "24,000 BTU", seer: "SEER 15", noise: "26 dB",              filter: "PM 1.0 Filter",      wifi: "Yes — ThinQ",         price: "AED 1,999" } },
];
