import { useState } from "react";
import { BarChart2, ArrowLeft, Check, Minus } from "lucide-react";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";

interface CompareToolPageProps {
  onBack: () => void;
  onAdmin: () => void;
}

const ACCENT = "#00D4B8";

// ─── Comparison Data ─────────────────────────────────────────────────────────

interface SpecRow {
  key: string;
  label: string;
  winner?: "hisense" | "c1" | "c2" | "tie";
}

interface CompProduct { name: string; brand: string; tag: string; img: string; price: string; specs: Record<string, string>; }

interface Category {
  id: string;
  icon: string;
  label: string;
  division: "AV" | "HA";
  specRows: SpecRow[];
  hisense: CompProduct;
  c1: CompProduct;
  c2: CompProduct;
}

const CATEGORIES: Category[] = [
  {
    id: "uled",
    icon: "📺",
    label: "ULED TV",
    division: "AV",
    specRows: [
      { key: "size",      label: "Screen Size",      winner: "hisense" },
      { key: "panel",     label: "Panel Technology",  winner: "hisense" },
      { key: "hz",        label: "Refresh Rate",      winner: "hisense" },
      { key: "hdr",       label: "HDR Support",       winner: "tie"     },
      { key: "dimming",   label: "Local Dimming",     winner: "hisense" },
      { key: "os",        label: "Smart OS",          winner: "tie"     },
      { key: "audio",     label: "Audio System",      winner: "c1"      },
      { key: "price",     label: "Price (AED)",        winner: "hisense" },
    ],
    hisense: {
      name: "ULED TV UR9",
      brand: "Hisense",
      tag: "100-inch MiniLED",
      img: "/ur9-tv.jpg",
      price: "AED 8,999",
      specs: {
        size:    '100"',
        panel:   "MiniLED ULED",
        hz:      "144 Hz",
        hdr:     "Dolby Vision IQ / HDR10+",
        dimming: "1,000+ zones",
        os:      "VIDAA U7",
        audio:   "2.1.2 Dolby Atmos",
        price:   "AED 8,999",
      },
    },
    c1: {
      name: "Neo QLED QN90D",
      brand: "Samsung",
      tag: "98-inch Neo QLED",
      img: "",
      price: "AED 11,999",
      specs: {
        size:    '98"',
        panel:   "Neo QLED",
        hz:      "144 Hz",
        hdr:     "HDR10+ Adaptive",
        dimming: "Quantum Matrix",
        os:      "Tizen",
        audio:   "4.2.2 OTS+",
        price:   "AED 11,999",
      },
    },
    c2: {
      name: "QNED90",
      brand: "LG",
      tag: "86-inch QNED",
      img: "",
      price: "AED 7,499",
      specs: {
        size:    '86"',
        panel:   "QNED (NanoCell + MiniLED)",
        hz:      "120 Hz",
        hdr:     "Dolby Vision IQ",
        dimming: "Local Dimming Pro",
        os:      "webOS 24",
        audio:   "2.2.2 AI Sound",
        price:   "AED 7,499",
      },
    },
  },
  {
    id: "laser",
    icon: "🔦",
    label: "Laser TV",
    division: "AV",
    specRows: [
      { key: "size",      label: "Screen Size",        winner: "hisense" },
      { key: "type",      label: "Display Type",       winner: "hisense" },
      { key: "bright",    label: "Brightness",         winner: "hisense" },
      { key: "color",     label: "Colour Gamut",       winner: "hisense" },
      { key: "lifespan",  label: "Lamp Lifespan",      winner: "hisense" },
      { key: "os",        label: "Smart OS",           winner: "tie"     },
      { key: "price",     label: "Price (AED)",         winner: "hisense" },
    ],
    hisense: {
      name: "Laser TV L9Q",
      brand: "Hisense",
      tag: '100" Triple-Laser UST',
      img: "/l9q-laser.jpg",
      price: "AED 14,999",
      specs: {
        size:     '100"–130" (flexible)',
        type:     "Triple-Laser UST Projector",
        bright:   "3,000 ANSI Lumens",
        color:    "107% BT.2020",
        lifespan: "25,000 hours",
        os:       "VIDAA Smart OS",
        price:    "AED 14,999",
      },
    },
    c1: {
      name: "The Frame 85\"",
      brand: "Samsung",
      tag: "85-inch QLED LCD",
      img: "",
      price: "AED 12,999",
      specs: {
        size:     'Fixed 85"',
        type:     "QLED LCD TV",
        bright:   "700 nits peak",
        color:    "100% DCI-P3",
        lifespan: "LCD panel lifetime",
        os:       "Tizen",
        price:    "AED 12,999",
      },
    },
    c2: {
      name: "HU810P 4K",
      brand: "LG",
      tag: "4K DLP Laser Projector",
      img: "",
      price: "AED 16,999",
      specs: {
        size:     '100"–300" (flexible)',
        type:     "DLP Laser Projector",
        bright:   "2,700 ANSI Lumens",
        color:    "97% DCI-P3",
        lifespan: "20,000 hours",
        os:       "webOS",
        price:    "AED 16,999",
      },
    },
  },
  {
    id: "fridge",
    icon: "❄️",
    label: "Refrigerator",
    division: "HA",
    specRows: [
      { key: "capacity",  label: "Gross Capacity",     winner: "c1"      },
      { key: "type",      label: "Door Type",          winner: "tie"     },
      { key: "inverter",  label: "Inverter Motor",     winner: "hisense" },
      { key: "cooling",   label: "Cooling System",     winner: "hisense" },
      { key: "energy",    label: "Energy Rating",      winner: "hisense" },
      { key: "water",     label: "Water Dispenser",    winner: "hisense" },
      { key: "wifi",      label: "Smart WiFi",         winner: "hisense" },
      { key: "price",     label: "Price (AED)",         winner: "hisense" },
    ],
    hisense: {
      name: "PureView PX3-Pro",
      brand: "Hisense",
      tag: "601L French Door",
      img: "/pureview-door.jpg",
      price: "AED 3,499",
      specs: {
        capacity: "601 Litres",
        type:     "4-Door French",
        inverter: "Premium Inverter",
        cooling:  "Multi Air Flow 360°",
        energy:   "A++ (2024 Rating)",
        water:    "Yes — External",
        wifi:     "Yes — VIDAA Connect",
        price:    "AED 3,499",
      },
    },
    c1: {
      name: "RF65A977FSR",
      brand: "Samsung",
      tag: "647L French Door",
      img: "",
      price: "AED 5,999",
      specs: {
        capacity: "647 Litres",
        type:     "4-Door French",
        inverter: "Digital Inverter",
        cooling:  "Twin Cooling Plus",
        energy:   "A+",
        water:    "Yes — Internal",
        wifi:     "Yes — SmartThings",
        price:    "AED 5,999",
      },
    },
    c2: {
      name: "GBP62PZNB",
      brand: "LG",
      tag: "509L Bottom Freezer",
      img: "",
      price: "AED 2,299",
      specs: {
        capacity: "509 Litres",
        type:     "Bottom Freezer",
        inverter: "Linear Inverter",
        cooling:  "Smart Diagnosis",
        energy:   "A++",
        water:    "No",
        wifi:     "No",
        price:    "AED 2,299",
      },
    },
  },
  {
    id: "washer",
    icon: "🫧",
    label: "Washing Machine",
    division: "HA",
    specRows: [
      { key: "load",    label: "Capacity",          winner: "tie"     },
      { key: "rpm",     label: "Spin Speed",        winner: "tie"     },
      { key: "energy",  label: "Energy Rating",     winner: "hisense" },
      { key: "steam",   label: "Steam Wash",        winner: "tie"     },
      { key: "ai",      label: "AI Smart Control",  winner: "hisense" },
      { key: "noise",   label: "Noise Level",       winner: "c1"      },
      { key: "price",   label: "Price (AED)",        winner: "hisense" },
    ],
    hisense: {
      name: "WF5S1045BT",
      brand: "Hisense",
      tag: "10 kg — A+++ Inverter",
      img: "",
      price: "AED 1,899",
      specs: {
        load:   "10 kg",
        rpm:    "1,400 RPM",
        energy: "A+++ (Highest Rating)",
        steam:  "Yes",
        ai:     "AI Wash — Sensor Load",
        noise:  "48 dB Wash / 74 dB Spin",
        price:  "AED 1,899",
      },
    },
    c1: {
      name: "WD10T654DBX",
      brand: "Samsung",
      tag: "10 kg — A+++ Digital",
      img: "",
      price: "AED 2,899",
      specs: {
        load:   "10 kg",
        rpm:    "1,400 RPM",
        energy: "A+++ (Highest Rating)",
        steam:  "Yes",
        ai:     "AI Control via App",
        noise:  "44 dB Wash / 72 dB Spin",
        price:  "AED 2,899",
      },
    },
    c2: {
      name: "F4V510SSE",
      brand: "LG",
      tag: "10 kg — A+++ AI DD™",
      img: "",
      price: "AED 2,199",
      specs: {
        load:   "10 kg",
        rpm:    "1,400 RPM",
        energy: "A+++ (Highest Rating)",
        steam:  "Yes",
        ai:     "AI Direct Drive™",
        noise:  "47 dB Wash / 74 dB Spin",
        price:  "AED 2,199",
      },
    },
  },
];

