/**
 * BLOK 4 — Oefening 3 (Verdieping): Sequentieel `await` vs. Parallel `Promise.all`
 * Draai dit bestand in de terminal met:
 *   npx tsx blok-4/exercises/03-promise-all-and-order.ts
 *
 * Korte uitleg:
 * - Sequentieel (`await` onder elkaar): stap 2 wacht tot stap 1 klaar is (nodig als stappen van elkaar afhangen).
 * - `await Promise.all([p1, p2])`: start onafhankelijke asynchrone checks tegelijk en wacht tot ze allemaal klaar zijn.
 *
 * Meer uitleg:
 * - Promise.all: https://javascript.info/promise-api#promise-all
 */

import { verifyStockInWarehouse } from '../codecart-checkout/helpers/shopSimulator';

// 1. WORKED EXAMPLE — Sequentieel wachten (1 voor 1: ~350ms + ~350ms = ~700ms)
async function checkSequential(): Promise<void> {
  const start = Date.now(); // huidig tijdstip in milliseconden

  // Product-ID's uit CodeCart: 103 = Muis, 101 = Toetsenbord
  const mouseAvailable = await verifyStockInWarehouse(103, 1);
  const keyboardAvailable = await verifyStockInWarehouse(101, 1);

  const elapsedMs = Date.now() - start;
  console.log(
    `Sequentieel (${elapsedMs}ms) -> Muis: ${mouseAvailable}, Toetsenbord: ${keyboardAvailable}`
  );
}

// 2. JOUW BEURT (TODO) — Parallel wachten met `Promise.all` (~350ms totaal!)
//    Tip (array destructuring — pakt het 1e en 2e resultaat uit de array direct in losse variabelen):
//      const [mouseAvailable, keyboardAvailable] = await Promise.all([
//        verifyStockInWarehouse(103, 1),
//        verifyStockInWarehouse(101, 1)
//      ]);
//    (Liever zonder destructuring? Dan mag ook: `const results = await Promise.all([...]);`
//     met `results[0]` en `results[1]`.)
//    Bedenk ook: in een Playwright-test voer je klik-stappen meestal SEQUENTIEEL uit
//    (eerst inloggen, dan op winkelmand klikken), terwijl onafhankelijke checks prima
//    PARALLEL kunnen!
async function checkParallel(): Promise<void> {
  const start = Date.now();
  const [mouseAvailable, keyboardAvailable] = await Promise.all([
    verifyStockInWarehouse(103, 1),
    verifyStockInWarehouse(101, 1)
  ]);
  // TODO: Voer beide `verifyStockInWarehouse`-aanroepen parallel uit met `Promise.all`
  //       en log de resultaten + doorlooptijd in ms.
  const elapsedMs = Date.now() - start;
  console.log('mouseAvailable:', mouseAvailable);
  console.log('keyboardAvailable:', keyboardAvailable);
  console.log(`Parallel (${elapsedMs}ms)`);
}

async function runComparison(): Promise<void> {
  await checkSequential();
  await checkParallel();
}

runComparison();
