/**
 * BLOK 2 — Oefening 3: Moderne Array-methodes (.filter, .find, .map, .some)
 * Draai dit bestand met:
 *   npx tsx blok-2/exercises/03-array-methods.js
 *
 * Korte uitleg (alle 4 krijgen een korte arrow function die per item iets checkt of omzet):
 * - `.filter((p) => ...)`: geeft een NIEUWE array terug met alle matches (`[]` bij 0 matches).
 * - `.find((p) => ...)`:   geeft het EERSTE matchende object terug, of `undefined` bij 0 matches.
 * - `.map((p) => ...)`:    zet elk item om naar een nieuwe vorm (even lange array terug).
 * - `.some((p) => ...)`:   geeft `true` of `false` terug (is er minstens één match?).
 *
 * Meer uitleg:
 * - Array-methodes: https://javascript.info/array-methods
 */

const catalog = [
  { id: 101, name: 'Mechanisch Toetsenbord', category: 'Accessoires', price: 89.95, stock: 5 },
  { id: 102, name: 'USB-C Docking Station', category: 'Kabels & Hubs', price: 119.0, stock: 0 },
  { id: 103, name: 'Ergonomische Muis', category: 'Accessoires', price: 49.5, stock: 12 },
  { id: 104, name: '4K Webcam', category: 'Video', price: 74.95, stock: 2 }
];

// 1. WORKED EXAMPLE: .filter() geeft een NIEUWE lijst terug met alle producten die matchen
const affordableProducts = catalog.filter((product) => product.price < 80);
console.log('Onder €80:', affordableProducts);

// 2. JOUW BEURT (TODO):
// a) Gebruik .filter() om een array 'inStockProducts' te maken met alleen producten op voorraad (stock > 0).
// b) Gebruik .find() om het product met id === 104 op te zoeken in 'webcamProduct',
//    en zoek ook op id === 999 in 'missingProduct'. Print beide resultaten (wat krijg je bij 999?).
// c) Gebruik .map() om een array 'priceLabels' te maken met strings zoals:
//    "Mechanisch Toetsenbord (€89.95)" (tip: gebruik product.price.toFixed(2) voor altijd 2 decimalen)
// d) Gebruik .some() om te controleren of er minstens één uitverkocht artikel (stock === 0) in catalog zit.

// Schrijf hieronder jouw code:
const inStockProducts = catalog.filter((product) => product.stock > 0);
const webcamProduct = catalog.find((product) => product.id === 104);
const missingProduct = catalog.find((product) => product.id === 999);
const priceLabels = catalog.map((product) => `${product.name} (€${product.price.toFixed(2)})`);
const soldout = catalog.some((product) => product.stock === 0);
console.log('in Stock:', inStockProducts);
console.log('webcam:', webcamProduct);
console.log('missing:', missingProduct);
console.log('pricelabels:', priceLabels);
console.log('soldout?', soldout);
