import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, ChevronLeft, RefreshCw, Database, Zap } from "lucide-react";
import { ALL_PRODUCTS } from "@/data/productRegistry";
import type { ProductConfig } from "@/data/types";

const TOKEN_KEY = "hq_auth_token";
function authHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const token = localStorage.getItem(TOKEN_KEY) ?? "";
  return { Authorization: `Bearer ${token}`, ...extra };
}

// ─── Types ───────────────────────────────────────────────────────────────────

interface DBQuestion {
  id: number;
  productId: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
  position: number;
}

interface DBFeature {
  id: number;
  productId: string;
  featureKey: string;
  name: string;
  category: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  benefit: string;
  promoterTip: string;
  color: string;
  position: number;
}

interface DBMatch {
  id: number;
  productId: string;
  term: string;
  definition: string;
  position: number;
}

type ContentTab = "questions" | "features" | "matches";

// ─── Empty form defaults ──────────────────────────────────────────────────────

const emptyQuestion = (): Partial<DBQuestion> => ({
  category: "",
  question: "",
  options: ["", "", "", ""],
  correctIndex: 0,
  explanation: "",
  points: 100,
});

const emptyFeature = (): Partial<DBFeature> => ({
  featureKey: "",
  name: "",
  category: "",
  icon: "⭐",
  shortDesc: "",
  fullDesc: "",
  benefit: "",
  promoterTip: "",
  color: "text-primary",
});

const emptyMatch = (): Partial<DBMatch> => ({
  term: "",
  definition: "",
});

// ─── Helpers ─────────────────────────────────────────────────────────────────

const PRODUCT_ACCENT: Record<string, string> = {
  "fridge":      "bg-cyan-500/20 border-cyan-500/40 text-cyan-300",
  "washer":      "bg-blue-500/20 border-blue-500/40 text-blue-300",
  "washer-dryer":"bg-rose-500/20 border-rose-500/40 text-rose-300",
  "full-range":  "bg-orange-500/20 border-orange-500/40 text-orange-300",
};

const PRODUCT_ICON: Record<string, string> = {
  "fridge":       "❄️",
  "washer":       "🫧",
  "washer-dryer": "💨",
  "full-range":   "🏠",
};

// ─── Input primitives ─────────────────────────────────────────────────────────

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-1">{label}</label>
      {children}
    </div>
  );
}

const inputCls = "w-full bg-secondary/60 border border-border rounded-xl px-3 py-2 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-all";

// ─── Question Modal ───────────────────────────────────────────────────────────

