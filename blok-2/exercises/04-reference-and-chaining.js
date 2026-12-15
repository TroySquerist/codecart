/**
 * BLOK 2 — Oefening 4 (Verdieping): Object-referenties & Method Chaining
 * Draai dit bestand in de terminal met:
 *   npx tsx blok-2/exercises/04-reference-and-chaining.js
 *
 * Korte uitleg:
 * - Referentie: `const kopie = origineel` kopieert bij een object/array NIET de inhoud, maar wijst naar hetzelfde object in het geheugen.
 * - Spread-operator `{ ...origineel }`: maakt wel een nieuw, los object met dezelfde eigenschappen (veilig bij testdata).
 * - Method chaining: array-methodes direct achter elkaar plakken, bijv. `lijst.filter(...).map(...)`.
 *
 * Meer uitleg:
 * - Object-referenties & kopiëren: https://javascript.info/object-copy
 * - Array-methodes: https://javascript.info/array-methods
 */

// 1. PREDICT & RUN — Referentie-valkuil bij testdata!
//    Voorspel: welke prijs print `baseProduct.price` hieronder?
const baseProduct = { id: 103, name: 'Ergonomische Muis', price: 49.5, stock: 12 };
const discountedCopy = baseProduct; // Let op: geen echte kopie, maar dezelfde verwijzing!
discountedCopy.price = 39.5;

console.log('Prijs van discountedCopy:', discountedCopy.price);
console.log('Prijs van baseProduct (verrassing!):', baseProduct.price);

// Met de spread-operator `{ ...object }` maak je wél een veilige nieuwe kopie:
const safeProduct = { id: 101, name: 'Mechanisch Toetsenbord', price: 89.95, stock: 5 };
const safeCopy = { ...safeProduct, price: 79.95 };
console.log('Veilige kopie -> origineel blijft:', safeProduct.price, '| kopie:', safeCopy.price);

// 2. JOUW BEURT (TODO) — Method chaining (.filter + .map):
const catalog = [
  { id: 101, name: 'Mechanisch Toetsenbord', category: 'Accessoires', price: 89.95, stock: 5 },
  { id: 102, name: 'USB-C Docking Station', category: 'Kabels & Hubs', price: 119.0, stock: 0 },
  { id: 103, name: 'Ergonomische Muis', category: 'Accessoires', price: 49.5, stock: 12 },
  { id: 104, name: '4K Webcam', category: 'Video', price: 74.95, stock: 2 }
];

// a) Keten `.filter()` en `.map()` aan elkaar om in één keten een array van strings
//    te maken met ALLEEN de namen van producten die op voorraad zijn (`stock > 0`)
//    én goedkoper zijn dan €80 (bijv. ['Ergonomische Muis', '4K Webcam']).
// b) Maak met `{ ...catalog[0], stock: 0 }` een uitverkochte testvariant zonder
//    het origineel in `catalog` aan te passen, en controleer dit met `console.log`.

// Schrijf hieronder jouw code:
