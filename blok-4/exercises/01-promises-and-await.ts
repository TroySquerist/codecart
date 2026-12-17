/**
 * BLOK 4 — Oefening 1: Promises & wat er misgaat als je `await` vergeet!
 * Draai dit bestand met:
 *   npx tsx blok-4/exercises/01-promises-and-await.ts
 *
 * Korte uitleg:
 * - `Promise<T>`: een "tegoedbon" voor een waarde van type `T` die pas iets later klaar is (na een wachttijd).
 * - `Promise<void>`: een asynchrone functie die iets uitvoert, maar geen waarde teruggeeft (net als `void` uit Blok 3).
 * - `async function`: mag `await` gebruiken en geeft zelf altijd een `Promise<...>` terug.
 * - `await`: wacht tot de `Promise` klaar is en pakt de echte waarde uit (zonder `await` zie je `Promise { <pending> }`).
 *
 * Meer uitleg:
 * - Async / await: https://javascript.info/async-await
 */

import { wait } from '../codecart-checkout/helpers/shopSimulator';

async function calculateWarehouseReadyMessage(productName: string): Promise<string> {
  await wait(400); // Simuleert 0,4 seconde verwerkingstijd in het magazijn
  return `Pakket "${productName}" ligt klaar bij de inpaktafel!`;
}

// We zetten de demo in een `async`-functie omdat je `await` binnen een `async`-functie gebruikt.
async function runDemo(): Promise<void> {
  // 1. PREDICT & RUN: Kijk wat er hieronder gebeurt ZONDER `await`:
  const withoutAwait = calculateWarehouseReadyMessage('Ergonomische Muis');
  console.log('Zonder await krijg je een tegoedbon:', withoutAwait);

  // 2. JOUW BEURT (TODO):
  // Roep `calculateWarehouseReadyMessage('Mechanisch Toetsenbord')` nog eens aan,
  // maar nu MÉT `await`, sla het resultaat op in `readyText` en print deze!
  // (Laat stap 1 staan, dan zie je het verschil direct onder elkaar in de terminal.)
  // Tip: beweeg in VS Code met je muis over `withoutAwait` (type: Promise<string>)
  //      en over `readyText` (type: string) om het verschil direct te zien.
}
async function runDemo2(): Promise<void> {
  // 1. PREDICT & RUN: Kijk wat er hieronder gebeurt ZONDER `await`:
  const withAwait = await calculateWarehouseReadyMessage('Ergonomische Muis');
  console.log('Zonder await krijg je een tegoedbon:', withAwait);
}
runDemo();
runDemo2();