function QuestionModal({
  productId,
  item,
  onSave,
  onClose,
}: {
  productId: string;
  item: Partial<DBQuestion> | null;
  onSave: () => void;
  onClose: () => void;
}) {
  const isEdit = !!item?.id;
  const [form, setForm] = useState<Partial<DBQuestion>>(item ?? emptyQuestion());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const setField = (key: keyof DBQuestion, value: unknown) =>
    setForm(f => ({ ...f, [key]: value }));
  const setOption = (i: number, val: string) =>
    setForm(f => { const opts = [...(f.options ?? ["","","",""])]; opts[i] = val; return { ...f, options: opts }; });

  const handleSave = async () => {
    if (!form.question?.trim()) { setError("Question text is required."); return; }
    if ((form.options ?? []).some(o => !o.trim())) { setError("All 4 answer options are required."); return; }
    setSaving(true);
    setError("");
    try {
      const url = isEdit ? `/api/questions/${item!.id}` : "/api/questions";
      const method = isEdit ? "PUT" : "POST";
      const body = isEdit ? form : { ...form, productId };
      const res = await fetch(url, { method, headers: authHeaders({ "Content-Type": "application/json" }), body: JSON.stringify(body) });
      if (!res.ok) throw new Error(await res.text());
      onSave();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalShell title={isEdit ? "Edit Question" : "Add Question"} onClose={onClose}>
      <div className="space-y-3">
        <Field label="Category">
          <input className={inputCls} value={form.category ?? ""} onChange={e => setField("category", e.target.value)} placeholder="e.g. Energy Efficiency" />
        </Field>
        <Field label="Question *">
          <textarea className={`${inputCls} resize-none h-20`} value={form.question ?? ""} onChange={e => setField("question", e.target.value)} placeholder="Enter the question..." />
        </Field>
        <Field label="Answer Options (mark correct one below)">
          <div className="space-y-1.5">
            {[0,1,2,3].map(i => (
              <div key={i} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setField("correctIndex", i)}
                  className={`w-6 h-6 flex-shrink-0 rounded-full border-2 transition-all flex items-center justify-center text-xs font-bold
                    ${form.correctIndex === i ? "border-green-400 bg-green-400/20 text-green-400" : "border-border text-muted-foreground hover:border-white/40"}`}
                >
                  {form.correctIndex === i ? "✓" : String.fromCharCode(65 + i)}
                </button>
                <input
                  className={inputCls}
                  value={(form.options ?? ["","","",""])[i]}
                  onChange={e => setOption(i, e.target.value)}
                  placeholder={`Option ${String.fromCharCode(65 + i)}`}
                />
              </div>
            ))}
          </div>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Points">
            <input type="number" className={inputCls} value={form.points ?? 100} onChange={e => setField("points", Number(e.target.value))} min={50} max={1000} step={50} />
          </Field>
          <div />
        </div>
        <Field label="Explanation">
          <textarea className={`${inputCls} resize-none h-16`} value={form.explanation ?? ""} onChange={e => setField("explanation", e.target.value)} placeholder="Shown after answering..." />
        </Field>
        {error && <p className="text-red-400 text-xs">{error}</p>}
        <ModalActions saving={saving} onCancel={onClose} onSave={handleSave} />
      </div>
    </ModalShell>
  );
}

// ─── Feature Modal ────────────────────────────────────────────────────────────

