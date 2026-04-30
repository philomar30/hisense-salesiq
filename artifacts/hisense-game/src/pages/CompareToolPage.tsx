import { useState, useMemo } from "react";
import { BarChart2, Check, Minus, ChevronDown, ChevronRight, X, SlidersHorizontal, AlertCircle, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SidebarLayout from "@/components/SidebarLayout";
import { useAuth } from "@/context/AuthContext";
import { useCompareIQCatalog } from "@/hooks/useCompareIQCatalog";
import {
  BRANDS, BrandId, Division, CatalogCategory, CatalogProduct,
} from "@/data/compareIQDefaults";

interface CompareToolPageProps {
  onBack: () => void;
  onAdmin: () => void;
  onSpecIQ?: () => void;
  onSearch?: (q: string) => void;
}

const ACCENT   = "#00D4B8";
const CARD_BG  = "rgba(255,255,255,0.04)";
const CARD_BDR = "1px solid rgba(255,255,255,0.08)";

// ─── Division logic ─────────────────────────────────────────────────────────────

function getVisibleDivisions(division?: string | null, role?: string): Division[] {
  if (!division || division === "both" || role === "developer_admin" || role === "manager") return ["AV", "HA"];
  if (division === "AV" || division === "TV") return ["AV"];
  if (division === "HA")  return ["HA"];
  return ["AV", "HA"];
}

// ─── Helpers ────────────────────────────────────────────────────────────────────

function getProductsFor(allProducts: CatalogProduct[], categoryId: string, brandId: BrandId): CatalogProduct[] {
  return allProducts.filter(p => p.categoryId === categoryId && p.brand === brandId);
}

function getBrandsFor(allProducts: CatalogProduct[], categoryId: string): BrandId[] {
  const brands = new Set(allProducts.filter(p => p.categoryId === categoryId).map(p => p.brand));
  return Array.from(brands) as BrandId[];
}

// ─── Slot picker ────────────────────────────────────────────────────────────────

interface SelectedSlot { brand: BrandId; productId: string; }

function SlotPicker({
  slotLabel, slotColor, categoryId, value, onChange, lockedBrand, allProducts,
}: {
  slotLabel: string; slotColor: string; categoryId: string | null;
  value: SelectedSlot | null;
  onChange: (s: SelectedSlot | null) => void;
  lockedBrand?: BrandId;
  allProducts: CatalogProduct[];
}) {
  const brands = categoryId ? getBrandsFor(allProducts, categoryId).filter(b => lockedBrand ? b === lockedBrand : true) : [];
  const activeBrand = lockedBrand ?? value?.brand ?? null;
  const products = (categoryId && activeBrand) ? getProductsFor(allProducts, categoryId, activeBrand) : [];

  const handleBrand = (b: BrandId) => {
    const prods = getProductsFor(allProducts, categoryId!, b);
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
                <option value="" disabled style={{ backgroundColor: "#091729" }}>— Select model —</option>
                {products.map(p => (
                  <option key={p.id} value={p.id} style={{ backgroundColor: "#091729" }}>{p.name} · {p.tag}</option>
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

      {/* Spec rows — horizontal scroll on mobile */}
      <div className="rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="overflow-x-auto">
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
        </div>{/* /overflow-x-auto */}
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

export default function CompareToolPage({ onBack, onAdmin, onSpecIQ, onSearch }: CompareToolPageProps) {
  const { user, logout } = useAuth();
  const { categories: catalogCategories, products: catalogProducts } = useCompareIQCatalog();

  const visibleDivisions = getVisibleDivisions(user?.division, user?.role);
  const availableCategories = catalogCategories.filter(c => visibleDivisions.includes(c.division));

  const [selectedCatId, setSelectedCatId] = useState<string | null>(null);
  const [slotA, setSlotA] = useState<SelectedSlot | null>(null);
  const [slotB, setSlotB] = useState<SelectedSlot | null>(null);
  const [slotC, setSlotC] = useState<SelectedSlot | null>(null);
  const [showC, setShowC] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);

  const selectedCategory = selectedCatId ? catalogCategories.find(c => c.id === selectedCatId) ?? null : null;

  const productA = useMemo(() => slotA ? catalogProducts.find(p => p.id === slotA.productId) ?? null : null, [slotA, catalogProducts]);
  const productB = useMemo(() => slotB ? catalogProducts.find(p => p.id === slotB.productId) ?? null : null, [slotB, catalogProducts]);
  const productC = useMemo(() => (slotC && showC) ? catalogProducts.find(p => p.id === slotC.productId) ?? null : null, [slotC, showC, catalogProducts]);

  const handleCategoryChange = (catId: string) => {
    setSelectedCatId(catId);
    const hisenseProds = getProductsFor(catalogProducts, catId, "hisense");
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
      onSpecIQ={onSpecIQ ?? onBack}
      onCompareIQ={() => {}}
      onPitchIQ={onBack}
      onTrainingIQ={onBack}
      onHowItWorks={onBack}
      onAdmin={onAdmin}
      onLogout={() => { logout(); onBack(); }}
      onSearch={onSearch}
      hideTopBar={false}
      compactSidebar={true}
    >
      <div style={{ backgroundColor: "#0E1F33", minHeight: "100%" }}>

        {/* ── Page header ── */}
        <div className="px-4 sm:px-6 py-3.5 border-b flex items-center justify-between gap-2"
          style={{ background: "linear-gradient(135deg, #091729 0%, #0E1F33 100%)", borderColor: "rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-2.5">
            {/* Mobile back button */}
            <button onClick={onBack}
              className="flex md:hidden items-center justify-center w-8 h-8 rounded-xl mr-1 shrink-0 hover:bg-white/10 transition-colors"
              style={{ border: "1px solid rgba(255,255,255,0.10)" }}>
              <ArrowLeft className="w-4 h-4" style={{ color: "rgba(255,255,255,0.7)" }} />
            </button>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg, #4F46E5, #7C3AED)" }}>
              <BarChart2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="font-black text-lg sm:text-xl text-white">Compare <span style={{ color: ACCENT }}>IQ</span></h1>
              <p className="text-xs hidden sm:block" style={{ color: "rgba(255,255,255,0.42)" }}>Build your own side-by-side comparison</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full hidden sm:inline-flex" style={{ backgroundColor: `${divisionColor}18`, color: divisionColor, border: `1px solid ${divisionColor}30` }}>
              {divisionLabel}
            </span>
            <button
              onClick={() => setPanelOpen(o => !o)}
              className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition-all"
              style={{ backgroundColor: panelOpen ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.06)", color: panelOpen ? "#818CF8" : "rgba(255,255,255,0.5)", border: panelOpen ? "1px solid rgba(99,102,241,0.3)" : "1px solid rgba(255,255,255,0.08)" }}>
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{panelOpen ? "Hide picker" : "Open picker"}</span>
              <span className="sm:hidden">{panelOpen ? "Hide" : "Picker"}</span>
            </button>
          </div>
        </div>

        {/* ── Main layout: stacked on mobile, side-by-side on desktop ── */}
        <div className="flex flex-col md:flex-row" style={{ minHeight: "calc(100vh - 80px)" }}>

          {/* ── Picker panel ── */}
          <AnimatePresence initial={false}>
            {panelOpen && (
              <motion.aside
                initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="w-full md:w-[280px] shrink-0 border-b md:border-b-0 md:border-r overflow-hidden"
                style={{ borderColor: "rgba(255,255,255,0.07)", backgroundColor: "#091729" }}
              >
                <div className="w-full p-4 space-y-5 overflow-y-auto max-h-[45vh] md:max-h-[calc(100vh-130px)]">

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
                        allProducts={catalogProducts}
                      />

                      {/* Slot B — competitor 1 */}
                      <SlotPicker
                        slotLabel="Column B — Competitor 1"
                        slotColor="#F59E0B"
                        categoryId={selectedCatId}
                        value={slotB}
                        onChange={setSlotB}
                        allProducts={catalogProducts}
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
                          allProducts={catalogProducts}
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
                  Tap "Picker" to choose a product category and the models you want to compare.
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
