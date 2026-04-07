import { pureviewProduct } from "./pureviewData";
import { pureflatProduct } from "./pureflatData";
import { washer1iProduct } from "./washer1iData";
import { washer5iProduct } from "./washer5iData";
import { xzoneMasterProduct } from "./xzoneMasterData";
import { gorenjeProduct } from "./gorenjeData";
import type { ProductConfig } from "./types";

export const ALL_PRODUCTS: ProductConfig[] = [
  pureviewProduct,
  pureflatProduct,
  washer1iProduct,
  washer5iProduct,
  xzoneMasterProduct,
  gorenjeProduct,
];

export function getProductById(id: string): ProductConfig | undefined {
  return ALL_PRODUCTS.find(p => p.id === id);
}

export type { ProductConfig };
