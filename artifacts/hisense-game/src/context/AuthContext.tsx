import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

export type UserRole = "developer_admin" | "manager" | "trainer" | "promoter";

export interface AuthUser {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  country: string;
  countries: string[];
  store?: string;
  active: boolean;
  status: string;
  division?: string | null;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
}

interface RegisterData {
  email: string;
  password: string;
  name: string;
  country: string;
  store?: string;
  description?: string;
  division?: string;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<{ error?: string; pendingApproval?: boolean }>;
  register: (data: RegisterData) => Promise<{ error?: string; success?: boolean }>;
  logout: () => void;
  isRole: (...roles: UserRole[]) => boolean;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const TOKEN_KEY = "hq_auth_token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, token: null, loading: true });

  useEffect(() => {
    const stored = localStorage.getItem(TOKEN_KEY);
    if (!stored) { setState(s => ({ ...s, loading: false })); return; }
    fetch("/api/auth/me", { headers: { Authorization: `Bearer ${stored}` } })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => setState({ user: data.user, token: stored, loading: false }))
      .catch(() => { localStorage.removeItem(TOKEN_KEY); setState(s => ({ ...s, loading: false })); });
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const r = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await r.json();
    if (!r.ok) {
      if (data.error === "pending_approval") return { error: data.message, pendingApproval: true };
      return { error: data.error || data.message || "Login failed" };
    }
    localStorage.setItem(TOKEN_KEY, data.token);
    setState({ user: data.user, token: data.token, loading: false });
    return {};
  }, []);

  const register = useCallback(async (data: RegisterData) => {
    const r = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await r.json();
    if (!r.ok) return { error: json.error || "Registration failed" };
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setState({ user: null, token: null, loading: false });
    fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
  }, []);

  const isRole = useCallback((...roles: UserRole[]) => {
    return !!state.user && roles.includes(state.user.role);
  }, [state.user]);

  const refreshUser = useCallback(async () => {
    const stored = localStorage.getItem(TOKEN_KEY);
    if (!stored) return;
    const r = await fetch("/api/auth/me", { headers: { Authorization: `Bearer ${stored}` } });
    if (r.ok) {
      const data = await r.json();
      setState(s => ({ ...s, user: data.user, token: stored }));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, isRole, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
