import { useState, useEffect, useCallback } from "react";

export interface TrainingCategory {
  id: string;
  division: "HA" | "TV";
  label: string;
  icon: string;
  gradientStart: string;
  gradientEnd: string;
  isBuiltIn: boolean;
  sortOrder: number;
}

// Static fallback (matches the built-in list on the server)
const FALLBACK_CATEGORIES: TrainingCategory[] = [
  { id: "fridge",       division: "HA", label: "Refrigerators",   icon: "❄️", gradientStart: "#4FC3F7", gradientEnd: "#0288D1", isBuiltIn: true, sortOrder: 0 },
  { id: "washer",       division: "HA", label: "Washing Machines", icon: "🫧", gradientStart: "#4DD0E1", gradientEnd: "#00838F", isBuiltIn: true, sortOrder: 1 },
  { id: "washer-dryer", division: "HA", label: "Washer Dryers",    icon: "💨", gradientStart: "#F48FB1", gradientEnd: "#C2185B", isBuiltIn: true, sortOrder: 2 },
  { id: "full-range",   division: "HA", label: "Gorenje Range",    icon: "🏠", gradientStart: "#FFB74D", gradientEnd: "#E65100", isBuiltIn: true, sortOrder: 3 },
  { id: "tv",           division: "TV", label: "TV",               icon: "📺", gradientStart: "#7986CB", gradientEnd: "#283593", isBuiltIn: true, sortOrder: 0 },
  { id: "laser-tv",     division: "TV", label: "Laser TV",         icon: "✨", gradientStart: "#CE93D8", gradientEnd: "#6A1B9A", isBuiltIn: true, sortOrder: 1 },
  { id: "audio",        division: "TV", label: "Audio",            icon: "🔊", gradientStart: "#EF9A9A", gradientEnd: "#B71C1C", isBuiltIn: true, sortOrder: 2 },
];

export function useCategories() {
  const [categories, setCategories] = useState<TrainingCategory[]>(FALLBACK_CATEGORIES);
  const [loading, setLoading] = useState(true);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/categories");
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch {
      // keep fallback
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const haCategories = categories.filter(c => c.division === "HA");
  const tvCategories = categories.filter(c => c.division === "TV");

  return { categories, haCategories, tvCategories, loading, refetch: fetchCategories };
}

export async function createCategory(data: {
  id: string;
  division: "HA" | "TV";
  label: string;
  icon: string;
  gradientStart: string;
  gradientEnd: string;
}): Promise<TrainingCategory> {
  const res = await fetch("/api/categories", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function deleteCategory(id: string): Promise<void> {
  const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(await res.text());
}
