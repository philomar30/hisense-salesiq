import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, X } from "lucide-react";
import { useCategories, createCategory, deleteCategory, type TrainingCategory } from "@/hooks/useCategories";

const DIVISION_OPTS: { value: "HA" | "TV"; label: string; icon: string }[] = [
  { value: "HA", label: "HA — Home Appliances", icon: "🏠" },
  { value: "TV", label: "TV — TV & Audio",      icon: "📺" },
];

const GRADIENT_PRESETS = [
  { name: "Blue",   start: "#4FC3F7", end: "#0288D1" },
  { name: "Teal",   start: "#4DD0E1", end: "#00838F" },
  { name: "Pink",   start: "#F48FB1", end: "#C2185B" },
  { name: "Orange", start: "#FFB74D", end: "#E65100" },
  { name: "Navy",   start: "#7986CB", end: "#283593" },
  { name: "Purple", start: "#CE93D8", end: "#6A1B9A" },
  { name: "Red",    start: "#EF9A9A", end: "#B71C1C" },
  { name: "Green",  start: "#A5D6A7", end: "#2E7D32" },
];

function CategoryCard({ cat, onDelete }: { cat: TrainingCategory; onDelete?: () => void }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Delete category "${cat.label}"? This cannot be undone.`)) return;
    setDeleting(true);
    try { await onDelete?.(); } finally { setDeleting(false); }
  };

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ backgroundColor: "#152843", border: "1px solid #1E3D5C", boxShadow: "0 2px 8px rgba(0,0,0,0.25)" }}
    >
      {/* Gradient top */}
      <div className="h-20 flex items-center justify-center relative" style={{ background: `linear-gradient(135deg, ${cat.gradientStart}, ${cat.gradientEnd})` }}>
        <span className="text-4xl">{cat.icon}</span>
        {!cat.isBuiltIn && onDelete && (
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/30 hover:bg-red-500/80 flex items-center justify-center transition-colors"
            title="Delete category"
          >
            <Trash2 className="w-3 h-3 text-white" />
          </button>
        )}
        {cat.isBuiltIn && (
          <span className="absolute bottom-1 left-2 text-[10px] font-bold text-white/60">built-in</span>
        )}
      </div>
      <div className="p-3">
        <div className="font-bold text-sm" style={{ color: "#E2E8F0" }}>{cat.label}</div>
        <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>ID: {cat.id}</div>
      </div>
    </div>
  );
}

interface AddCategoryModalProps {
  onClose: () => void;
  onCreated: () => void;
}

function AddCategoryModal({ onClose, onCreated }: AddCategoryModalProps) {
  const [division, setDivision] = useState<"HA" | "TV">("HA");
  const [label, setLabel]       = useState("");
  const [icon, setIcon]         = useState("📦");
  const [preset, setPreset]     = useState(GRADIENT_PRESETS[0]);
  const [saving, setSaving]     = useState(false);
  const [error, setError]       = useState("");

  const slugify = (s: string) => s.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

  const handleSave = async () => {
    if (!label.trim()) { setError("Label is required"); return; }
    const id = slugify(label);
    if (!id) { setError("Invalid label — use letters, numbers, spaces"); return; }
    setSaving(true);
    try {
      await createCategory({ id, division, label: label.trim(), icon, gradientStart: preset.start, gradientEnd: preset.end });
      onCreated();
      onClose();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to create category");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.93 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.93 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
        style={{ border: "1px solid #E2E8F0" }}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-lg" style={{ color: "#0F172A" }}>Add Category</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Preview card */}
        <div
          className="h-24 rounded-2xl flex items-center justify-center mb-5 relative"
          style={{ background: `linear-gradient(135deg, ${preset.start}, ${preset.end})` }}
        >
          <span className="text-5xl">{icon}</span>
          <span className="absolute bottom-2 right-3 font-bold text-white text-sm">{label || "Category Name"}</span>
        </div>

        <div className="space-y-4">
          {/* Division */}
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Division *</label>
            <div className="grid grid-cols-2 gap-2">
              {DIVISION_OPTS.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => setDivision(opt.value)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-semibold transition-all"
                  style={{
                    borderColor: division === opt.value ? "#00AEF0" : "#E2E8F0",
                    backgroundColor: division === opt.value ? "rgba(0,174,240,0.08)" : "#F8FAFC",
                    color: division === opt.value ? "#00AEF0" : "#374151",
                  }}
                >
                  {opt.icon} {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Label */}
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Category Name *</label>
            <input
              type="text"
              value={label}
              onChange={e => { setLabel(e.target.value); setError(""); }}
              placeholder="e.g. Dishwashers"
              className="w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none transition-all"
              style={{ borderColor: "#E2E8F0", backgroundColor: "#F8FAFC", color: "#0F172A" }}
              onFocus={e => { e.currentTarget.style.borderColor = "#00AEF0"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,174,240,0.12)"; }}
              onBlur={e => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.boxShadow = "none"; }}
            />
            {label && <p className="text-xs mt-1" style={{ color: "#94A3B8" }}>ID: {label.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}</p>}
          </div>

          {/* Icon */}
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "#374151" }}>Icon (emoji)</label>
            <input
              type="text"
              value={icon}
              onChange={e => setIcon(e.target.value)}
              placeholder="📦"
              maxLength={4}
              className="w-24 border rounded-xl px-4 py-2.5 text-2xl text-center focus:outline-none"
              style={{ borderColor: "#E2E8F0", backgroundColor: "#F8FAFC" }}
            />
          </div>

          {/* Color preset */}
          <div>
            <label className="block text-xs font-semibold mb-2" style={{ color: "#374151" }}>Card Color</label>
            <div className="flex gap-2 flex-wrap">
              {GRADIENT_PRESETS.map(p => (
                <button
                  key={p.name}
                  onClick={() => setPreset(p)}
                  title={p.name}
                  className="w-8 h-8 rounded-full transition-all"
                  style={{
                    background: `linear-gradient(135deg, ${p.start}, ${p.end})`,
                    outline: preset.name === p.name ? "3px solid #00AEF0" : "none",
                    outlineOffset: "2px",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {error && <p className="text-red-500 text-xs mt-3">{error}</p>}

        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 border py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-60"
            style={{ backgroundColor: "#00AEF0" }}
          >
            {saving ? "Saving…" : "Add Category"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function CategoriesTab() {
  const { categories, haCategories, tvCategories, loading, refetch } = useCategories();
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterDivision, setFilterDivision] = useState<"all" | "HA" | "TV">("all");

  const displayCats = filterDivision === "all" ? categories
    : filterDivision === "HA" ? haCategories
    : tvCategories;

  const handleDelete = async (cat: TrainingCategory) => {
    await deleteCategory(cat.id);
    await refetch();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-bold text-white text-base">Manage Categories</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Add new subcategories under HA or TV divisions</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 shadow"
          style={{ backgroundColor: "#00AEF0" }}
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </div>

      {/* Division filter tabs */}
      <div className="flex gap-2 mb-5">
        {[{ v: "all", label: "All" }, { v: "HA", label: "🏠 HA" }, { v: "TV", label: "📺 TV" }].map(f => (
          <button
            key={f.v}
            onClick={() => setFilterDivision(f.v as "all" | "HA" | "TV")}
            className="px-3 py-1.5 rounded-lg text-sm font-semibold transition-all"
            style={{
              backgroundColor: filterDivision === f.v ? "#00AEF0" : "rgba(255,255,255,0.08)",
              color: filterDivision === f.v ? "#000" : "rgba(255,255,255,0.6)",
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grouped by division */}
      {(["HA", "TV"] as const).filter(d => filterDivision === "all" || filterDivision === d).map(div => {
        const cats = div === "HA" ? haCategories : tvCategories;
        const filtered = filterDivision === "all" ? cats : displayCats;
        const divCats = filterDivision === "all" ? cats : filtered;

        return (
          <div key={div} className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{div === "HA" ? "🏠" : "📺"}</span>
              <h3 className="font-bold text-sm text-white">{div === "HA" ? "Home Appliances (HA)" : "TV & Audio (TV)"}</h3>
              <span className="text-xs bg-white/10 rounded-full px-2 py-0.5 text-muted-foreground">{divCats.length}</span>
            </div>
            {loading ? (
              <div className="text-xs text-muted-foreground">Loading…</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {divCats.map(cat => (
                  <CategoryCard key={cat.id} cat={cat} onDelete={() => handleDelete(cat)} />
                ))}
                {/* Add button inside grid */}
                <button
                  onClick={() => setShowAddModal(true)}
                  className="rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 py-6 transition-all hover:border-primary/50"
                  style={{ borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.4)" }}
                >
                  <Plus className="w-6 h-6" />
                  <span className="text-xs font-semibold">Add to {div}</span>
                </button>
              </div>
            )}
          </div>
        );
      })}

      <AnimatePresence>
        {showAddModal && (
          <AddCategoryModal
            onClose={() => setShowAddModal(false)}
            onCreated={() => refetch()}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
