import { useState, useEffect, useCallback } from "react";

export interface ToolCardSetting {
  id: string;
  label: string;
  desc: string;
  enabled: boolean;
  iconBg: string;
}

export interface PopularProduct {
  id: string;
  /** Optional: SpecIQ admin product ID (pureview, pureflat, washer-1i, etc.) used to fetch the admin-uploaded image */
  productId?: string;
  img: string;
  name: string;
  sub: string;
  link?: "specIQ" | "trainingIQ" | "quiz" | "compare";
}

export interface HeroSettings {
  imageUrl: string;
  title: string;
  subtitle: string;
  badge: string;
  ctaLabel: string;
  showFifaBadge: boolean;
}

export interface LandingSettings {
  hero: HeroSettings;
  tools: ToolCardSetting[];
  popularProducts: PopularProduct[];
}

const SETTING_KEY = "landing";
const TOKEN_KEY = "hq_auth_token";

export const DEFAULT_SETTINGS: LandingSettings = {
  hero: {
    imageUrl: "/world-cup-sponsor.jpg",
    title: "Welcome to\nHisense SalesIQ",
    subtitle: "Your smart selling partner for every product, every customer, every time.",
    badge: "PROMOTER TRAINING PLATFORM",
    ctaLabel: "Quiz IQ",
    showFifaBadge: true,
  },
  tools: [
    { id: "product",    label: "Spec IQ",       desc: "Explore features, benefits and technologies.", enabled: true, iconBg: "linear-gradient(135deg, #00D4B8, #009E8A)" },
    { id: "compare",    label: "Compare IQ",     desc: "Compare Hisense with competitors.",            enabled: true, iconBg: "linear-gradient(135deg, #4F46E5, #7C3AED)" },
    { id: "pitch",      label: "Quiz IQ",        desc: "Ready-to-use selling points.",                 enabled: true, iconBg: "linear-gradient(135deg, #0EA5E9, #0284C7)" },
    { id: "training",   label: "Training IQ",    desc: "Training materials, guides and videos.",       enabled: true, iconBg: "linear-gradient(135deg, #6366F1, #8B5CF6)" },
    { id: "objection",  label: "Objection IQ",   desc: "Handle customer objections with ease.",        enabled: true, iconBg: "linear-gradient(135deg, #F59E0B, #D97706)" },
    { id: "quick",      label: "Quick IQ",       desc: "Quick answers to common questions.",           enabled: true, iconBg: "linear-gradient(135deg, #10B981, #059669)" },
    { id: "howItWorks", label: "How it Works",   desc: "Technology handouts and product explainers.",  enabled: true, iconBg: "linear-gradient(135deg, #F59E0B, #D97706)" },
  ],
  popularProducts: [
    { id: "p1", productId: "xzone-master", img: "/ur9-tv.jpg",        name: "ULED TV UR9",       sub: "MiniLED | 144Hz | Dolby Vision IQ", link: "specIQ"    },
    { id: "p2", productId: "pureview",     img: "/pureview-door.jpg", name: "PureView PX3-Pro",  sub: "601L | Multi Air Flow | Inverter",   link: "specIQ"    },
    { id: "p3", productId: "gorenje-2026", img: "/gorenje-g800.jpg",  name: "Gorenje G800",      sub: "Gas Range | Retro Style | 90cm",     link: "specIQ"    },
    { id: "p4", img: "/l9q-laser.jpg",                                name: "Laser TV L9Q",      sub: "4K | Ultra-Short Throw | HiView",    link: "trainingIQ" },
  ],
};

function merge(saved: Partial<LandingSettings>): LandingSettings {
  // Merge saved popular products, backfilling productId from defaults for matching ids
  const mergedProducts: PopularProduct[] = (() => {
    if (!saved.popularProducts || saved.popularProducts.length === 0)
      return DEFAULT_SETTINGS.popularProducts;
    return saved.popularProducts.map(p => {
      if (p.productId) return p;
      const def = DEFAULT_SETTINGS.popularProducts.find(d => d.id === p.id);
      return def?.productId ? { ...p, productId: def.productId } : p;
    });
  })();

  return {
    hero: { ...DEFAULT_SETTINGS.hero, ...saved.hero },
    tools: saved.tools && saved.tools.length > 0 ? saved.tools : DEFAULT_SETTINGS.tools,
    popularProducts: mergedProducts,
  };
}

function authHeader(): Record<string, string> {
  const token = localStorage.getItem(TOKEN_KEY) ?? "";
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function fetchFromApi(): Promise<LandingSettings> {
  try {
    const res = await fetch(`/api/settings/${SETTING_KEY}`);
    if (!res.ok) return DEFAULT_SETTINGS;
    const { value } = await res.json();
    if (!value) return DEFAULT_SETTINGS;
    return merge(value as Partial<LandingSettings>);
  } catch {
    return DEFAULT_SETTINGS;
  }
}

async function saveToApi(settings: LandingSettings): Promise<void> {
  try {
    await fetch(`/api/settings/${SETTING_KEY}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeader() },
      body: JSON.stringify({ value: settings }),
    });
  } catch { /* ignore — next load will re-fetch */ }
}

export function useLandingSettings() {
  const [settings, setSettings] = useState<LandingSettings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetchFromApi().then(s => { setSettings(s); setLoaded(true); });
  }, []);

  const save = useCallback((next: LandingSettings) => {
    setSettings(next);
    saveToApi(next);
  }, []);

  const resetToDefaults = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    saveToApi(DEFAULT_SETTINGS);
  }, []);

  return { settings, save, resetToDefaults, defaults: DEFAULT_SETTINGS, loaded };
}
