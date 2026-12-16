/**
 * BLOK 3 — Oefening 3 (Verdieping): `readonly`, Discriminated Unions & Type Narrowing
 * Draai dit bestand in de terminal met:
 *   npx tsx blok-3/exercises/03-readonly-and-type-guards.ts
 *
 * Korte uitleg:
 * - `readonly`: een eigenschap (zoals `id`) mag na aanmaken niet meer overschreven worden.
 * - Discriminated union: meerdere object-varianten met één gezamenlijk kenmerk (zoals `ok: true` vs. `ok: false`);
 *   met `if (result.ok)` weet TypeScript direct welke velden bestaan.
 *
 * Meer uitleg:
 * - Object Types (`readonly`): https://www.typescriptlang.org/docs/handbook/2/objects.html
 * - Discriminated Unions: https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions
 */

// 1. WORKED EXAMPLE — `readonly` beschermt ID's tegen onbedoeld overschrijven
interface CatalogItem {
  readonly id: number;
  name: string;
  price: number;
}

const mouse: CatalogItem = { id: 103, name: 'Ergonomische Muis', price: 49.5 };
mouse.price = 44.5; // Prijs aanpassen mag
// EXPERIMENT (Investigate): Haal de `//` op de volgende regel even weg en bekijk Error Lens!
// mouse.id = 999;

console.log('CatalogItem:', mouse);

// 2. WORKED EXAMPLE — Discriminated Union (superkrachtig voor test- en betaalresultaten!)
type PaymentResult = { ok: true; txId: string; amount: number } | { ok: false; reason: string };

function describePayment(result: PaymentResult): string {
  // Zodra je op `result.ok` checkt, weet TypeScript automatisch welke velden bestaan!
  if (result.ok) {
    return `Betaling geslaagd (${result.txId}): €${result.amount.toFixed(2)}`;
  }
  return `Betaling mislukt: ${result.reason}`;
}

console.log(describePayment({ ok: true, txId: 'TX-4821', amount: 44.5 }));
console.log(describePayment({ ok: false, reason: 'Onvoldoende saldo' }));

// 3. JOUW BEURT (TODO):
// a) Definieer een discriminated union `StockCheckResult`:
//    - `{ available: true; remaining: number }`
//    - `{ available: false; restockDate?: string }`
// b) Schrijf een functie `formatStockCheck(result: StockCheckResult): string` zonder `any` te gebruiken:
//    - Bij `available: true` -> bijv. "Op voorraad (nog 4 stuks)"
//    - Bij `available: false` met `restockDate` -> bijv. "Uitverkocht — verwacht op 20-12-2026"
//    - Bij `available: false` zonder `restockDate` -> "Tijdelijk uitverkocht"
// c) Test alle drie de varianten met `console.log` en controleer met `npm run typecheck`.

type StockCheckResult =
  { available: true; remaining: number } | { available: false; restockDate?: string };

function formatStockCheck(result: StockCheckResult): string {
  if (result.available === true) {
    return `Op voorraad (nog ${result.remaining} stuks)`;
  } else if (result.available === false && !result.restockDate) {
    return 'Tijdelijk uitverkocht';
  } else {
    return `Uitverkocht - verwacht op ${result.restockDate}`;
  }
}

console.log(formatStockCheck({ available: true, remaining: 12 }));
console.log(formatStockCheck({ available: false, restockDate: '18-12-2026' }));
console.log(formatStockCheck({ available: false }));
