/**
 * BLOK 3 — Oefening 2: Narrowing (.find() kan undefined zijn!) & try / catch
 * Draai dit bestand met:
 *   npx tsx blok-3/exercises/02-narrowing-and-errors.ts
 *
 * Korte uitleg:
 * - Narrowing: TypeScript "vernauwt" een type zoals `MiniProduct | undefined` (uit `.find()`) zodra jij met `if (!product)` eerst de `undefined`-kans afvangt.
 * - `throw new Error('...')`: stopt de functie direct en meldt een runtime-fout (bijv. ongeldige voorraad of aantal).
 * - `try / catch`: vangt een gegooide `Error` netjes op zonder crash (`if (error instanceof Error)` voor `error.message`).
 *
 * Meer uitleg:
 * - Narrowing (TypeScript): https://www.typescriptlang.org/docs/handbook/2/narrowing.html
 * - Foutafhandeling (`try / catch`): https://javascript.info/try-catch
 */

interface MiniProduct {
  id: number;
  name: string;
  stock: number;
}

const miniCatalog: MiniProduct[] = [
  { id: 1, name: 'USB-C Hub', stock: 4 },
  { id: 2, name: 'Laptop Standaard', stock: 0 }
];

// 1. WORKED EXAMPLE: Waarom dwingt TypeScript ons om `if (!product)` te schrijven?
//    Omdat .find() het type `MiniProduct | undefined` teruggeeft!
function reserveStock(productId: number, requestedQty: number): string {
  const product = miniCatalog.find((item) => item.id === productId);

  if (!product) {
    throw new Error(`Product met ID ${productId} bestaat niet in CodeCart.`);
  }
  if (requestedQty <= 0) {
    throw new Error('Aantal moet minimaal 1 zijn.');
  }
  if (requestedQty > product.stock) {
    throw new Error(`Slechts ${product.stock} op voorraad van ${product.name}.`);
  }

  return `${requestedQty}x ${product.name} succesvol gereserveerd!`;
}

// 2. JOUW BEURT (TODO):
// Roep hieronder `reserveStock(2, 1)` én `reserveStock(1, 2)` aan binnen een `try / catch`-blok,
// zodat het script NIET crasht bij de uitverkochte Laptop Standaard, maar netjes de foutboodschap
// print met `if (error instanceof Error) { console.log(error.message); }`.

console.log('Test jouw try / catch hieronder:');
try {
  reserveStock(2, 1);
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
  reserveStock(1, 2);
}
