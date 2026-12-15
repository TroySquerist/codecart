/**
 * BLOK 4 — Oefening 2: Asynchrone fouten opvangen met `async/await` & `try / catch`
 * Draai dit bestand met:
 *   npx tsx blok-4/exercises/02-async-try-catch.ts
 *
 * Korte uitleg:
 * - Gooit een `async`-functie een `Error`, dan mislukt ("reject") de `Promise`.
 * - Zet de `await`-aanroep binnen `try { ... } catch (error) { ... }` om de fout netjes af te vangen
 *   (zonder `await` binnen `try` schiet de fout langs `catch` heen).
 *
 * Meer uitleg:
 * - Async / await & error handling: https://javascript.info/async-await#error-handling
 */

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function validateGiftCardBalance(cardCode: string, requiredAmount: number): Promise<string> {
  await wait(300);

  if (cardCode === 'LEEG-000') {
    throw new Error('Deze CodeCart cadeaukaart heeft €0,00 saldo.');
  }
  return `Cadeaukaart ${cardCode} goedgekeurd voor €${requiredAmount.toFixed(2)}.`;
}

// JOUW BEURT (TODO):
// Schrijf een `async function testGiftCards(): Promise<void>` waarin je:
// 1. Eerst een geldige kaart ('CADEAU-50', 25) aanroept met `await` en de tekst logt;
// 2. Daarna de lege kaart ('LEEG-000', 25) aanroept binnen een `try / catch`-blok,
//    zodat het programma netjes "Betaling geweigerd: ..." print i.p.v. te crashen!

async function testGiftCards(): Promise<void> {
  // TODO: Vul hier je async/await + try/catch code in
}

testGiftCards();
