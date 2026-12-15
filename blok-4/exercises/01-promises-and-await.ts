/**
 * BLOK 4 — Oefening 1: Promises & wat er misgaat als je `await` vergeet!
 * Draai dit bestand met:
 *   npx tsx blok-4/exercises/01-promises-and-await.ts
 *
 * Korte uitleg:
 * - `Promise<T>`: een "tegoedbon" voor een waarde van type `T` die pas iets later klaar is (na een wachttijd).
 * - `async function`: mag `await` gebruiken en geeft zelf altijd een `Promise<...>` terug.
 * - `await`: wacht tot de `Promise` klaar is en pakt de echte waarde uit (zonder `await` zie je `Promise { <pending> }`).
 *
 * Meer uitleg:
 * - Async / await: https://javascript.info/async-await
 */

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function calculateWarehouseReadyMessage(productName: string): Promise<string> {
  await wait(400); // Simuleert 0,4 seconde verwerkingstijd in het magazijn
  return `Pakket "${productName}" ligt klaar bij de inpaktafel!`;
}

async function runDemo(): Promise<void> {
  // 1. PREDICT & RUN: Kijk wat er hieronder gebeurt ZONDER `await`:
  const withoutAwait = calculateWarehouseReadyMessage('Ergonomische Muis');
  console.log('Zonder await krijg je een tegoedbon:', withoutAwait);

  // 2. JOUW BEURT (TODO):
  // Roep `calculateWarehouseReadyMessage('Mechanisch Toetsenbord')` nog eens aan,
  // maar nu MÉT `await`, sla het resultaat op in `readyText` en print deze!
}

runDemo();
