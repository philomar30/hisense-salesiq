import { useState, useEffect, useCallback, useRef } from "react";
import {
  CatalogCategory, CatalogProduct, SpecRowDef, BrandId,
  DEFAULT_CATEGORIES, DEFAULT_PRODUCTS,
} from "@/data/compareIQDefaults";

const SETTING_KEY = "compare-catalog";
const TOKEN_KEY = "hq_auth_token";

interface CatalogStore {
  categories: CatalogCategory[];
  products: CatalogProduct[];
}

function authHeader(): Record<string, string> {
  const token = localStorage.getItem(TOKEN_KEY) ?? "";
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function fetchFromApi(): Promise<CatalogStore> {
  try {
    const res = await fetch(`/api/settings/${SETTING_KEY}`);
    if (!res.ok) return { categories: DEFAULT_CATEGORIES, products: DEFAULT_PRODUCTS };
    const { value } = await res.json();
    if (!value) return { categories: DEFAULT_CATEGORIES, products: DEFAULT_PRODUCTS };
    return value as CatalogStore;
  } catch {
    return { categories: DEFAULT_CATEGORIES, products: DEFAULT_PRODUCTS };
  }
}

async function saveToApi(store: CatalogStore): Promise<void> {
  try {
    await fetch(`/api/settings/${SETTING_KEY}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeader() },
      body: JSON.stringify({ value: store }),
    });
  } catch { /* ignore */ }
}

export function useCompareIQCatalog() {
  const [store, setStore] = useState<CatalogStore>({ categories: DEFAULT_CATEGORIES, products: DEFAULT_PRODUCTS });
  const initialized = useRef(false);

  useEffect(() => {
    fetchFromApi().then(s => { setStore(s); initialized.current = true; });
  }, []);

  const mutate = useCallback((fn: (draft: CatalogStore) => CatalogStore) => {
    setStore(prev => {
      const next = fn(prev);
      if (initialized.current) saveToApi(next);
      return next;
    });
  }, []);

  const updateCategoryTip = useCallback((catId: string, tip: string) => {
    mutate(s => ({
      ...s,
      categories: s.categories.map(c => c.id === catId ? { ...c, tip } : c),
    }));
  }, [mutate]);

  const addSpecRow = useCallback((catId: string) => {
    const newRow: SpecRowDef = { key: `spec_${Date.now()}`, label: "New Spec" };
    mutate(s => ({
      ...s,
      categories: s.categories.map(c =>
        c.id === catId ? { ...c, specRows: [...c.specRows, newRow] } : c
      ),
    }));
  }, [mutate]);

  const updateSpecRow = useCallback((catId: string, idx: number, updated: SpecRowDef) => {
    mutate(s => ({
      ...s,
      categories: s.categories.map(c => {
        if (c.id !== catId) return c;
        const rows = [...c.specRows];
        rows[idx] = updated;
        return { ...c, specRows: rows };
      }),
    }));
  }, [mutate]);

  const removeSpecRow = useCallback((catId: string, idx: number) => {
    mutate(s => ({
      ...s,
      categories: s.categories.map(c => {
        if (c.id !== catId) return c;
        const rows = c.specRows.filter((_, i) => i !== idx);
        return { ...c, specRows: rows };
      }),
    }));
  }, [mutate]);

  const moveSpecRow = useCallback((catId: string, idx: number, dir: -1 | 1) => {
    mutate(s => ({
      ...s,
      categories: s.categories.map(c => {
        if (c.id !== catId) return c;
        const rows = [...c.specRows];
        const target = idx + dir;
        if (target < 0 || target >= rows.length) return c;
        [rows[idx], rows[target]] = [rows[target], rows[idx]];
        return { ...c, specRows: rows };
      }),
    }));
  }, [mutate]);

  const addProduct = useCallback((product: CatalogProduct) => {
    mutate(s => ({ ...s, products: [...s.products, product] }));
  }, [mutate]);

  const updateProduct = useCallback((id: string, updates: Partial<Omit<CatalogProduct, "id">>) => {
    mutate(s => ({
      ...s,
      products: s.products.map(p => p.id === id ? { ...p, ...updates } : p),
    }));
  }, [mutate]);

  const updateProductSpec = useCallback((id: string, specKey: string, value: string) => {
    mutate(s => ({
      ...s,
      products: s.products.map(p =>
        p.id === id ? { ...p, specs: { ...p.specs, [specKey]: value } } : p
      ),
    }));
  }, [mutate]);

  const removeProductSpec = useCallback((id: string, specKey: string) => {
    mutate(s => ({
      ...s,
      products: s.products.map(p => {
        if (p.id !== id) return p;
        const specs = { ...p.specs };
        delete specs[specKey];
        return { ...p, specs };
      }),
    }));
  }, [mutate]);

  const removeProduct = useCallback((id: string) => {
    mutate(s => ({ ...s, products: s.products.filter(p => p.id !== id) }));
  }, [mutate]);

  const resetToDefaults = useCallback(() => {
    const fresh = { categories: DEFAULT_CATEGORIES, products: DEFAULT_PRODUCTS };
    setStore(fresh);
    saveToApi(fresh);
  }, []);

  return {
    categories: store.categories,
    products:   store.products,
    updateCategoryTip,
    addSpecRow, updateSpecRow, removeSpecRow, moveSpecRow,
    addProduct, updateProduct, updateProductSpec, removeProductSpec, removeProduct,
    resetToDefaults,
  };
}
