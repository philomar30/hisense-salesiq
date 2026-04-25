import { useState } from "react";
import {
  Plus, Trash2, Pencil, Check, X, ChevronUp, ChevronDown,
  RotateCcw, Package, Layers, GripVertical, AlertTriangle,
} from "lucide-react";
import { useCompareIQCatalog } from "@/hooks/useCompareIQCatalog";
import { BRANDS, BrandId, CatalogProduct, SpecRowDef } from "@/data/compareIQDefaults";

const ACCENT  = "#00D4B8";
const CARD_BG = "rgba(255,255,255,0.04)";
const BORDER  = "rgba(255,255,255,0.08)";

const BRAND_IDS: BrandId[] = ["hisense", "samsung", "lg", "sony", "tcl"];

// ─── Small helpers ──────────────────────────────────────────────────────────────

function Field({ label, value, onChange, mono = false, fullWidth = false }:
  { label: string; value: string; onChange: (v: string) => void; mono?: boolean; fullWidth?: boolean }) {
  return (
    <div className={fullWidth ? "col-span-full" : ""}>
      <label className="block text-xs font-bold mb-1" style={{ color: "rgba(255,255,255,0.45)" }}>{label}</label>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full text-xs px-3 py-2 rounded-xl focus:outline-none"
        style={{
          backgroundColor: "rgba(255,255,255,0.06)",
          border: `1px solid ${BORDER}`,
          color: "rgba(255,255,255,0.9)",
          fontFamily: mono ? "monospace" : undefined,
        }}
      />
    </div>
  );
}

function TextArea({ label, value, onChange }:
  { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-xs font-bold mb-1" style={{ color: "rgba(255,255,255,0.45)" }}>{label}</label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={3}
        className="w-full text-xs px-3 py-2 rounded-xl focus:outline-none resize-none"
        style={{
          backgroundColor: "rgba(255,255,255,0.06)",
          border: `1px solid ${BORDER}`,
          color: "rgba(255,255,255,0.9)",
        }}
      />
    </div>
  );
}

function Btn({ children, onClick, color = ACCENT, danger = false, small = false, outline = false }:
  { children: React.ReactNode; onClick: () => void; color?: string; danger?: boolean; small?: boolean; outline?: boolean }) {
  const bg = outline ? "transparent" : danger ? "rgba(239,68,68,0.15)" : `${color}18`;
  const border = danger ? "rgba(239,68,68,0.4)" : outline ? BORDER : `${color}35`;
  const text = danger ? "#EF4444" : outline ? "rgba(255,255,255,0.6)" : color;
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 font-bold rounded-xl transition-all ${small ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-xs"}`}
      style={{ backgroundColor: bg, border: `1px solid ${border}`, color: text }}
    >
      {children}
    </button>
  );
}

// ─── Spec row editor ────────────────────────────────────────────────────────────

