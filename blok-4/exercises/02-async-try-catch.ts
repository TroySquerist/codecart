/**
 * BLOK 4 — Oefening 2: Asynchrone fouten opvangen met `async/await` & `try / catch`
 * Draai dit bestand met:
 *   npx tsx blok-4/exercises/02-async-try-catch.ts
 *
 * Korte uitleg:
 * - Gooit een `async`-functie een `Error`, dan mislukt ("reject") de `Promise`.
 * - Zet de `await`-aanroep binnen `try { ... } catch (error) { ... }` om de fout netjes af te vangen
 *   (vergeet je `await` binnen `try`, dan vangt `catch` de fout niet op).
 *
 * Meer uitleg:
 * - Async / await & error handling: https://javascript.info/async-await#error-handling
 */

import { wait } from '../codecart-checkout/helpers/shopSimulator';

async function validateGiftCardBalance(cardCode: string, requiredAmount: number): Promise<string> {
  await wait(300);

  if (cardCode === 'LEEG-000') {
    throw new Error('Deze CodeCart cadeaukaart heeft €0,00 saldo.');
  }
  return `Cadeaukaart ${cardCode} goedgekeurd voor €${requiredAmount.toFixed(2)}.`;
}

async function testGiftCards(): Promise<void> {
  // 1. WORKED EXAMPLE — Geldige cadeaukaart met `await` (draai het bestand alvast om dit te zien):
  const approvedMessage = await validateGiftCardBalance('CADEAU-50', 25);
  console.log(approvedMessage);

  // 2. JOUW BEURT (TODO):
  // Roep nu de lege kaart `validateGiftCardBalance('LEEG-000', 25)` aan met `await`
  // binnen een `try { ... } catch (error) { ... }`-blok, zodat het programma netjes
  // "Betaling geweigerd: ..." print i.p.v. te crashen!
  // (Tip: zet `await` echt binnen `try`, en gebruik `if (error instanceof Error)` voor `error.message`.)
  try {
    const notapprovedMessage = await validateGiftCardBalance('LEEG-000', 25);
    console.log(notapprovedMessage);
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
      const notapprovedMessage = await validateGiftCardBalance('LEEG-001', 25);
      console.log(notapprovedMessage);
    }
  }
}

testGiftCards();
