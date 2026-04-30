import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Trash2, Edit2, Check, X, UserCircle, ShieldCheck, BookOpen, Users, Globe,
  Calendar, Clock, Store, ChevronDown, ChevronUp, GraduationCap,
  Upload, Eye, Zap, UserCheck, Settings, Save,
} from "lucide-react";
import { useAuth, type AuthUser } from "@/context/AuthContext";

const GCC_COUNTRIES = ["UAE", "Oman", "Bahrain", "Qatar", "Kuwait"];
const COUNTRY_FLAGS: Record<string, string> = {
  UAE: "🇦🇪", Qatar: "🇶🇦", Bahrain: "🇧🇭", Kuwait: "🇰🇼", Oman: "🇴🇲",
};

function CountryPicker({ value, onChange, disabled }: { value: string[]; onChange: (v: string[]) => void; disabled?: boolean }) {
  const isGCC = value.includes("GCC");

  function toggleGCC() {
    if (disabled) return;
    onChange(isGCC ? [] : ["GCC"]);
  }

  function toggleCountry(c: string) {
    if (disabled) return;
    if (isGCC) {
      onChange(GCC_COUNTRIES.filter(x => x !== c));
    } else if (value.includes(c)) {
      const next = value.filter(x => x !== c);
      onChange(next);
    } else {
      onChange([...value, c]);
    }
  }

  return (
    <div className="flex flex-wrap gap-1.5 mt-1">
      <button type="button" onClick={toggleGCC}
        className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border transition-all"
        disabled={disabled}
        style={{
          backgroundColor: isGCC ? "rgba(0,212,184,0.15)" : "rgba(255,255,255,0.05)",
          borderColor: isGCC ? "#00D4B8" : "rgba(255,255,255,0.15)",
          color: isGCC ? "#00D4B8" : "rgba(255,255,255,0.5)",
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.5 : 1,
        }}>
        🌍 GCC (All)
      </button>
      {GCC_COUNTRIES.map(c => {
        const active = isGCC || value.includes(c);
        return (
          <button type="button" key={c} onClick={() => toggleCountry(c)}
            disabled={disabled}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all"
            style={{
              backgroundColor: active ? "rgba(0,174,240,0.15)" : "rgba(255,255,255,0.04)",
              borderColor: active ? "rgba(0,174,240,0.5)" : "rgba(255,255,255,0.1)",
              color: active ? "#00AEF0" : "rgba(255,255,255,0.45)",
              cursor: disabled ? "not-allowed" : "pointer",
              opacity: disabled ? 0.5 : 1,
            }}>
            {COUNTRY_FLAGS[c]} {c}
          </button>
        );
      })}
    </div>
  );
}

function countryLabel(countries: string[] | undefined, country: string): string {
  const list = countries && countries.length > 0 ? countries : (country ? [country] : []);
  if (!list.length) return "—";
  if (list.includes("GCC") || list.includes("all")) return "GCC";
  if (list.length > 2) return `${list.slice(0, 2).join(", ")} +${list.length - 2}`;
  return list.join(", ");
}

type Role = "manager" | "trainer" | "promoter";
type EditableRole = "promoter" | "trainer" | "manager" | "developer_admin";

interface UserRow extends AuthUser {
  createdBy: string;
  createdAt: string;
  lastLoginAt?: string;
  description?: string;
  store?: string;
  permissions: string[];
}

const ROLE_META: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  developer_admin: { label: "Dev Admin",  color: "#7C3AED", bg: "#F5F3FF", icon: <ShieldCheck className="w-3.5 h-3.5" /> },
  manager:         { label: "Manager",    color: "#00AEF0", bg: "#EFF8FF", icon: <ShieldCheck className="w-3.5 h-3.5" /> },
  trainer:         { label: "Trainer",    color: "#0077B6", bg: "#EFF8FF", icon: <BookOpen    className="w-3.5 h-3.5" /> },
  promoter:        { label: "Promoter",   color: "#00D4B8", bg: "#F0FAFF", icon: <Users       className="w-3.5 h-3.5" /> },
};

const STATUS_META: Record<string, { label: string; color: string; bg: string }> = {
  approved: { label: "Approved", color: "#4ADE80", bg: "rgba(74,222,128,0.12)" },
  pending:  { label: "Pending",  color: "#FBBF24", bg: "rgba(251,191,36,0.12)" },
  rejected: { label: "Rejected", color: "#FCA5A5", bg: "rgba(239,68,68,0.12)" },
};

