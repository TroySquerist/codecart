import {
  applyCategoryDiscount,
  findProductById,
  getAvailableProducts,
  getCartSummary,
  searchProductsByCategory
} from './codecart-catalog/cartLogic.js';
import { codeCartCatalog } from './codecart-catalog/catalogData.js';

let passed = 0;
let failed = 0;

function check(description, condition, hint) {
  if (condition) {
    console.log(`✅ ${description}`);
    passed += 1;
  } else {
    console.log(`❌ ${description}`);
    if (hint) console.log(`   💡 Tip: ${hint}`);
    failed += 1;
  }
}

console.log('\n🔎 CodeCart Self-Check — Blok 2 (cartLogic.js)\n');

// 1. getAvailableProducts
const available = getAvailableProducts(codeCartCatalog);
const availableEmpty = getAvailableProducts([]);
check(
  'getAvailableProducts filtert uitverkochte producten weg (4 van de 6 over)',
  Array.isArray(available) && available.length === 4 && available.every((p) => p.stock > 0),
  'Gebruik products.filter((product) => product.stock > 0).'
);
check(
  'getAvailableProducts laat de originele catalogus intact en ondersteunt een lege array []',
  codeCartCatalog.length === 6 && Array.isArray(availableEmpty) && availableEmpty.length === 0,
  'Gebruik .filter() (maakt een nieuwe array) en pas de invoerarray niet rechtstreeks aan.'
);

// 2. findProductById
const foundWebcam = findProductById(codeCartCatalog, 104);
const missingProduct = findProductById(codeCartCatalog, 999);
check(
  'findProductById vindt exact één product-object voor ID 104 (geen array)',
  !Array.isArray(foundWebcam) &&
    foundWebcam?.id === 104 &&
    foundWebcam?.name === '4K Streaming Webcam',
  Array.isArray(foundWebcam)
    ? 'Je geeft een array terug. Gebruik products.find(...) i.p.v. products.filter(...).'
    : 'Gebruik products.find((product) => product.id === targetId).'
);
check(
  'findProductById geeft undefined terug bij onbekend ID 999',
  missingProduct === undefined,
  'products.find(...) geeft automatisch undefined terug als er geen match is.'
);

// 3. searchProductsByCategory
const accessories = searchProductsByCategory(codeCartCatalog, 'Accessoires');
const allProducts = searchProductsByCategory(codeCartCatalog, 'Alle');
const emptyCategoryProducts = searchProductsByCategory(codeCartCatalog, '');
const unknownCategoryProducts = searchProductsByCategory(codeCartCatalog, 'Boeken');
check(
  'searchProductsByCategory filtert op "Accessoires" (2 items met categorie "Accessoires")',
  Array.isArray(accessories) &&
    accessories.length === 2 &&
    accessories.every((p) => p.category === 'Accessoires'),
  'Gebruik products.filter((product) => product.category === categoryName).'
);
check(
  'searchProductsByCategory geeft alle 6 producten terug bij "Alle" én bij een lege string ""',
  Array.isArray(allProducts) &&
    allProducts.length === 6 &&
    Array.isArray(emptyCategoryProducts) &&
    emptyCategoryProducts.length === 6,
  'Laat de guard `if (!categoryName || categoryName === "Alle") return products;` intact.'
);
check(
  'Edge case: onbekende categorie ("Boeken") geeft een lege array [] terug',
  Array.isArray(unknownCategoryProducts) && unknownCategoryProducts.length === 0,
  'Met .filter() op product.category === categoryName krijg je vanzelf [] bij geen match.'
);

// 4. getCartSummary
const summary = getCartSummary([
  { id: 103, name: 'Muis', price: 20, quantity: 2 },
  { id: 105, name: 'Kabel', price: 15, quantity: 1 }
]);
const smallSummary = getCartSummary([{ id: 105, name: 'Kabel', price: 24.95, quantity: 1 }]);
const boundarySummary = getCartSummary([{ id: 103, name: 'Muis', price: 25, quantity: 2 }]);
const emptySummary = getCartSummary([]);

check(
  'getCartSummary telt itemCount (3) en subtotal (€55) goed op met gratis verzending',
  summary?.itemCount === 3 && summary?.subtotal === 55 && summary?.freeShipping === true,
  'Tel in je for...of loop item.quantity en (item.price * item.quantity) op, en zet freeShipping op subtotal >= 50.'
);
check(
  'getCartSummary onder €50 (€24.95) geeft itemCount 1, subtotal 24.95 en freeShipping: false',
  smallSummary?.itemCount === 1 &&
    smallSummary?.subtotal === 24.95 &&
    smallSummary?.freeShipping === false,
  'Controleer de berekening bij 1 artikel onder €50 (freeShipping moet false zijn).'
);
check(
  'Grenswaarde exact €50.00 geeft freeShipping: true (gebruik >= 50, niet > 50)',
  boundarySummary?.itemCount === 2 &&
    boundarySummary?.subtotal === 50 &&
    boundarySummary?.freeShipping === true,
  'Gebruik subtotal >= 50 (vanaf €50 is de verzending al gratis).'
);
check(
  'Edge case: lege winkelmand ([]) geeft { itemCount: 0, subtotal: 0, freeShipping: false }',
  emptySummary?.itemCount === 0 &&
    emptySummary?.subtotal === 0 &&
    emptySummary?.freeShipping === false,
  'Start met itemCount = 0 en subtotal = 0 zodat een lege array automatisch 0 en false geeft.'
);

// 5. Stabiliteitscheck voor de optionele Bonus (applyCategoryDiscount)
let bonusResult = null;
let bonusError = null;
try {
  bonusResult = applyCategoryDiscount(
    [
      { name: 'Toetsenbord', category: 'Accessoires', price: 80, quantity: 1 },
      { name: 'Kabel', category: 'Kabels & Hubs', price: 20, quantity: 1 }
    ],
    'Accessoires',
    10
  );
} catch (error) {
  bonusError = error;
}
check(
  'Bonus-functie applyCategoryDiscount draait zonder runtime-fout en geeft een getal terug',
  bonusError === null &&
    typeof bonusResult === 'number' &&
    !Number.isNaN(bonusResult) &&
    bonusResult >= 0,
  bonusError
    ? `Fout in applyCategoryDiscount: ${bonusError.name}: ${bonusError.message}`
    : 'Zorg dat applyCategoryDiscount altijd een geldig getal >= 0 teruggeeft.'
);

// ============================================================================
// JOUW EXTRA TESTCASES (Testers-mindset — optionele verdieping)
// ============================================================================
// Voeg hieronder zelf 2 extra checks toe met `check(beschrijving, conditie, tip)`:
// 1. Grenswaarde net onder €50.00: `getCartSummary([{ id: 105, name: 'Kabel', price: 49.99, quantity: 1 }])`
//    moet `freeShipping === false` opleveren.
// 2. Bonus-check `applyCategoryDiscount`: controleer dat `bonusResult` hierboven bij 10% korting
//    op alleen `'Accessoires'` (€80 -> €72, plus €20 kabel zonder korting) exact `92` oplevert.

console.log(`\nScore Blok 2: ${passed}/${passed + failed} checks geslaagd.\n`);
if (failed > 0) process.exitCode = 1;