// ─── Components ──────────────────────────────────────────────────────────────

function CategoryCard({ cat, onClick }: { cat: Category; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col gap-3 p-5 rounded-2xl border text-left transition-all w-full group"
      style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = ACCENT;
        (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(0,212,184,0.05)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
        (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.04)";
      }}
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">{cat.icon}</span>
        <div>
          <p className="font-black text-sm text-white">{cat.label}</p>
          <p className="text-xs font-bold mt-0.5"
            style={{ color: cat.division === "AV" ? "#8B5CF6" : "#0077B6" }}>
            {cat.division === "AV" ? "Audio & Visual" : "Home Appliances"}
          </p>
        </div>
      </div>
      <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
        Hisense {cat.hisense.name} vs {cat.c1.brand} & {cat.c2.brand}
      </p>
      <span className="text-xs font-bold" style={{ color: ACCENT }}>Compare now →</span>
    </button>
  );
}

function CompareView({ cat, onBack }: { cat: Category; onBack: () => void }) {
  const COLS = [
    { key: "hisense", product: cat.hisense, isHisense: true  },
    { key: "c1",      product: cat.c1,      isHisense: false },
    { key: "c2",      product: cat.c2,      isHisense: false },
  ] as const;

  return (
    <div className="space-y-5">
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-bold transition-opacity hover:opacity-70"
        style={{ color: "rgba(255,255,255,0.55)" }}
      >
        <ArrowLeft className="w-4 h-4" /> All Categories
      </button>

      {/* Category label */}
      <div className="flex items-center gap-2">
        <span className="text-xl">{cat.icon}</span>
        <div>
          <h2 className="font-black text-lg text-white">{cat.label} Comparison</h2>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
            Hisense vs {cat.c1.brand} vs {cat.c2.brand}
          </p>
        </div>
      </div>

      {/* Product headers — 3 column grid */}
      <div className="grid grid-cols-3 gap-3">
        {COLS.map(({ key, product, isHisense }) => (
          <div
            key={key}
            className="rounded-2xl p-3 sm:p-4 flex flex-col items-center text-center border"
            style={{
              backgroundColor: isHisense ? "rgba(0,212,184,0.07)" : "rgba(255,255,255,0.03)",
              borderColor: isHisense ? "rgba(0,212,184,0.35)" : "rgba(255,255,255,0.07)",
              boxShadow: isHisense ? "0 0 0 1px rgba(0,212,184,0.15)" : "none",
            }}
          >
            {isHisense && (
              <span className="text-xs font-black px-2 py-0.5 rounded-full mb-2"
                style={{ backgroundColor: "rgba(0,212,184,0.2)", color: ACCENT }}>
                ★ Hisense
              </span>
            )}
            {/* Image / Brand logo */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl mb-2 flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: "#0C1015" }}>
              {product.img
                ? <img src={product.img} alt={product.name} className="w-full h-full object-contain p-1" />
                : <span className="text-xl font-black" style={{ color: isHisense ? ACCENT : "rgba(255,255,255,0.3)" }}>
                    {product.brand[0]}
                  </span>
              }
            </div>
            <p className="font-black text-xs sm:text-sm text-white leading-tight">{product.name}</p>
            <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{product.tag}</p>
            <p className="text-xs font-black mt-1.5" style={{ color: isHisense ? ACCENT : "rgba(255,255,255,0.6)" }}>
              {product.price}
            </p>
          </div>
        ))}
      </div>

      {/* Spec table */}
      <div className="rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        {cat.specRows.map((row, i) => (
          <div
            key={row.key}
            className="grid grid-cols-4 items-start"
            style={{
              borderBottom: i < cat.specRows.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
              backgroundColor: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
            }}
          >
            {/* Spec label */}
            <div className="px-3 py-3 sm:px-4">
              <p className="text-xs font-bold" style={{ color: "rgba(255,255,255,0.55)" }}>{row.label}</p>
            </div>

            {/* Values for each product */}
            {COLS.map(({ key, product, isHisense }) => {
              const val = product.specs[row.key] ?? "—";
              const isWinner = row.winner === key || (row.winner === "tie");
              const hisenseWins = row.winner === "hisense" && isHisense;
              return (
                <div
                  key={key}
                  className="px-2 py-3 sm:px-3 flex items-start gap-1"
                  style={{
                    backgroundColor: hisenseWins
                      ? "rgba(0,212,184,0.06)"
                      : isHisense
                        ? "rgba(0,212,184,0.02)"
                        : "transparent",
                  }}
                >
                  {hisenseWins ? (
                    <Check className="w-3 h-3 mt-0.5 shrink-0" style={{ color: ACCENT }} />
                  ) : (row.winner === "tie" && isHisense) ? (
                    <Minus className="w-3 h-3 mt-0.5 shrink-0" style={{ color: "rgba(255,255,255,0.3)" }} />
                  ) : null}
                  <p className="text-xs leading-snug"
                    style={{
                      color: hisenseWins
                        ? ACCENT
                        : isHisense
                          ? "rgba(255,255,255,0.85)"
                          : "rgba(255,255,255,0.5)",
                      fontWeight: hisenseWins ? 700 : isHisense ? 600 : 400,
                    }}>
                    {val}
                  </p>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Promoter tip */}
      <div className="rounded-2xl p-4 border" style={{ backgroundColor: "rgba(0,212,184,0.05)", borderColor: "rgba(0,212,184,0.15)" }}>
        <p className="text-xs font-black mb-1" style={{ color: ACCENT }}>💡 Promoter Selling Point</p>
        <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
          {cat.id === "uled" && "Hisense ULED UR9 offers the largest 100\" screen with 144Hz and 1,000+ dimming zones at nearly 25% less than Samsung's comparable model."}
          {cat.id === "laser" && "Hisense Laser TV L9Q gives a cinema-sized screen (100\"–130\") using laser light — no bulb to replace, 25,000-hour lifespan, and brighter than the LG projector at a lower price."}
          {cat.id === "fridge" && "PureView PX3-Pro delivers Multi Air Flow 360° cooling and A++ energy rating — both features competitors charge AED 2,500+ more for."}
          {cat.id === "washer" && "Hisense delivers A+++ energy, AI Wash, and Steam in one package at AED 1,000 less than Samsung's equivalent — a strong value pitch."}
        </p>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function CompareToolPage({ onBack, onAdmin }: CompareToolPageProps) {
  const { logout } = useAuth();
  const [selected, setSelected] = useState<Category | null>(null);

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

        {/* Page header */}
        <div className="px-5 sm:px-6 py-5 border-b"
          style={{ background: "linear-gradient(135deg, #0C1015 0%, #111720 100%)", borderColor: "rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #4F46E5, #7C3AED)" }}>
              <BarChart2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="font-black text-xl text-white">
                Compare <span style={{ color: ACCENT }}>IQ</span>
              </h1>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.42)" }}>
                Side-by-side Hisense vs. competitor comparison
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 sm:px-6 py-5">
          {selected ? (
            <CompareView cat={selected} onBack={() => setSelected(null)} />
          ) : (
            <div className="space-y-4">
              <p className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.45)" }}>
                Choose a product category to see how Hisense stacks up against the competition.
              </p>
              {/* AV */}
              <div>
                <p className="text-xs font-black tracking-widest uppercase mb-3" style={{ color: "#8B5CF6" }}>
                  📺 Audio & Visual
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CATEGORIES.filter(c => c.division === "AV").map(cat => (
                    <CategoryCard key={cat.id} cat={cat} onClick={() => setSelected(cat)} />
                  ))}
                </div>
              </div>
              {/* HA */}
              <div>
                <p className="text-xs font-black tracking-widest uppercase mb-3" style={{ color: "#0077B6" }}>
                  🏠 Home Appliances
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CATEGORIES.filter(c => c.division === "HA").map(cat => (
                    <CategoryCard key={cat.id} cat={cat} onClick={() => setSelected(cat)} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </SidebarLayout>
  );
}