interface PermDef { key: string; label: string; Icon: React.ElementType }

const ALL_PERMISSIONS: PermDef[] = [
  { key: "upload_content",    label: "Upload content",    Icon: Upload    },
  { key: "delete_content",    label: "Delete content",    Icon: Trash2    },
  { key: "view_content",      label: "View content",      Icon: Eye       },
  { key: "manage_promoters",  label: "Manage promoters",  Icon: Users     },
  { key: "approve_signups",   label: "Approve sign-ups",  Icon: UserCheck },
  { key: "full_admin_panel",  label: "Full admin panel",  Icon: Settings  },
  { key: "take_quizzes",      label: "Take quizzes",      Icon: Zap       },
];

interface CreateForm { name: string; email: string; password: string; role: Role; countries: string[]; }
interface EditState  { name: string; active: boolean; role: EditableRole; countries: string[]; }

const INPUT_STYLE = {
  backgroundColor: "rgba(255,255,255,0.06)",
  borderColor: "rgba(255,255,255,0.12)",
};

function fmtDate(d?: string | null) {
  if (!d) return "—";
  const dt = new Date(d);
  return dt.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function fmtDateTime(d?: string | null) {
  if (!d) return "Never";
  const dt = new Date(d);
  const now = Date.now();
  const diff = Math.floor((now - dt.getTime()) / 1000);
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)}d ago`;
  return dt.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default function UserManagementPage() {
  const { user: me, token } = useAuth();
  const isDevAdmin   = me?.role === "developer_admin";
  const isManager    = me?.role === "manager";
  const isAdmin      = isDevAdmin || isManager;

  const [users, setUsers]           = useState<UserRow[]>([]);
  const [loading, setLoading]       = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<CreateForm>({
    name: "", email: "", password: "",
    role: "promoter",
    countries: me?.countries?.length ? me.countries : ["UAE"],
  });
  const [createErr, setCreateErr]   = useState("");
  const [saving, setSaving]         = useState(false);
  const [editId, setEditId]         = useState<number | null>(null);
  const [editState, setEditState]   = useState<EditState>({ name: "", active: true, role: "promoter", countries: ["UAE"] });
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [quickRoleBusy, setQuickRoleBusy] = useState<number | null>(null);
  const [filterRole, setFilterRole] = useState<"all" | "trainer" | "promoter" | "manager">("all");

  // Per-user pending permission changes (key = userId, value = array of granted perms)
  const [permDrafts, setPermDrafts]   = useState<Record<number, string[]>>({});
  const [permSaving, setPermSaving]   = useState<number | null>(null);
  const [permSaved, setPermSaved]     = useState<number | null>(null);

  const authHeaders = useCallback(() => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  }), [token]);

  const load = useCallback(async () => {
    setLoading(true);
    const r = await fetch("/api/users", { headers: authHeaders() });
    if (r.ok) {
      const data: UserRow[] = await r.json();
      setUsers(data);
    }
    setLoading(false);
  }, [authHeaders]);

  useEffect(() => { load(); }, [load]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (form.countries.length === 0) { setCreateErr("Please select at least one country"); return; }
    setSaving(true); setCreateErr("");
    const r = await fetch("/api/users", {
      method: "POST", headers: authHeaders(),
      body: JSON.stringify({ ...form, country: form.countries[0] }),
    });
    const data = await r.json();
    setSaving(false);
    if (!r.ok) { setCreateErr(data.error || "Failed to create"); return; }
    setShowCreate(false);
    setForm({ name: "", email: "", password: "", role: "promoter", countries: me?.countries?.length ? me.countries : ["UAE"] });
    await load();
  }

  function startEdit(u: UserRow) {
    setEditId(u.id);
    const uc = (u as UserRow & { countries?: string[] }).countries;
    const resolvedCountries = uc && uc.length > 0 ? uc : (u.country && u.country !== "all" ? [u.country] : ["UAE"]);
    setEditState({ name: u.name, active: u.active, role: u.role as EditableRole, countries: resolvedCountries });
  }

  async function handleSaveEdit(id: number) {
    const payload: Record<string, unknown> = { name: editState.name, active: editState.active };
    if (isAdmin) {
      payload.role = editState.role;
      payload.countries = editState.countries;
      payload.country = editState.countries[0] ?? "UAE";
    }
    await fetch(`/api/users/${id}`, { method: "PUT", headers: authHeaders(), body: JSON.stringify(payload) });
    setEditId(null);
    await load();
  }

  async function handleDelete(id: number, name: string) {
    if (!confirm(`Delete account for ${name}? This cannot be undone.`)) return;
    await fetch(`/api/users/${id}`, { method: "DELETE", headers: authHeaders() });
    await load();
  }

  async function quickGrantRole(u: UserRow, newRole: "trainer" | "promoter") {
    setQuickRoleBusy(u.id);
    await fetch(`/api/users/${u.id}`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({ role: newRole, country: u.country }),
    });
    setQuickRoleBusy(null);
    await load();
  }

  // Get the working draft for a user (falls back to saved permissions from DB)
  function getDraft(u: UserRow): string[] {
    return permDrafts[u.id] ?? u.permissions ?? [];
  }

  function togglePerm(userId: number, key: string, current: string[]) {
    const next = current.includes(key)
      ? current.filter(p => p !== key)
      : [...current, key];
    setPermDrafts(d => ({ ...d, [userId]: next }));
  }

  async function savePermissions(userId: number, perms: string[]) {
    setPermSaving(userId);
    await fetch(`/api/users/${userId}`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({ permissions: perms }),
    });
    setPermSaving(null);
    setPermSaved(userId);
    // Clear the draft — it's now saved
    setPermDrafts(d => { const n = { ...d }; delete n[userId]; return n; });
    setTimeout(() => setPermSaved(null), 2000);
    await load();
  }

  const availableRoles: Role[] = isDevAdmin
    ? ["manager", "trainer", "promoter"]
    : isManager
      ? ["trainer", "promoter"]
      : ["promoter"];

  const displayedUsers = filterRole === "all"
    ? users
    : users.filter(u => u.role === filterRole);

  const counts = {
    all:      users.length,
    trainer:  users.filter(u => u.role === "trainer").length,
    promoter: users.filter(u => u.role === "promoter").length,
    manager:  users.filter(u => u.role === "manager" || u.role === "developer_admin").length,
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-black text-2xl text-white">Registered Users</h2>
          <p className="text-sm mt-0.5" style={{ color: "#94A3B8" }}>
            {isAdmin ? "All countries · All roles" : `${me?.country} · Promoters only`}
          </p>
        </div>
        <button
          onClick={() => setShowCreate(v => !v)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90"
          style={{ backgroundColor: "#00AEF0" }}
        >
          <Plus className="w-4 h-4" />
          {showCreate ? "Cancel" : "New User"}
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-2 mb-5">
        {(["all", "trainer", "promoter", "manager"] as const).map(r => (
          <button
            key={r}
            onClick={() => setFilterRole(r)}
            className="rounded-xl p-3 text-left transition-all border"
            style={{
              backgroundColor: filterRole === r ? "rgba(0,212,184,0.1)" : "rgba(255,255,255,0.03)",
              borderColor: filterRole === r ? "rgba(0,212,184,0.4)" : "rgba(255,255,255,0.08)",
            }}
          >
            <div className="text-xl font-black text-white">{counts[r]}</div>
            <div className="text-xs font-semibold capitalize mt-0.5" style={{ color: filterRole === r ? "#00D4B8" : "#64748B" }}>
              {r === "all" ? "Total" : r === "manager" ? "Admins" : r + "s"}
            </div>
          </button>
        ))}
      </div>

      {/* Create form */}
      <AnimatePresence>
        {showCreate && (
          <motion.form onSubmit={handleCreate}
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="mb-5 rounded-2xl border p-5 overflow-hidden"
            style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)" }}>
            <h3 className="font-bold text-white mb-4">Create Account</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {([
                { label: "Full Name", key: "name"     as const, type: "text",     placeholder: "Ahmed Al-Rashidi" },
                { label: "Email",     key: "email"    as const, type: "email",    placeholder: "ahmed@store.ae" },
                { label: "Password",  key: "password" as const, type: "password", placeholder: "Min. 8 characters" },
              ] as const).map(f => (
                <div key={f.key}>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "#94A3B8" }}>{f.label}</label>
                  <input required type={f.type} placeholder={f.placeholder}
                    value={form[f.key]} onChange={e => setForm(v => ({ ...v, [f.key]: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg text-sm text-white border outline-none"
                    style={INPUT_STYLE} />
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: "#94A3B8" }}>Role</label>
                <select required value={form.role} onChange={e => setForm(v => ({ ...v, role: e.target.value as Role }))}
                  className="w-full px-3 py-2 rounded-lg text-sm text-white border outline-none"
                  style={INPUT_STYLE}>
                  {availableRoles.map(r => (
                    <option key={r} value={r} style={{ backgroundColor: "#1A3050" }}>{ROLE_META[r]?.label}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1" style={{ color: "#94A3B8" }}>Country Access</label>
                <CountryPicker
                  value={form.countries}
                  onChange={v => setForm(f => ({ ...f, countries: v }))}
                  disabled={!isAdmin}
                />
              </div>
            </div>
            {createErr && <p className="mt-3 text-xs font-semibold" style={{ color: "#FCA5A5" }}>{createErr}</p>}
            <button type="submit" disabled={saving}
              className="mt-4 px-5 py-2 rounded-xl text-sm font-bold text-white disabled:opacity-50 transition-all hover:opacity-90"
              style={{ backgroundColor: "#00AEF0" }}>
              {saving ? "Creating…" : "Create Account"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Users list */}
      {loading ? (
        <div className="text-center py-16" style={{ color: "#64748B" }}>Loading users…</div>
      ) : displayedUsers.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border-2 border-dashed" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <UserCircle className="w-12 h-12 mx-auto mb-3" style={{ color: "#334155" }} />
          <p className="font-bold text-white">No users found</p>
        </div>
      ) : (
        <div className="space-y-2">
          {displayedUsers.map(u => {
            const rm        = ROLE_META[u.role] || ROLE_META.promoter!;
            const sm        = STATUS_META[u.status] || STATUS_META.approved!;
            const isEditing = editId === u.id;
            const isSelf    = u.id === me?.id;
            const isExpanded = expandedId === u.id;
            const canEdit   = u.role !== "developer_admin" && !(isManager && u.role === "manager");
            const draft     = getDraft(u);
            const hasDraftChanges = permDrafts[u.id] !== undefined;

            return (
              <motion.div key={u.id} layout
                className="rounded-xl border overflow-hidden"
                style={{
                  backgroundColor: "rgba(255,255,255,0.03)",
                  borderColor: isSelf ? "rgba(0,212,184,0.25)" : "rgba(255,255,255,0.08)",
                }}>

                {/* Main row */}
                <div className="flex items-center gap-3 px-4 py-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-black shrink-0"
                    style={{ backgroundColor: rm.bg + "33", color: rm.color }}>
                    {u.name[0]?.toUpperCase()}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-white">{u.name}</span>
                      {isSelf && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                          style={{ backgroundColor: "rgba(0,212,184,0.15)", color: "#00D4B8" }}>You</span>
                      )}
                      {!u.active && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                          style={{ backgroundColor: "rgba(239,68,68,0.15)", color: "#FCA5A5" }}>Inactive</span>
                      )}
                    </div>
                    <p className="text-xs truncate mt-0.5" style={{ color: "#64748B" }}>{u.email}</p>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 shrink-0">
                    <span className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: rm.bg + "22", color: rm.color }}>
                      {rm.icon}{rm.label}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: sm.bg, color: sm.color }}>
                      {sm.label}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: "rgba(255,255,255,0.05)", color: "#94A3B8" }}>
                      <Globe className="w-3 h-3" />
                      {countryLabel((u as UserRow & { countries?: string[] }).countries, u.country)}
                    </span>
                  </div>

                  {isAdmin && canEdit && !isSelf && (u.role === "promoter" || u.role === "trainer") && (
                    <button
                      disabled={quickRoleBusy === u.id}
                      onClick={() => quickGrantRole(u, u.role === "promoter" ? "trainer" : "promoter")}
                      title={u.role === "promoter" ? "Grant Trainer Access" : "Revert to Promoter"}
                      className="flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-lg border transition-all shrink-0 disabled:opacity-50"
                      style={u.role === "promoter"
                        ? { color: "#60A5FA", borderColor: "rgba(96,165,250,0.3)", backgroundColor: "rgba(96,165,250,0.08)" }
                        : { color: "#94A3B8", borderColor: "rgba(255,255,255,0.1)", backgroundColor: "rgba(255,255,255,0.04)" }}
                    >
                      <GraduationCap className="w-3.5 h-3.5" />
                      {quickRoleBusy === u.id ? "…" : u.role === "promoter" ? "Make Trainer" : "Make Promoter"}
                    </button>
                  )}

                  {/* Action buttons — expand always visible */}
                  <div className="flex items-center gap-1 shrink-0">
                    {isEditing ? (
                      <>
                        <button onClick={() => handleSaveEdit(u.id)}
                          className="p-1.5 rounded-lg transition-colors hover:bg-green-500/10">
                          <Check className="w-4 h-4" style={{ color: "#4ADE80" }} />
                        </button>
                        <button onClick={() => setEditId(null)}
                          className="p-1.5 rounded-lg transition-colors hover:bg-red-500/10">
                          <X className="w-4 h-4" style={{ color: "#FCA5A5" }} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : u.id)}
                          className="p-1.5 rounded-lg transition-colors hover:bg-white/5"
                          title="View permissions & details"
                        >
                          {isExpanded
                            ? <ChevronUp   className="w-4 h-4" style={{ color: "#00D4B8" }} />
                            : <ChevronDown className="w-4 h-4" style={{ color: "#64748B" }} />}
                        </button>
                        {canEdit && (
                          <>
                            <button onClick={() => startEdit(u)}
                              className="p-1.5 rounded-lg transition-colors hover:bg-white/5">
                              <Edit2 className="w-4 h-4" style={{ color: "#64748B" }} />
                            </button>
                            {!isSelf && (
                              <button onClick={() => handleDelete(u.id, u.name)}
                                className="p-1.5 rounded-lg transition-colors hover:bg-red-500/10">
                                <Trash2 className="w-4 h-4" style={{ color: "#64748B" }} />
                              </button>
                            )}
                          </>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Expanded detail + permissions panel */}
                <AnimatePresence>
                  {isExpanded && !isEditing && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="px-4 pb-5 overflow-hidden"
                      style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>

                      {/* Meta info */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
                        {u.description && (
                          <div>
                            <p className="text-xs font-semibold mb-1 flex items-center gap-1" style={{ color: "#64748B" }}>
                              <UserCircle className="w-3 h-3" /> Registered As
                            </p>
                            <p className="text-xs font-bold text-white">{u.description}</p>
                          </div>
                        )}
                        {u.store && (
                          <div>
                            <p className="text-xs font-semibold mb-1 flex items-center gap-1" style={{ color: "#64748B" }}>
                              <Store className="w-3 h-3" /> Store
                            </p>
                            <p className="text-xs font-bold text-white">{u.store}</p>
                          </div>
                        )}
                        <div>
                          <p className="text-xs font-semibold mb-1 flex items-center gap-1" style={{ color: "#64748B" }}>
                            <Calendar className="w-3 h-3" /> Registered
                          </p>
                          <p className="text-xs font-bold text-white">{fmtDate(u.createdAt)}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold mb-1 flex items-center gap-1" style={{ color: "#64748B" }}>
                            <Clock className="w-3 h-3" /> Last Login
                          </p>
                          <p className="text-xs font-bold text-white">{fmtDateTime(u.lastLoginAt)}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold mb-1" style={{ color: "#64748B" }}>Created By</p>
                          <p className="text-xs font-bold text-white">
                            {u.createdBy === "self-registration" ? "Self-registered" : u.createdBy}
                          </p>
                        </div>
                      </div>

                      {/* Permissions section */}
                      <div className="mt-4 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-xs font-bold flex items-center gap-1.5" style={{ color: "#94A3B8" }}>
                            <ShieldCheck className="w-3.5 h-3.5" style={{ color: rm.color }} />
                            Access Permissions
                            {hasDraftChanges && (
                              <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                                style={{ backgroundColor: "rgba(251,191,36,0.15)", color: "#FBBF24" }}>
                                Unsaved changes
                              </span>
                            )}
                          </p>
                          {isAdmin && !isSelf && (
                            <button
                              disabled={permSaving === u.id || !hasDraftChanges}
                              onClick={() => savePermissions(u.id, draft)}
                              className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-all disabled:opacity-40"
                              style={permSaved === u.id
                                ? { backgroundColor: "rgba(74,222,128,0.15)", color: "#4ADE80", border: "1px solid rgba(74,222,128,0.3)" }
                                : { backgroundColor: hasDraftChanges ? "rgba(0,212,184,0.15)" : "rgba(255,255,255,0.05)", color: hasDraftChanges ? "#00D4B8" : "#64748B", border: `1px solid ${hasDraftChanges ? "rgba(0,212,184,0.3)" : "rgba(255,255,255,0.08)"}` }
                              }
                            >
                              <Save className="w-3 h-3" />
                              {permSaving === u.id ? "Saving…" : permSaved === u.id ? "Saved!" : "Save"}
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {ALL_PERMISSIONS.map(({ key, label, Icon }) => {
                            const granted = draft.includes(key);
                            const canToggle = isAdmin && !isSelf;
                            return (
                              <button
                                key={key}
                                type="button"
                                disabled={!canToggle}
                                onClick={() => canToggle && togglePerm(u.id, key, draft)}
                                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all"
                                style={{
                                  backgroundColor: granted ? "rgba(0,212,184,0.08)" : "rgba(255,255,255,0.03)",
                                  border: `1px solid ${granted ? "rgba(0,212,184,0.25)" : "rgba(255,255,255,0.07)"}`,
                                  cursor: canToggle ? "pointer" : "default",
                                  opacity: canToggle || granted ? 1 : 0.6,
                                }}
                              >
                                {/* Custom checkbox */}
                                <span
                                  className="w-4 h-4 rounded flex items-center justify-center shrink-0 transition-all"
                                  style={{
                                    backgroundColor: granted ? "#00D4B8" : "rgba(255,255,255,0.06)",
                                    border: `1.5px solid ${granted ? "#00D4B8" : "rgba(255,255,255,0.2)"}`,
                                  }}
                                >
                                  {granted && <Check className="w-2.5 h-2.5 text-black" strokeWidth={3} />}
                                </span>
                                <Icon
                                  className="w-3.5 h-3.5 shrink-0"
                                  style={{ color: granted ? "#00D4B8" : "#64748B" }}
                                />
                                <span
                                  className="text-xs font-semibold"
                                  style={{ color: granted ? "#ffffff" : "#64748B" }}
                                >
                                  {label}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {!isAdmin && (
                          <p className="mt-2 text-xs" style={{ color: "#475569" }}>
                            Only admins can modify permissions.
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Edit panel */}
                <AnimatePresence>
                  {isEditing && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="px-4 pb-4 overflow-hidden"
                      style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                        <div>
                          <label className="block text-xs font-semibold mb-1" style={{ color: "#94A3B8" }}>Full Name</label>
                          <input value={editState.name} onChange={e => setEditState(s => ({ ...s, name: e.target.value }))}
                            className="w-full px-3 py-2 rounded-lg text-sm text-white border outline-none"
                            style={INPUT_STYLE} />
                        </div>

                        {isAdmin && (
                          <div>
                            <label className="block text-xs font-semibold mb-1" style={{ color: "#94A3B8" }}>Role</label>
                            <select value={editState.role}
                              onChange={e => setEditState(s => ({ ...s, role: e.target.value as EditableRole }))}
                              className="w-full px-3 py-2 rounded-lg text-sm text-white border outline-none"
                              style={INPUT_STYLE}>
                              <option value="promoter" style={{ backgroundColor: "#1A3050" }}>Promoter</option>
                              <option value="trainer"  style={{ backgroundColor: "#1A3050" }}>Trainer</option>
                              {isDevAdmin && (
                                <option value="manager" style={{ backgroundColor: "#1A3050" }}>Manager</option>
                              )}
                            </select>
                          </div>
                        )}

                        {isAdmin && (
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold mb-1" style={{ color: "#94A3B8" }}>Country Access</label>
                            <CountryPicker
                              value={editState.countries}
                              onChange={v => setEditState(s => ({ ...s, countries: v }))}
                            />
                          </div>
                        )}

                        <div className="flex items-center gap-3 pt-1">
                          <label className="text-xs font-semibold" style={{ color: "#94A3B8" }}>Active</label>
                          <button type="button"
                            onClick={() => setEditState(s => ({ ...s, active: !s.active }))}
                            className="relative w-10 h-5 rounded-full transition-colors"
                            style={{ backgroundColor: editState.active ? "#00D4B8" : "rgba(255,255,255,0.12)" }}>
                            <span className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow"
                              style={{ transform: editState.active ? "translateX(20px)" : "translateX(0)" }} />
                          </button>
                          <span className="text-xs" style={{ color: editState.active ? "#00D4B8" : "#64748B" }}>
                            {editState.active ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