function SpecRowsSection({ catId, rows, onAdd, onUpdate, onRemove, onMove }:
  {
    catId: string; rows: SpecRowDef[];
    onAdd: () => void;
    onUpdate: (idx: number, row: SpecRowDef) => void;
    onRemove: (idx: number) => void;
    onMove: (idx: number, dir: -1 | 1) => void;
  }) {
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [draft, setDraft] = useState<SpecRowDef>({ key: "", label: "" });

  const startEdit = (idx: number) => { setEditIdx(idx); setDraft({ ...rows[idx] }); };
  const saveEdit = () => {
    if (editIdx !== null && draft.label.trim() && draft.key.trim()) {
      onUpdate(editIdx, { ...draft, key: draft.key.trim().replace(/\s+/g, "_").toLowerCase() });
    }
    setEditIdx(null);
  };

  return (
    <div className="rounded-2xl border overflow-hidden" style={{ borderColor: BORDER }}>
      <div className="flex items-center justify-between px-4 py-3 border-b" style={{ backgroundColor: "rgba(255,255,255,0.03)", borderColor: BORDER }}>
        <p className="text-xs font-black uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.5)" }}>
          Spec Rows <span className="font-normal ml-1" style={{ color: "rgba(255,255,255,0.3)" }}>({rows.length})</span>
        </p>
        <Btn small onClick={onAdd}>
          <Plus className="w-3 h-3" /> Add Row
        </Btn>
      </div>

      {rows.length === 0 && (
        <p className="px-4 py-4 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>No spec rows yet. Add one above.</p>
      )}

      {rows.map((row, idx) => (
        <div key={`${catId}-row-${idx}`}
          className="flex items-center gap-2 px-4 py-2.5 border-b last:border-b-0"
          style={{ borderColor: BORDER, backgroundColor: idx % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent" }}>
          <GripVertical className="w-3.5 h-3.5 shrink-0" style={{ color: "rgba(255,255,255,0.2)" }} />

          {editIdx === idx ? (
            /* inline edit */
            <div className="flex-1 grid grid-cols-2 gap-2">
              <input
                value={draft.label}
                onChange={e => setDraft(d => ({ ...d, label: e.target.value }))}
                placeholder="Display label"
                className="text-xs px-2.5 py-1.5 rounded-lg focus:outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.08)", border: `1px solid ${ACCENT}40`, color: "#fff" }}
              />
              <input
                value={draft.key}
                onChange={e => setDraft(d => ({ ...d, key: e.target.value }))}
                placeholder="spec_key"
                className="text-xs px-2.5 py-1.5 rounded-lg focus:outline-none"
                style={{ backgroundColor: "rgba(255,255,255,0.08)", border: `1px solid ${ACCENT}40`, color: "#fff", fontFamily: "monospace" }}
              />
            </div>
          ) : (
            <div className="flex-1 flex items-center gap-3">
              <span className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.85)" }}>{row.label}</span>
              <span className="text-xs px-1.5 py-0.5 rounded font-mono" style={{ backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)" }}>{row.key}</span>
            </div>
          )}

          <div className="flex items-center gap-1 shrink-0">
            {editIdx === idx ? (
              <>
                <button onClick={saveEdit} className="p-1 rounded-lg" style={{ backgroundColor: `${ACCENT}20`, color: ACCENT }}>
                  <Check className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => setEditIdx(null)} className="p-1 rounded-lg" style={{ backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)" }}>
                  <X className="w-3.5 h-3.5" />
                </button>
              </>
            ) : (
              <>
                <button onClick={() => onMove(idx, -1)} disabled={idx === 0} className="p-1 rounded-lg disabled:opacity-20" style={{ backgroundColor: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)" }}>
                  <ChevronUp className="w-3 h-3" />
                </button>
                <button onClick={() => onMove(idx, 1)} disabled={idx === rows.length - 1} className="p-1 rounded-lg disabled:opacity-20" style={{ backgroundColor: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)" }}>
                  <ChevronDown className="w-3 h-3" />
                </button>
                <button onClick={() => startEdit(idx)} className="p-1 rounded-lg" style={{ backgroundColor: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)" }}>
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => onRemove(idx)} className="p-1 rounded-lg" style={{ backgroundColor: "rgba(239,68,68,0.1)", color: "#EF4444" }}>
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── New product form ────────────────────────────────────────────────────────────

function NewProductForm({ catId, specRows, existingKeys, onSave, onCancel }:
  {
    catId: string; specRows: SpecRowDef[]; existingKeys: string[];
    onSave: (p: CatalogProduct) => void; onCancel: () => void;
  }) {
  const [brand, setBrand] = useState<BrandId>("hisense");
  const [name, setName] = useState("");
  const [tag, setTag] = useState("");
  const [specs, setSpecs] = useState<Record<string, string>>(
    Object.fromEntries(specRows.map(r => [r.key, ""]))
  );
  const valid = name.trim() && tag.trim();

  const save = () => {
    if (!valid) return;
    const id = `${brand}-${name.trim().toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`;
    onSave({ id, brand, categoryId: catId, name: name.trim(), tag: tag.trim(), specs });
  };

  return (
    <div className="rounded-2xl border p-4 space-y-4" style={{ backgroundColor: "rgba(0,212,184,0.04)", borderColor: "rgba(0,212,184,0.2)" }}>
      <p className="text-xs font-black" style={{ color: ACCENT }}>New Product</p>

      {/* Brand + Name + Tag */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-bold mb-1" style={{ color: "rgba(255,255,255,0.45)" }}>Brand</label>
          <select
            value={brand}
            onChange={e => setBrand(e.target.value as BrandId)}
            className="w-full text-xs px-3 py-2 rounded-xl focus:outline-none"
            style={{ backgroundColor: "rgba(255,255,255,0.08)", border: `1px solid ${BORDER}`, color: "rgba(255,255,255,0.9)" }}
          >
            {BRAND_IDS.map(b => (
              <option key={b} value={b} style={{ backgroundColor: "#0C1015" }}>{BRANDS[b].name}</option>
            ))}
          </select>
        </div>
        <Field label="Model Name" value={name} onChange={setName} />
        <Field label="Subtitle / Tag" value={tag} onChange={setTag} />
      </div>

      {/* Spec values */}
      {specRows.length > 0 && (
        <div>
          <p className="text-xs font-bold mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Spec Values</p>
          <div className="grid grid-cols-2 gap-2">
            {specRows.map(row => (
              <Field key={row.key} label={row.label} value={specs[row.key] ?? ""} onChange={v => setSpecs(s => ({ ...s, [row.key]: v }))} />
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-2">
        <Btn onClick={save} color={ACCENT}>
          <Check className="w-3.5 h-3.5" /> Save Product
        </Btn>
        <Btn outline onClick={onCancel}>
          <X className="w-3.5 h-3.5" /> Cancel
        </Btn>
      </div>
    </div>
  );
}

// ─── Product row ─────────────────────────────────────────────────────────────────

function ProductRow({ product, specRows, onUpdate, onUpdateSpec, onRemove }:
  {
    product: CatalogProduct; specRows: SpecRowDef[];
    onUpdate: (updates: Partial<Omit<CatalogProduct, "id">>) => void;
    onUpdateSpec: (key: string, value: string) => void;
    onRemove: () => void;
  }) {
  const [expanded, setExpanded] = useState(false);
  const [editingMeta, setEditingMeta] = useState(false);
  const [metaDraft, setMetaDraft] = useState({ name: product.name, tag: product.tag });
  const brand = BRANDS[product.brand];

  const saveMeta = () => {
    onUpdate({ name: metaDraft.name.trim(), tag: metaDraft.tag.trim() });
    setEditingMeta(false);
  };

  return (
    <div className="rounded-xl border overflow-hidden" style={{ borderColor: BORDER }}>
      {/* Header row */}
      <div className="flex items-center gap-3 px-3 py-2.5" style={{ backgroundColor: "rgba(255,255,255,0.03)" }}>
        <span className="text-xs font-black px-2 py-0.5 rounded-full shrink-0"
          style={{ backgroundColor: `${brand.color}18`, color: brand.color }}>
          {brand.name}
        </span>

        {editingMeta ? (
          <div className="flex-1 flex items-center gap-2">
            <input value={metaDraft.name} onChange={e => setMetaDraft(d => ({ ...d, name: e.target.value }))}
              placeholder="Model name" className="flex-1 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none"
              style={{ backgroundColor: "rgba(255,255,255,0.08)", border: `1px solid ${ACCENT}40`, color: "#fff" }} />
            <input value={metaDraft.tag} onChange={e => setMetaDraft(d => ({ ...d, tag: e.target.value }))}
              placeholder="Subtitle/tag" className="flex-1 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none"
              style={{ backgroundColor: "rgba(255,255,255,0.08)", border: `1px solid ${ACCENT}40`, color: "#fff" }} />
            <button onClick={saveMeta} className="p-1 rounded-lg shrink-0" style={{ backgroundColor: `${ACCENT}20`, color: ACCENT }}>
              <Check className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => setEditingMeta(false)} className="p-1 rounded-lg shrink-0" style={{ backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)" }}>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate">{product.name}</p>
            <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.4)" }}>{product.tag}</p>
          </div>
        )}

        <div className="flex items-center gap-1 shrink-0">
          {!editingMeta && (
            <button onClick={() => { setEditingMeta(true); setMetaDraft({ name: product.name, tag: product.tag }); }}
              className="p-1 rounded-lg" style={{ backgroundColor: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)" }}>
              <Pencil className="w-3.5 h-3.5" />
            </button>
          )}
          <button onClick={() => setExpanded(e => !e)}
            className="p-1 rounded-lg text-xs font-bold"
            style={{ backgroundColor: expanded ? `${ACCENT}15` : "rgba(255,255,255,0.05)", color: expanded ? ACCENT : "rgba(255,255,255,0.4)" }}>
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          <button onClick={onRemove}
            className="p-1 rounded-lg" style={{ backgroundColor: "rgba(239,68,68,0.1)", color: "#EF4444" }}>
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Expanded spec editor */}
      {expanded && (
        <div className="px-3 py-3 border-t space-y-2" style={{ borderColor: BORDER }}>
          {specRows.length === 0 ? (
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>No spec rows defined for this category yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {specRows.map(row => (
                <div key={row.key}>
                  <label className="block text-xs font-bold mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>{row.label}</label>
                  <input
                    value={product.specs[row.key] ?? ""}
                    onChange={e => onUpdateSpec(row.key, e.target.value)}
                    placeholder="—"
                    className="w-full text-xs px-2.5 py-1.5 rounded-lg focus:outline-none"
                    style={{ backgroundColor: "rgba(255,255,255,0.06)", border: `1px solid ${BORDER}`, color: "rgba(255,255,255,0.85)" }}
                  />
                </div>
              ))}
            </div>
          )}
          {/* Extra specs (keys not in specRows) */}
          {(() => {
            const extraKeys = Object.keys(product.specs).filter(k => !specRows.some(r => r.key === k));
            if (extraKeys.length === 0) return null;
            return (
              <div className="mt-2 pt-2 border-t" style={{ borderColor: BORDER }}>
                <p className="text-xs font-bold mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>Extra specs (not in current rows)</p>
                {extraKeys.map(key => (
                  <div key={key} className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-mono shrink-0" style={{ color: "rgba(255,255,255,0.3)", minWidth: 80 }}>{key}</span>
                    <input
                      value={product.specs[key]}
                      onChange={e => onUpdateSpec(key, e.target.value)}
                      className="flex-1 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none"
                      style={{ backgroundColor: "rgba(255,255,255,0.04)", border: `1px solid ${BORDER}`, color: "rgba(255,255,255,0.7)" }}
                    />
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}

// ─── Main admin tab ──────────────────────────────────────────────────────────────

export default function CompareIQAdminTab() {
  const {
    categories, products,
    updateCategoryTip,
    addSpecRow, updateSpecRow, removeSpecRow, moveSpecRow,
    addProduct, updateProduct, updateProductSpec, removeProduct,
    resetToDefaults,
  } = useCompareIQCatalog();

  const [activeCatId, setActiveCatId] = useState<string>(categories[0]?.id ?? "");
  const [showNewProduct, setShowNewProduct] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [editTip, setEditTip] = useState(false);
  const [tipDraft, setTipDraft] = useState("");

  const cat = categories.find(c => c.id === activeCatId);
  const catProducts = products.filter(p => p.categoryId === activeCatId);

  if (!cat) return <p className="p-6 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>No categories found.</p>;

  const startEditTip = () => { setTipDraft(cat.tip); setEditTip(true); };
  const saveTip = () => { updateCategoryTip(cat.id, tipDraft); setEditTip(false); };

  const handleRemoveProduct = (id: string) => {
    if (confirm("Remove this product from the Compare IQ catalog?")) removeProduct(id);
  };

  return (
    <div className="flex h-full" style={{ backgroundColor: "#111720", minHeight: "100%" }}>

      {/* ── Category sidebar ── */}
      <aside className="w-48 shrink-0 border-r overflow-y-auto" style={{ borderColor: BORDER, backgroundColor: "#0C1015" }}>
        <div className="px-3 py-3 border-b" style={{ borderColor: BORDER }}>
          <p className="text-xs font-black uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.35)" }}>Categories</p>
        </div>
        {categories.map(c => {
          const count = products.filter(p => p.categoryId === c.id).length;
          const active = c.id === activeCatId;
          return (
            <button
              key={c.id}
              onClick={() => { setActiveCatId(c.id); setShowNewProduct(false); setEditTip(false); }}
              className="w-full flex items-center gap-2 px-3 py-2.5 text-left transition-all border-b"
              style={{
                borderColor: BORDER,
                backgroundColor: active ? `${ACCENT}10` : "transparent",
                borderLeft: active ? `2px solid ${ACCENT}` : "2px solid transparent",
              }}
            >
              <span className="text-base shrink-0">{c.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold truncate" style={{ color: active ? "#fff" : "rgba(255,255,255,0.6)" }}>{c.label}</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{count} products</p>
              </div>
            </button>
          );
        })}
      </aside>

      {/* ── Main content ── */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-5 space-y-5 max-w-3xl">

          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{cat.icon}</span>
              <div>
                <h2 className="font-black text-lg text-white">{cat.label}</h2>
                <p className="text-xs" style={{ color: cat.division === "AV" ? "#8B5CF6" : ACCENT }}>
                  {cat.division === "AV" ? "Audio & Visual" : "Home Appliances"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {confirmReset ? (
                <>
                  <span className="text-xs" style={{ color: "#EF4444" }}>Reset ALL catalog to defaults?</span>
                  <Btn danger onClick={() => { resetToDefaults(); setConfirmReset(false); }}>
                    <Check className="w-3.5 h-3.5" /> Yes, reset
                  </Btn>
                  <Btn outline onClick={() => setConfirmReset(false)}>
                    <X className="w-3.5 h-3.5" /> Cancel
                  </Btn>
                </>
              ) : (
                <Btn outline onClick={() => setConfirmReset(true)}>
                  <RotateCcw className="w-3.5 h-3.5" /> Reset defaults
                </Btn>
              )}
            </div>
          </div>

          {/* Promoter tip */}
          <div className="rounded-2xl p-4 border" style={{ backgroundColor: "rgba(0,212,184,0.04)", borderColor: "rgba(0,212,184,0.15)" }}>
            <div className="flex items-start justify-between gap-3 mb-2">
              <p className="text-xs font-black" style={{ color: ACCENT }}>💡 Promoter Selling Point</p>
              {!editTip
                ? <Btn small outline onClick={startEditTip}><Pencil className="w-3 h-3" /> Edit</Btn>
                : (
                  <div className="flex gap-1">
                    <Btn small onClick={saveTip}><Check className="w-3 h-3" /> Save</Btn>
                    <Btn small outline onClick={() => setEditTip(false)}><X className="w-3 h-3" /> Cancel</Btn>
                  </div>
                )
              }
            </div>
            {editTip
              ? <textarea
                  value={tipDraft}
                  onChange={e => setTipDraft(e.target.value)}
                  rows={3}
                  className="w-full text-xs px-3 py-2 rounded-xl focus:outline-none resize-none"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)", border: `1px solid rgba(0,212,184,0.3)`, color: "rgba(255,255,255,0.85)" }}
                />
              : <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>{cat.tip}</p>
            }
          </div>

          {/* Spec rows */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />
              <p className="text-sm font-black text-white">Spec Rows</p>
              <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>— controls what columns appear in the comparison table</span>
            </div>
            <SpecRowsSection
              catId={cat.id}
              rows={cat.specRows}
              onAdd={() => addSpecRow(cat.id)}
              onUpdate={(idx, row) => updateSpecRow(cat.id, idx, row)}
              onRemove={idx => removeSpecRow(cat.id, idx)}
              onMove={(idx, dir) => moveSpecRow(cat.id, idx, dir)}
            />
          </div>

          {/* Products */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4" style={{ color: "rgba(255,255,255,0.4)" }} />
                <p className="text-sm font-black text-white">Products</p>
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>— {catProducts.length} in this category</span>
              </div>
              {!showNewProduct && (
                <Btn onClick={() => setShowNewProduct(true)}>
                  <Plus className="w-3.5 h-3.5" /> Add Product
                </Btn>
              )}
            </div>

            <div className="space-y-2">
              {showNewProduct && (
                <NewProductForm
                  catId={cat.id}
                  specRows={cat.specRows}
                  existingKeys={catProducts.map(p => p.id)}
                  onSave={p => { addProduct(p); setShowNewProduct(false); }}
                  onCancel={() => setShowNewProduct(false)}
                />
              )}

              {catProducts.length === 0 && !showNewProduct && (
                <div className="rounded-2xl p-6 text-center border" style={{ borderColor: BORDER }}>
                  <Package className="w-8 h-8 mx-auto mb-3" style={{ color: "rgba(255,255,255,0.2)" }} />
                  <p className="text-sm font-bold" style={{ color: "rgba(255,255,255,0.4)" }}>No products yet</p>
                  <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.25)" }}>Add a product using the button above.</p>
                </div>
              )}

              {/* Group by brand */}
              {BRAND_IDS.map(brandId => {
                const brandProds = catProducts.filter(p => p.brand === brandId);
                if (brandProds.length === 0) return null;
                const brand = BRANDS[brandId];
                return (
                  <div key={brandId}>
                    <p className="text-xs font-black mb-1.5 px-1" style={{ color: brand.color }}>
                      {brand.name}
                    </p>
                    <div className="space-y-1.5 mb-3">
                      {brandProds.map(p => (
                        <ProductRow
                          key={p.id}
                          product={p}
                          specRows={cat.specRows}
                          onUpdate={updates => updateProduct(p.id, updates)}
                          onUpdateSpec={(key, val) => updateProductSpec(p.id, key, val)}
                          onRemove={() => handleRemoveProduct(p.id)}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom notice */}
          <div className="flex items-start gap-2 px-3 py-2.5 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.03)", border: `1px solid ${BORDER}` }}>
            <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: "#F59E0B" }} />
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
              Changes save automatically to local storage. Use "Reset defaults" to restore the original catalog. Changes are per-device and will not sync across browsers unless a database is connected.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
