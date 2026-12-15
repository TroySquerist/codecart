/**
 * BLOK 3 — Domeinmodellen voor CodeCart (`models/shopTypes.ts`)
 * Gebruik geen `any`! Laat TypeScript en autocompletion (Ctrl + Spatie) voor je werken.
 *
 * Korte uitleg:
 * - `export`: maakt een `type` of `interface` beschikbaar voor andere bestanden (via `import { ... } from '...'`).
 * - Centrale types op één plek voorkomen dubbele definities en geven overal autocompletion.
 *
 * Meer uitleg:
 * - Modules (`export` / `import`): https://javascript.info/import-export
 */

export type ProductCategory = 'Accessoires' | 'Kabels & Hubs' | 'Video' | 'Audio';

// STAP 1: Bestudeer de uitgewerkte interfaces Product en CartItem
export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  stock: number;
  promoLabel?: string; // Optioneel actie-label
}

export interface CartItem {
  product: Product;
  quantity: number;
}

// STAP 2 (Controleer hoe dit type en deze interface zijn opgebouwd voor gebruik in ShoppingCart):
export type DiscountType = 'percentage' | 'fixed';

export interface Coupon {
  code: string;
  type: DiscountType;
  value: number; // Bij 'percentage' bijv. 10 (10%), bij 'fixed' bijv. 15 (€15,- korting)
  isExpired: boolean;
}
