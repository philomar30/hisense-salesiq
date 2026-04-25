import { useState, useEffect, useCallback } from "react";
import {
  CatalogCategory, CatalogProduct, SpecRowDef, BrandId,
  DEFAULT_CATEGORIES, DEFAULT_PRODUCTS,
} from "@/data/compareIQDefaults";

const STORAGE_KEY = "hisense_compare_catalog_v1";

interface CatalogStore {
  categories: CatalogCategory[];
  products: CatalogProduct[];
}

function load(): CatalogStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as CatalogStore;
  } catch { /* ignore */ }
  return { categories: DEFAULT_CATEGORIES, products: DEFAULT_PRODUCTS };
}

function persist(store: CatalogStore) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch { /* ignore */ }
}

export function useCompareIQCatalog() {
  const [store, setStore] = useState<CatalogStore>(load);

  useEffect(() => { persist(store); }, [store]);

  const mutate = useCallback((fn: (draft: CatalogStore) => CatalogStore) => {
    setStore(prev => fn(prev));
  }, []);

  // ── Category tip ──────────────────────────────────────────
  const updateCategoryTip = useCallback((catId: string, tip: string) => {
    mutate(s => ({
      ...s,
      categories: s.categories.map(c => c.id === catId ? { ...c, tip } : c),
    }));
  }, [mutate]);

  // ── Spec rows ─────────────────────────────────────────────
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

  // ── Products ──────────────────────────────────────────────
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

  // ── Reset ─────────────────────────────────────────────────
  const resetToDefaults = useCallback(() => {
    const fresh = { categories: DEFAULT_CATEGORIES, products: DEFAULT_PRODUCTS };
    setStore(fresh);
    persist(fresh);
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
