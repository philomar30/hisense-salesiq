import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Save, RotateCcw, Plus, Trash2, GripVertical, Eye, EyeOff, Image, ChevronUp, Edit3, Check, Upload, Loader2 } from "lucide-react";
import { useLandingSettings, type ToolCardSetting, type PopularProduct } from "@/hooks/useLandingSettings";

const TOKEN_KEY = "hq_auth_token";
function authHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const token = localStorage.getItem(TOKEN_KEY);
  return token ? { Authorization: `Bearer ${token}`, ...extra } : { ...extra };
}

const CARD_BG  = "rgba(255,255,255,0.04)";
const CARD_BDR = "1px solid rgba(255,255,255,0.08)";
const ACCENT   = "#00D4B8";

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: "rgba(255,255,255,0.45)" }}>{children}</label>;
}

function TextInput({ value, onChange, placeholder, className = "" }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string }) {
  return (
    <input
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full px-3 py-2 rounded-xl text-sm focus:outline-none ${className}`}
      style={{
        backgroundColor: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.1)",
        color: "rgba(255,255,255,0.88)",
      }}
      onFocus={e => { e.currentTarget.style.borderColor = ACCENT; }}
      onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
    />
  );
}

function Textarea({ value, onChange, placeholder, rows = 2 }: { value: string; onChange: (v: string) => void; placeholder?: string; rows?: number }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full px-3 py-2 rounded-xl text-sm focus:outline-none resize-none"
      style={{
        backgroundColor: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.1)",
        color: "rgba(255,255,255,0.88)",
      }}
      onFocus={e => { e.currentTarget.style.borderColor = ACCENT; }}
      onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
    />
  );
}

/* ── Hero Section Editor ────────────────────────────────────────────── */
function HeroEditor({ settings, onChange }: { settings: ReturnType<typeof useLandingSettings>["settings"]["hero"]; onChange: (h: typeof settings) => void }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="rounded-2xl p-5 space-y-4" style={{ backgroundColor: CARD_BG, border: CARD_BDR }}>
      <div className="flex items-center gap-2 mb-1">
        <Image className="w-4 h-4" style={{ color: ACCENT }} />
        <h3 className="font-bold text-sm" style={{ color: "#fff" }}>Hero Banner</h3>
      </div>

      {/* Image preview */}
      <div className="rounded-xl overflow-hidden border relative" style={{ borderColor: "rgba(255,255,255,0.1)", backgroundColor: "#091729", minHeight: 180 }}>
        {settings.imageUrl && !imageError ? (
          <img
            src={settings.imageUrl}
            alt="Hero preview"
            className="w-full h-auto"
            style={{ objectFit: "contain", objectPosition: "center bottom", display: "block" }}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2">
            <Image className="w-8 h-8" style={{ color: "rgba(255,255,255,0.2)" }} />
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>Image preview — paste a URL below</p>
          </div>
        )}
        {settings.showFifaBadge && (
          <div className="absolute top-2 right-2 px-2 py-1 rounded-lg text-xs font-black backdrop-blur-sm" style={{ backgroundColor: "rgba(0,0,0,0.6)", border: "1px solid rgba(255,215,0,0.4)", color: "#FFD700" }}>
            ⚽ FIFA WC 2026™ Official Sponsor
          </div>
        )}
      </div>

      <div>
        <Label>Hero Image URL</Label>
        <TextInput
          value={settings.imageUrl}
          onChange={v => { setImageError(false); onChange({ ...settings, imageUrl: v }); }}
          placeholder="https://… or /world-cup-sponsor.jpg"
        />
        <p className="text-xs mt-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>
          Paste any direct image URL. Use /world-cup-sponsor.jpg for the uploaded image.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Hero Badge Text</Label>
          <TextInput value={settings.badge} onChange={v => onChange({ ...settings, badge: v })} placeholder="PROMOTER TRAINING PLATFORM" />
        </div>
        <div>
          <Label>CTA Button Label</Label>
          <TextInput value={settings.ctaLabel} onChange={v => onChange({ ...settings, ctaLabel: v })} placeholder="Quiz IQ" />
        </div>
      </div>

      <div>
        <Label>Subtitle</Label>
        <Textarea value={settings.subtitle} onChange={v => onChange({ ...settings, subtitle: v })} placeholder="Your smart selling partner…" rows={2} />
      </div>

      <div className="flex items-center gap-2 pt-1">
        <button
          onClick={() => onChange({ ...settings, showFifaBadge: !settings.showFifaBadge })}
          className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-xl transition-all"
          style={{
            backgroundColor: settings.showFifaBadge ? "rgba(255,215,0,0.12)" : "rgba(255,255,255,0.06)",
            color: settings.showFifaBadge ? "#FFD700" : "rgba(255,255,255,0.4)",
            border: `1px solid ${settings.showFifaBadge ? "rgba(255,215,0,0.25)" : "rgba(255,255,255,0.08)"}`,
          }}
        >
          ⚽ {settings.showFifaBadge ? "FIFA Badge Visible" : "Show FIFA Badge"}
        </button>
      </div>
    </div>
  );
}

/* ── Tool Card Editor ────────────────────────────────────────────────── */
function ToolCardItem({
  tool, index, total,
  onChange, onDelete,
}: {
  tool: ToolCardSetting;
  index: number;
  total: number;
  onChange: (t: ToolCardSetting) => void;
  onDelete: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border transition-all" style={{ borderColor: tool.enabled ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.05)", backgroundColor: tool.enabled ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)" }}>
      <div className="flex items-center gap-2 p-3">
        <GripVertical className="w-4 h-4 shrink-0" style={{ color: "rgba(255,255,255,0.2)" }} />
        <div className="w-7 h-7 rounded-lg shrink-0" style={{ background: tool.iconBg }} />
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm truncate" style={{ color: tool.enabled ? "#fff" : "rgba(255,255,255,0.35)" }}>{tool.label}</p>
          <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.35)" }}>{tool.desc}</p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button onClick={() => onChange({ ...tool, enabled: !tool.enabled })}
            className="p-1.5 rounded-lg transition-all"
            style={{ backgroundColor: tool.enabled ? "rgba(0,212,184,0.12)" : "rgba(255,255,255,0.06)" }}
            title={tool.enabled ? "Visible — click to hide" : "Hidden — click to show"}
          >
            {tool.enabled
              ? <Eye className="w-3.5 h-3.5" style={{ color: ACCENT }} />
              : <EyeOff className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.3)" }} />}
          </button>
          <button onClick={() => setOpen(o => !o)}
            className="p-1.5 rounded-lg transition-all"
            style={{ backgroundColor: open ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)" }}
          >
            {open ? <ChevronUp className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.5)" }} /> : <Edit3 className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.5)" }} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.18 }} className="overflow-hidden">
            <div className="px-4 pb-4 space-y-3 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <div className="pt-3 grid grid-cols-2 gap-3">
                <div>
                  <Label>Card Label</Label>
                  <TextInput value={tool.label} onChange={v => onChange({ ...tool, label: v })} placeholder="Card title" />
                </div>
                <div>
                  <Label>Icon Gradient</Label>
                  <TextInput value={tool.iconBg} onChange={v => onChange({ ...tool, iconBg: v })} placeholder="linear-gradient(…)" />
                </div>
              </div>
              <div>
                <Label>Description</Label>
                <TextInput value={tool.desc} onChange={v => onChange({ ...tool, desc: v })} placeholder="Short description shown on the card" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const LINK_OPTIONS = [
  { value: "specIQ",     label: "Spec IQ — Product Details" },
  { value: "trainingIQ", label: "Training IQ — Training Material" },
  { value: "quiz",       label: "Quiz IQ — Start Quiz" },
  { value: "compare",    label: "Compare IQ — Competitor Comparison" },
] as const;

const LINK_BADGE: Record<string, { label: string; color: string }> = {
  specIQ:     { label: "Spec IQ",     color: "#00D4B8" },
  trainingIQ: { label: "Training IQ", color: "#8B5CF6" },
  quiz:       { label: "Quiz IQ",     color: "#0EA5E9" },
  compare:    { label: "Compare IQ",  color: "#4F46E5" },
};

/* ── Popular Product Editor ──────────────────────────────────────────── */
function ProductItem({ product, onChange, onDelete, onSave }: { product: PopularProduct; onChange: (p: PopularProduct) => void; onDelete: () => void; onSave: () => void }) {
  const [open, setOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const badge = LINK_BADGE[product.link ?? "specIQ"] ?? LINK_BADGE["specIQ"];

  const handleSaveAndClose = () => {
    onSave();
    setJustSaved(true);
    setTimeout(() => {
      setJustSaved(false);
      setOpen(false);
    }, 900);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setUploadError("File too large — max 3 MB");
      return;
    }
    setUploadError(null);
    setUploading(true);
    try {
      const urlRes = await fetch("/api/storage/uploads/request-url", {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
      });
      if (!urlRes.ok) throw new Error("Could not get upload URL");
      const { uploadURL, objectPath } = await urlRes.json();
      await fetch(uploadURL, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      setImgError(false);
      onChange({ ...product, img: `/api/storage${objectPath}` });
    } catch {
      setUploadError("Upload failed — check your connection and try again");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="rounded-xl border transition-all" style={{ borderColor: open ? "rgba(0,212,184,0.2)" : "rgba(255,255,255,0.08)", backgroundColor: "rgba(255,255,255,0.04)" }}>
      <div className="flex items-center gap-3 p-3">
        <div className="w-12 h-10 rounded-lg overflow-hidden shrink-0 flex items-center justify-center" style={{ backgroundColor: "#091729" }}>
          {product.img && !imgError
            ? <img src={product.img} alt={product.name} className="w-full h-full object-contain p-1" onError={() => setImgError(true)} />
            : <Image className="w-4 h-4" style={{ color: "rgba(255,255,255,0.2)" }} />}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm truncate" style={{ color: "#fff" }}>{product.name}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.4)" }}>{product.sub}</p>
            <span className="text-xs font-bold px-1.5 py-0.5 rounded-md shrink-0"
              style={{ backgroundColor: `${badge.color}20`, color: badge.color, border: `1px solid ${badge.color}40` }}>
              → {badge.label}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setOpen(o => !o)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all"
            style={{ backgroundColor: open ? "rgba(0,212,184,0.12)" : "rgba(255,255,255,0.06)", color: open ? ACCENT : "rgba(255,255,255,0.5)", border: open ? `1px solid rgba(0,212,184,0.25)` : "1px solid transparent" }}>
            {open ? <><ChevronUp className="w-3.5 h-3.5" /> Close</> : <><Edit3 className="w-3.5 h-3.5" /> Edit</>}
          </button>
          <button onClick={onDelete} className="p-1.5 rounded-lg" style={{ backgroundColor: "rgba(239,68,68,0.1)" }}>
            <Trash2 className="w-3.5 h-3.5" style={{ color: "#EF4444" }} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.18 }} className="overflow-hidden">
            <div className="px-4 pb-4 space-y-3 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <div className="pt-3 grid grid-cols-2 gap-3">
                <div>
                  <Label>Product Name</Label>
                  <TextInput value={product.name} onChange={v => onChange({ ...product, name: v })} placeholder="e.g. ULED TV UR9" />
                </div>
                <div>
                  <Label>Subtitle</Label>
                  <TextInput value={product.sub} onChange={v => onChange({ ...product, sub: v })} placeholder="e.g. MiniLED | 144Hz" />
                </div>
              </div>
              <div>
                <Label>Product Image</Label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <div className="flex gap-2 mb-2">
                  <div className="flex-1">
                    <TextInput
                      value={product.img}
                      onChange={v => { setImgError(false); onChange({ ...product, img: v }); }}
                      placeholder="Paste URL, or click Upload →"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold shrink-0 transition-all"
                    style={{
                      backgroundColor: uploading ? "rgba(255,255,255,0.04)" : "rgba(0,212,184,0.1)",
                      color: uploading ? "rgba(255,255,255,0.3)" : ACCENT,
                      border: `1px solid ${uploading ? "rgba(255,255,255,0.06)" : "rgba(0,212,184,0.25)"}`,
                    }}
                  >
                    {uploading
                      ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading…</>
                      : <><Upload className="w-3.5 h-3.5" /> Upload</>}
                  </button>
                </div>
                {uploadError && (
                  <p className="text-xs mb-1.5" style={{ color: "#EF4444" }}>{uploadError}</p>
                )}
                <div className="rounded-xl p-3 space-y-1" style={{ backgroundColor: "rgba(0,212,184,0.05)", border: "1px solid rgba(0,212,184,0.12)" }}>
                  <p className="text-xs font-bold" style={{ color: "rgba(0,212,184,0.8)" }}>Image requirements</p>
                  <ul className="text-xs space-y-0.5" style={{ color: "rgba(255,255,255,0.45)" }}>
                    <li>• <span style={{ color: "rgba(255,255,255,0.7)" }}>Format:</span> JPG, PNG or WebP</li>
                    <li>• <span style={{ color: "rgba(255,255,255,0.7)" }}>Size:</span> Max 3 MB</li>
                    <li>• <span style={{ color: "rgba(255,255,255,0.7)" }}>Dimensions:</span> 400 × 400 px recommended (square crops best on product cards)</li>
                    <li>• <span style={{ color: "rgba(255,255,255,0.7)" }}>Background:</span> Transparent PNG or white works best against the dark UI</li>
                    <li>• Uploaded images are served from cloud storage — they appear on both web and mobile automatically</li>
                  </ul>
                </div>
              </div>
              <div>
                <Label>When clicked — opens</Label>
                <select
                  value={product.link ?? "specIQ"}
                  onChange={e => onChange({ ...product, link: e.target.value as PopularProduct["link"] })}
                  className="w-full px-3 py-2 rounded-xl text-sm"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.88)", outline: "none" }}
                  onFocus={e => { e.currentTarget.style.borderColor = ACCENT; }}
                  onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
                >
                  {LINK_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value} style={{ backgroundColor: "#091729" }}>{opt.label}</option>
                  ))}
                </select>
                <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.3)" }}>
                  Promoters are taken to this section when they tap the product card on the home screen.
                </p>
              </div>
              <div className="pt-1 flex justify-end">
                <button
                  onClick={handleSaveAndClose}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95"
                  style={{ backgroundColor: justSaved ? "#10B981" : ACCENT, color: "#000", minWidth: 110 }}
                >
                  {justSaved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                  {justSaved ? "Saved!" : "Save Product"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Main Tab Component ─────────────────────────────────────────────── */
export default function LandingPageTab() {
  const { settings, save, resetToDefaults } = useLandingSettings();
  const [draft, setDraft] = useState(settings);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setDraft(settings); }, [settings]);

  const handleSave = () => {
    save(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  const handleReset = () => {
    if (!confirm("Reset all landing page settings to defaults? This cannot be undone.")) return;
    resetToDefaults();
    setDraft(settings);
  };

  const updateTool = (index: number, tool: ToolCardSetting) => {
    const next = [...draft.tools];
    next[index] = tool;
    setDraft({ ...draft, tools: next });
  };

  const addProduct = () => {
    const id = `p${Date.now()}`;
    setDraft({ ...draft, popularProducts: [...draft.popularProducts, { id, img: "", name: "New Product", sub: "" }] });
  };

  const updateProduct = (index: number, product: PopularProduct) => {
    const next = [...draft.popularProducts];
    next[index] = product;
    setDraft({ ...draft, popularProducts: next });
  };

  const removeProduct = (index: number) => {
    setDraft({ ...draft, popularProducts: draft.popularProducts.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      {/* Action bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-black text-base" style={{ color: "#fff" }}>Landing Page Editor</h2>
          <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>Edit every section of the home screen. Changes save to the browser.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleReset}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl transition-all"
            style={{ backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button onClick={handleSave}
            className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl transition-all active:scale-95"
            style={{ backgroundColor: saved ? "#10B981" : ACCENT, color: "#000" }}>
            {saved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            {saved ? "Saved!" : "Save Changes"}
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <HeroEditor settings={draft.hero} onChange={h => setDraft({ ...draft, hero: h })} />

      {/* Smart Tools Section */}
      <div className="rounded-2xl p-5 space-y-3" style={{ backgroundColor: CARD_BG, border: CARD_BDR }}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-base">🧰</span>
          <h3 className="font-bold text-sm" style={{ color: "#fff" }}>Smart Tool Cards</h3>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full ml-auto" style={{ backgroundColor: "rgba(0,212,184,0.1)", color: ACCENT }}>
            {draft.tools.filter(t => t.enabled).length}/{draft.tools.length} visible
          </span>
        </div>
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>Toggle visibility, edit labels, and descriptions. The underlying actions are preserved.</p>
        <div className="space-y-2">
          {draft.tools.map((tool, i) => (
            <ToolCardItem
              key={tool.id}
              tool={tool}
              index={i}
              total={draft.tools.length}
              onChange={t => updateTool(i, t)}
              onDelete={() => {}}
            />
          ))}
        </div>
      </div>

      {/* Popular Products Section */}
      <div className="rounded-2xl p-5 space-y-3" style={{ backgroundColor: CARD_BG, border: CARD_BDR }}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-base">🌟</span>
          <h3 className="font-bold text-sm" style={{ color: "#fff" }}>Popular Products</h3>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full ml-auto" style={{ backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.45)" }}>
            {draft.popularProducts.length} products
          </span>
        </div>
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>Edit product names, subtitles and images. Add or remove products to feature on the home screen.</p>
        <div className="space-y-2">
          {draft.popularProducts.map((p, i) => (
            <ProductItem
              key={p.id}
              product={p}
              onChange={prod => updateProduct(i, prod)}
              onDelete={() => removeProduct(i)}
              onSave={handleSave}
            />
          ))}
        </div>
        <button onClick={addProduct}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all"
          style={{ border: `1px dashed rgba(0,212,184,0.3)`, color: ACCENT, backgroundColor: "rgba(0,212,184,0.04)" }}>
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>
    </div>
  );
}
