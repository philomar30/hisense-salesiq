import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Edit2, Check, X, UserCircle, ShieldCheck, BookOpen, Users, Globe } from "lucide-react";
import { useAuth, type AuthUser } from "@/context/AuthContext";

const GCC_COUNTRIES = ["UAE", "Oman", "Bahrain", "Qatar", "Kuwait"];
const ALL_OPTION = "all";

type Role = "trainer" | "promoter";

interface UserRow extends AuthUser { createdBy: string; createdAt: string; lastLoginAt?: string; }

const ROLE_META: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  developer_admin: { label: "Dev Admin",  color: "#7C3AED", bg: "#F5F3FF", icon: <ShieldCheck className="w-3.5 h-3.5" /> },
  trainer:         { label: "Trainer",    color: "#0077B6", bg: "#EFF8FF", icon: <BookOpen    className="w-3.5 h-3.5" /> },
  promoter:        { label: "Promoter",   color: "#00AEF0", bg: "#F0FAFF", icon: <Users       className="w-3.5 h-3.5" /> },
};

interface CreateForm { name: string; email: string; password: string; role: Role; country: string; }

export default function UserManagementPage() {
  const { user: me, token } = useAuth();
  const [users, setUsers]     = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<CreateForm>({ name: "", email: "", password: "", role: "promoter", country: me?.country === "all" ? "UAE" : (me?.country ?? "UAE") });
  const [createErr, setCreateErr] = useState("");
  const [saving, setSaving] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editActive, setEditActive] = useState(true);

  const authHeaders = useCallback(() => ({ "Content-Type": "application/json", Authorization: `Bearer ${token}` }), [token]);

  const load = useCallback(async () => {
    setLoading(true);
    const r = await fetch("/api/users", { headers: authHeaders() });
    if (r.ok) setUsers(await r.json());
    setLoading(false);
  }, [authHeaders]);

  useEffect(() => { load(); }, [load]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setCreateErr("");
    const r = await fetch("/api/users", { method: "POST", headers: authHeaders(), body: JSON.stringify(form) });
    const data = await r.json();
    setSaving(false);
    if (!r.ok) { setCreateErr(data.error || "Failed to create"); return; }
    setShowCreate(false);
    setForm({ name: "", email: "", password: "", role: "promoter", country: me?.country === "all" ? "UAE" : (me?.country ?? "UAE") });
    await load();
  }

  async function handleSaveEdit(id: number) {
    await fetch(`/api/users/${id}`, { method: "PUT", headers: authHeaders(), body: JSON.stringify({ name: editName, active: editActive }) });
    setEditId(null);
    await load();
  }

  async function handleDelete(id: number, name: string) {
    if (!confirm(`Delete account for ${name}?`)) return;
    await fetch(`/api/users/${id}`, { method: "DELETE", headers: authHeaders() });
    await load();
  }

  const canCreateRole = (role: string): boolean => {
    if (me?.role === "developer_admin") return true;
    return role === "promoter";
  };

  const availableRoles: Role[] = me?.role === "developer_admin" ? ["trainer", "promoter"] : ["promoter"];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-black text-2xl text-white">User Management</h2>
          <p className="text-sm mt-0.5" style={{ color: "#94A3B8" }}>
            {me?.role === "developer_admin" ? "All countries · All roles" : `${me?.country} · Promoters only`}
          </p>
        </div>
        <button onClick={() => setShowCreate(v => !v)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90"
          style={{ backgroundColor: "#00AEF0" }}>
          <Plus className="w-4 h-4" />
          {showCreate ? "Cancel" : "New User"}
        </button>
      </div>

      {/* Create form */}
      <AnimatePresence>
        {showCreate && (
          <motion.form onSubmit={handleCreate} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="mb-6 rounded-2xl border p-5 overflow-hidden"
            style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)" }}>
            <h3 className="font-bold text-white mb-4">Create Account</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: "Full Name", key: "name" as const, type: "text", placeholder: "Ahmed Al-Rashidi" },
                { label: "Email",     key: "email" as const, type: "email", placeholder: "ahmed@store.ae" },
                { label: "Password",  key: "password" as const, type: "password", placeholder: "Min. 8 characters" },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "#94A3B8" }}>{f.label}</label>
                  <input required type={f.type} placeholder={f.placeholder}
                    value={form[f.key]} onChange={e => setForm(v => ({ ...v, [f.key]: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg text-sm text-white border outline-none"
                    style={{ backgroundColor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.12)" }}
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: "#94A3B8" }}>Role</label>
                <select required value={form.role} onChange={e => setForm(v => ({ ...v, role: e.target.value as Role }))}
                  className="w-full px-3 py-2 rounded-lg text-sm text-white border outline-none"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.12)" }}>
                  {availableRoles.map(r => <option key={r} value={r} style={{ backgroundColor: "#1E293B" }}>{ROLE_META[r]?.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: "#94A3B8" }}>Country</label>
                <select required value={form.country}
                  onChange={e => setForm(v => ({ ...v, country: e.target.value }))}
                  disabled={me?.role !== "developer_admin"}
                  className="w-full px-3 py-2 rounded-lg text-sm text-white border outline-none"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.12)" }}>
                  {me?.role === "developer_admin" && canCreateRole("trainer") && form.role === "trainer"
                    ? [ALL_OPTION, ...GCC_COUNTRIES].map(c => <option key={c} value={c} style={{ backgroundColor: "#1E293B" }}>{c === "all" ? "All Countries" : c}</option>)
                    : GCC_COUNTRIES.map(c => <option key={c} value={c} style={{ backgroundColor: "#1E293B" }}>{c}</option>)
                  }
                </select>
              </div>
            </div>
            {createErr && <p className="mt-3 text-xs font-semibold" style={{ color: "#FCA5A5" }}>{createErr}</p>}
            <button type="submit" disabled={saving}
              className="mt-4 px-5 py-2 rounded-xl text-sm font-bold text-white disabled:opacity-50"
              style={{ backgroundColor: "#00AEF0" }}>
              {saving ? "Creating…" : "Create Account"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Users list */}
      {loading ? (
        <div className="text-center py-16" style={{ color: "#64748B" }}>Loading users…</div>
      ) : users.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border-2 border-dashed" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <UserCircle className="w-12 h-12 mx-auto mb-3" style={{ color: "#334155" }} />
          <p className="font-bold text-white">No users yet</p>
          <p className="text-sm mt-1" style={{ color: "#64748B" }}>Create your first account above</p>
        </div>
      ) : (
        <div className="space-y-2">
          {users.map(u => {
            const rm = ROLE_META[u.role] || ROLE_META.promoter;
            const isEditing = editId === u.id;
            return (
              <motion.div key={u.id} layout
                className="flex items-center gap-3 px-4 py-3 rounded-xl border"
                style={{ backgroundColor: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.08)" }}>
                {/* Avatar */}
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-black shrink-0"
                  style={{ backgroundColor: rm.bg + "33", color: rm.color }}>
                  {u.name[0]?.toUpperCase()}
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  {isEditing ? (
                    <div className="flex items-center gap-2">
                      <input value={editName} onChange={e => setEditName(e.target.value)}
                        className="px-2 py-1 rounded text-sm text-white border outline-none flex-1"
                        style={{ backgroundColor: "rgba(255,255,255,0.08)", borderColor: "#00AEF0" }} />
                      <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer" style={{ color: "#94A3B8" }}>
                        <input type="checkbox" checked={editActive} onChange={e => setEditActive(e.target.checked)} />
                        Active
                      </label>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-white">{u.name}</span>
                      {!u.active && <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ backgroundColor: "#FEF2F2", color: "#B91C1C" }}>Inactive</span>}
                    </div>
                  )}
                  <p className="text-xs truncate mt-0.5" style={{ color: "#64748B" }}>{u.email}</p>
                </div>
                {/* Badges */}
                <div className="hidden sm:flex items-center gap-2 shrink-0">
                  <span className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: rm.bg + "22", color: rm.color }}>{rm.icon}{rm.label}</span>
                  <span className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: "rgba(255,255,255,0.05)", color: "#94A3B8" }}>
                    <Globe className="w-3 h-3" />{u.country === "all" ? "All" : u.country}
                  </span>
                </div>
                {/* Actions */}
                {u.role !== "developer_admin" && (
                  <div className="flex items-center gap-1 shrink-0">
                    {isEditing ? (
                      <>
                        <button onClick={() => handleSaveEdit(u.id)} className="p-1.5 rounded-lg transition-colors hover:bg-green-500/10">
                          <Check className="w-4 h-4" style={{ color: "#4ADE80" }} />
                        </button>
                        <button onClick={() => setEditId(null)} className="p-1.5 rounded-lg transition-colors hover:bg-red-500/10">
                          <X className="w-4 h-4" style={{ color: "#FCA5A5" }} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => { setEditId(u.id); setEditName(u.name); setEditActive(u.active); }}
                          className="p-1.5 rounded-lg transition-colors hover:bg-white/5">
                          <Edit2 className="w-4 h-4" style={{ color: "#64748B" }} />
                        </button>
                        <button onClick={() => handleDelete(u.id, u.name)}
                          className="p-1.5 rounded-lg transition-colors hover:bg-red-500/10">
                          <Trash2 className="w-4 h-4" style={{ color: "#64748B" }} />
                        </button>
                      </>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