function FeatureModal({
  productId,
  item,
  onSave,
  onClose,
}: {
  productId: string;
  item: Partial<DBFeature> | null;
  onSave: () => void;
  onClose: () => void;
}) {
  const isEdit = !!item?.id;
  const [form, setForm] = useState<Partial<DBFeature>>(item ?? emptyFeature());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const setField = (key: keyof DBFeature, value: string) => setForm(f => ({ ...f, [key]: value }));

  const handleSave = async () => {
    if (!form.name?.trim()) { setError("Feature name is required."); return; }
    setSaving(true);
    setError("");
    try {
      const url = isEdit ? `/api/features/${item!.id}` : "/api/features";
      const method = isEdit ? "PUT" : "POST";
      const body = isEdit ? form : { ...form, productId, featureKey: form.featureKey || `feat-${Date.now()}` };
      const res = await fetch(url, { method, headers: authHeaders({ "Content-Type": "application/json" }), body: JSON.stringify(body) });
      if (!res.ok) throw new Error(await res.text());
      onSave();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalShell title={isEdit ? "Edit Feature" : "Add Feature"} onClose={onClose}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Feature Name *">
            <input className={inputCls} value={form.name ?? ""} onChange={e => setField("name", e.target.value)} placeholder="e.g. PureView Display" />
          </Field>
          <Field label="Icon (emoji)">
            <input className={inputCls} value={form.icon ?? "⭐"} onChange={e => setField("icon", e.target.value)} placeholder="⭐" />
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Category">
            <input className={inputCls} value={form.category ?? ""} onChange={e => setField("category", e.target.value)} placeholder="e.g. display" />
          </Field>
          <Field label="Color class">
            <input className={inputCls} value={form.color ?? "text-primary"} onChange={e => setField("color", e.target.value)} placeholder="text-primary" />
          </Field>
        </div>
        <Field label="Short Description">
          <input className={inputCls} value={form.shortDesc ?? ""} onChange={e => setField("shortDesc", e.target.value)} placeholder="One sentence summary" />
        </Field>
        <Field label="Full Description">
          <textarea className={`${inputCls} resize-none h-16`} value={form.fullDesc ?? ""} onChange={e => setField("fullDesc", e.target.value)} placeholder="Detailed explanation..." />
        </Field>
        <Field label="Customer Benefit">
          <input className={inputCls} value={form.benefit ?? ""} onChange={e => setField("benefit", e.target.value)} placeholder="What's in it for the customer?" />
        </Field>
        <Field label="Promoter Tip">
          <input className={inputCls} value={form.promoterTip ?? ""} onChange={e => setField("promoterTip", e.target.value)} placeholder="Sales tip for promoters..." />
        </Field>
        {error && <p className="text-red-400 text-xs">{error}</p>}
        <ModalActions saving={saving} onCancel={onClose} onSave={handleSave} />
      </div>
    </ModalShell>
  );
}

// ─── Match Pair Modal ─────────────────────────────────────────────────────────

function MatchModal({
  productId,
  item,
  onSave,
  onClose,
}: {
  productId: string;
  item: Partial<DBMatch> | null;
  onSave: () => void;
  onClose: () => void;
}) {
  const isEdit = !!item?.id;
  const [form, setForm] = useState<Partial<DBMatch>>(item ?? emptyMatch());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const setField = (key: keyof DBMatch, value: string) => setForm(f => ({ ...f, [key]: value }));

  const handleSave = async () => {
    if (!form.term?.trim() || !form.definition?.trim()) { setError("Both term and definition are required."); return; }
    setSaving(true);
    setError("");
    try {
      const url = isEdit ? `/api/matches/${item!.id}` : "/api/matches";
      const method = isEdit ? "PUT" : "POST";
      const body = isEdit ? form : { ...form, productId };
      const res = await fetch(url, { method, headers: authHeaders({ "Content-Type": "application/json" }), body: JSON.stringify(body) });
      if (!res.ok) throw new Error(await res.text());
      onSave();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalShell title={isEdit ? "Edit Match Pair" : "Add Match Pair"} onClose={onClose}>
      <div className="space-y-3">
        <Field label="Feature / Term (left card)">
          <textarea className={`${inputCls} resize-none h-20`} value={form.term ?? ""} onChange={e => setField("term", e.target.value)} placeholder="e.g. Inverter Compressor" />
        </Field>
        <Field label="Benefit / Definition (right card)">
          <textarea className={`${inputCls} resize-none h-20`} value={form.definition ?? ""} onChange={e => setField("definition", e.target.value)} placeholder="e.g. 40% more energy efficient" />
        </Field>
        {error && <p className="text-red-400 text-xs">{error}</p>}
        <ModalActions saving={saving} onCancel={onClose} onSave={handleSave} />
      </div>
    </ModalShell>
  );
}

// ─── Shared modal shell ───────────────────────────────────────────────────────

function ModalShell({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={e => e.target === e.currentTarget && onClose()}>
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        className="w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h3 className="font-display font-black text-white text-lg">{title}</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-white transition-colors text-xl leading-none">&times;</button>
        </div>
        <div className="px-5 py-4 max-h-[70vh] overflow-y-auto">{children}</div>
      </motion.div>
    </div>
  );
}

function ModalActions({ saving, onCancel, onSave }: { saving: boolean; onCancel: () => void; onSave: () => void }) {
  return (
    <div className="flex items-center justify-end gap-3 pt-2">
      <button onClick={onCancel} disabled={saving} className="text-sm text-muted-foreground hover:text-white px-4 py-2 rounded-xl border border-border hover:border-white/30 transition-all">
        Cancel
      </button>
      <button onClick={onSave} disabled={saving} className="text-sm font-bold bg-primary hover:bg-primary/80 disabled:opacity-50 text-black px-5 py-2 rounded-xl transition-all active:scale-95">
        {saving ? "Saving…" : "Save"}
      </button>
    </div>
  );
}

// ─── Main ContentLibraryTab ───────────────────────────────────────────────────

export default function ContentLibraryTab() {
  const [selectedProduct, setSelectedProduct] = useState<ProductConfig | null>(null);
  const [activeTab, setActiveTab] = useState<ContentTab>("questions");
  const [questions, setQuestions] = useState<DBQuestion[]>([]);
  const [features, setFeatures] = useState<DBFeature[]>([]);
  const [matches, setMatches] = useState<DBMatch[]>([]);
  const [contentLoading, setContentLoading] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [modal, setModal] = useState<{
    type: ContentTab;
    item: Partial<DBQuestion> | Partial<DBFeature> | Partial<DBMatch> | null;
  } | null>(null);

  const loadContent = useCallback(async (product: ProductConfig) => {
    setContentLoading(true);
    try {
      const res = await fetch(`/api/content/${product.id}`);
      const data = await res.json();
      setQuestions(data.questions ?? []);
      setFeatures(data.features ?? []);
      setMatches(data.matches ?? []);
    } catch {
      setQuestions([]);
      setFeatures([]);
      setMatches([]);
    } finally {
      setContentLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedProduct) loadContent(selectedProduct);
  }, [selectedProduct, loadContent]);

  const handleDelete = async (type: ContentTab, id: number) => {
    const routeMap: Record<ContentTab, string> = { questions: "questions", features: "features", matches: "matches" };
    if (!confirm("Delete this item? This cannot be undone.")) return;
    try {
      await fetch(`/api/${routeMap[type]}/${id}`, { method: "DELETE", headers: authHeaders() });
      if (selectedProduct) loadContent(selectedProduct);
    } catch {
      alert("Failed to delete. Please try again.");
    }
  };

  const handleSeed = async () => {
    if (!selectedProduct) return;
    if (!confirm(`Load default content for ${selectedProduct.name}? This will REPLACE all existing content for this product.`)) return;
    setSeeding(true);
    try {
      await fetch(`/api/content/${selectedProduct.id}/seed`, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          questions: selectedProduct.quizQuestions,
          features: selectedProduct.features,
          matches: selectedProduct.matchPairs,
        }),
      });
      await loadContent(selectedProduct);
    } catch {
      alert("Seeding failed. Please try again.");
    } finally {
      setSeeding(false);
    }
  };

  const afterSave = () => {
    setModal(null);
    if (selectedProduct) loadContent(selectedProduct);
  };

  // ── Product Grid ──────────────────────────────────────────────────────────

  if (!selectedProduct) {
    return (
      <div>
        <div className="mb-5">
          <h3 className="text-white font-display font-black text-lg mb-1">Content Library</h3>
          <p className="text-muted-foreground text-sm">Select a product to manage its quiz questions, feature explorer content, and matching pairs.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {ALL_PRODUCTS.map(p => {
            const accentCls = PRODUCT_ACCENT[p.type] ?? "bg-white/10 border-white/20 text-white/70";
            const icon = PRODUCT_ICON[p.type] ?? "📦";
            return (
              <motion.button
                key={p.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => { setSelectedProduct(p); setActiveTab("questions"); }}
                className="bg-card/60 border border-border hover:border-primary/50 rounded-2xl p-4 text-left transition-all group"
              >
                <div className="text-3xl mb-3">{icon}</div>
                <div className="font-display font-black text-white text-sm mb-2 group-hover:text-primary transition-colors leading-tight">{p.name}</div>
                <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border ${accentCls}`}>
                  {p.type === "fridge" ? "Refrigerator" : p.type === "washer" ? "Washing Machine" : p.type === "washer-dryer" ? "Washer Dryer" : "Full Range"}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Product Editor ────────────────────────────────────────────────────────

  const tabs: { id: ContentTab; label: string; count: number }[] = [
    { id: "questions", label: "Quiz Questions", count: questions.length },
    { id: "features",  label: "Features",       count: features.length },
    { id: "matches",   label: "Match Pairs",     count: matches.length },
  ];

  const isSeeded = questions.length > 0 || features.length > 0 || matches.length > 0;

  return (
    <div>
      {/* Back + actions */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelectedProduct(null)}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            All Products
          </button>
          <span className="text-border">›</span>
          <span className="text-white font-bold text-sm">{selectedProduct.name}</span>
          {isSeeded && (
            <span className="flex items-center gap-1 text-xs text-green-400 font-bold">
              <Database className="w-3 h-3" /> DB Active
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => loadContent(selectedProduct)}
            disabled={contentLoading}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-white border border-border hover:border-white/30 px-3 py-1.5 rounded-xl transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${contentLoading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <button
            onClick={handleSeed}
            disabled={seeding}
            title={isSeeded ? "Overwrite with default built-in content" : "Load default built-in content"}
            className="flex items-center gap-1.5 text-xs font-bold text-yellow-900 bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 px-3 py-1.5 rounded-xl transition-all active:scale-95"
          >
            <Zap className="w-3.5 h-3.5" />
            {seeding ? "Seeding…" : isSeeded ? "Reset to Defaults" : "Load Defaults"}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-4 bg-secondary/30 border border-border rounded-xl p-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 text-sm font-bold px-3 py-2 rounded-lg transition-all ${
              activeTab === tab.id
                ? "bg-primary text-black"
                : "text-muted-foreground hover:text-white"
            }`}
          >
            {tab.label}
            <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab.id ? "bg-black/20 text-black" : "bg-white/10 text-white/60"}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Add button */}
      <div className="flex justify-end mb-3">
        <button
          onClick={() => setModal({ type: activeTab, item: null })}
          className="flex items-center gap-1.5 text-sm font-bold bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 hover:border-primary/60 px-4 py-2 rounded-xl transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Add {activeTab === "questions" ? "Question" : activeTab === "features" ? "Feature" : "Match Pair"}
        </button>
      </div>

      {/* Content list */}
      <div className="bg-card/60 border border-border rounded-2xl overflow-hidden">
        {contentLoading ? (
          <div className="p-12 text-center">
            <RefreshCw className="w-7 h-7 animate-spin text-primary mx-auto mb-2" />
            <p className="text-muted-foreground text-sm">Loading…</p>
          </div>
        ) : activeTab === "questions" ? (
          <QuestionList questions={questions} onEdit={q => setModal({ type: "questions", item: q })} onDelete={id => handleDelete("questions", id)} />
        ) : activeTab === "features" ? (
          <FeatureList features={features} onEdit={f => setModal({ type: "features", item: f })} onDelete={id => handleDelete("features", id)} />
        ) : (
          <MatchList matches={matches} onEdit={m => setModal({ type: "matches", item: m })} onDelete={id => handleDelete("matches", id)} />
        )}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {modal && modal.type === "questions" && (
          <QuestionModal
            productId={selectedProduct.id}
            item={modal.item as Partial<DBQuestion>}
            onSave={afterSave}
            onClose={() => setModal(null)}
          />
        )}
        {modal && modal.type === "features" && (
          <FeatureModal
            productId={selectedProduct.id}
            item={modal.item as Partial<DBFeature>}
            onSave={afterSave}
            onClose={() => setModal(null)}
          />
        )}
        {modal && modal.type === "matches" && (
          <MatchModal
            productId={selectedProduct.id}
            item={modal.item as Partial<DBMatch>}
            onSave={afterSave}
            onClose={() => setModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── List Components ──────────────────────────────────────────────────────────

function QuestionList({
  questions,
  onEdit,
  onDelete,
}: {
  questions: DBQuestion[];
  onEdit: (q: DBQuestion) => void;
  onDelete: (id: number) => void;
}) {
  if (questions.length === 0) {
    return (
      <div className="p-10 text-center">
        <div className="text-4xl mb-2">📝</div>
        <p className="text-muted-foreground text-sm">No questions yet. Click "Add Question" or "Load Defaults" to get started.</p>
      </div>
    );
  }
  return (
    <div className="divide-y divide-border/50">
      {questions.map((q, i) => (
        <div key={q.id} className="flex items-start gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors group">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              {q.category && (
                <span className="text-[10px] font-bold px-2 py-0.5 bg-white/10 text-white/60 rounded-full border border-white/10 uppercase tracking-wider">{q.category}</span>
              )}
              <span className="text-[10px] text-muted-foreground">{q.points} pts</span>
            </div>
            <p className="text-sm text-white font-medium leading-tight">{q.question}</p>
            <div className="flex flex-wrap gap-x-3 mt-1">
              {q.options.map((o, oi) => (
                <span key={oi} className={`text-xs ${oi === q.correctIndex ? "text-green-400 font-bold" : "text-muted-foreground"}`}>
                  {String.fromCharCode(65 + oi)}. {o}{oi === q.correctIndex ? " ✓" : ""}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
            <button onClick={() => onEdit(q)} className="p-1.5 text-muted-foreground hover:text-primary transition-colors rounded-lg hover:bg-primary/10">
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => onDelete(q.id)} className="p-1.5 text-muted-foreground hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function FeatureList({
  features,
  onEdit,
  onDelete,
}: {
  features: DBFeature[];
  onEdit: (f: DBFeature) => void;
  onDelete: (id: number) => void;
}) {
  if (features.length === 0) {
    return (
      <div className="p-10 text-center">
        <div className="text-4xl mb-2">🔍</div>
        <p className="text-muted-foreground text-sm">No features yet. Click "Add Feature" or "Load Defaults" to get started.</p>
      </div>
    );
  }
  return (
    <div className="divide-y divide-border/50">
      {features.map(f => (
        <div key={f.id} className="flex items-start gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors group">
          <span className="flex-shrink-0 text-xl mt-0.5">{f.icon}</span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-sm font-bold text-white">{f.name}</span>
              {f.category && (
                <span className="text-[10px] font-bold px-2 py-0.5 bg-white/10 text-white/60 rounded-full border border-white/10 uppercase tracking-wider">{f.category}</span>
              )}
            </div>
            <p className="text-xs text-muted-foreground line-clamp-1">{f.shortDesc}</p>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
            <button onClick={() => onEdit(f)} className="p-1.5 text-muted-foreground hover:text-primary transition-colors rounded-lg hover:bg-primary/10">
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => onDelete(f.id)} className="p-1.5 text-muted-foreground hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function MatchList({
  matches,
  onEdit,
  onDelete,
}: {
  matches: DBMatch[];
  onEdit: (m: DBMatch) => void;
  onDelete: (id: number) => void;
}) {
  if (matches.length === 0) {
    return (
      <div className="p-10 text-center">
        <div className="text-4xl mb-2">🧩</div>
        <p className="text-muted-foreground text-sm">No match pairs yet. Click "Add Match Pair" or "Load Defaults" to get started.</p>
      </div>
    );
  }
  return (
    <div className="divide-y divide-border/50">
      {matches.map((m, i) => (
        <div key={m.id} className="flex items-start gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors group">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/10 text-purple-400 text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
          <div className="flex-1 min-w-0 grid grid-cols-2 gap-3">
            <div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5 font-bold">Feature</div>
              <p className="text-sm text-white">{m.term}</p>
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5 font-bold">Benefit</div>
              <p className="text-sm text-white/80">{m.definition}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
            <button onClick={() => onEdit(m)} className="p-1.5 text-muted-foreground hover:text-primary transition-colors rounded-lg hover:bg-primary/10">
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => onDelete(m.id)} className="p-1.5 text-muted-foreground hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
