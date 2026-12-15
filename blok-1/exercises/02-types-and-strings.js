/**
 * BLOK 1 — Oefening 2: Datatypes & de Tekst-Optel-Valkuil (typeof & Number)
 *
 * Korte uitleg:
 * - Basis-datatypes: `string` (tekst tussen aanhalingstekens), `number` (getal), `boolean` (`true`/`false`), `undefined`.
 * - `typeof x`: laat zien welk datatype een waarde heeft.
 * - `Number('2')`: zet tekst om naar een getal zodat `+` optelt in plaats van tekst aan elkaar plakt.
 *
 * Meer uitleg:
 * - Datatypes: https://javascript.info/types
 * - Type-conversie (`Number`): https://javascript.info/type-conversions
 */

// 1. PREDICT & RUN: Wat denk je dat onderstaande 4 regels printen?
const unitPrice = 29.95;
const rawQuantityFromInput = '2'; // Let op de aanhalingstekens: uit een HTML-veld komt tekst!

console.log('Type van unitPrice:', typeof unitPrice);
console.log('Type van rawQuantityFromInput:', typeof rawQuantityFromInput);

// Verraderlijk gedrag in JavaScript als je tekst en een getal optelt met +:
const buggyQuantity = rawQuantityFromInput + 1;
console.log('Zonder conversie ("2" + 1):', buggyQuantity);

// Draai dit bestand dan in de terminal met:
// npx tsx blok-1/exercises/02-types-and-strings.js

// 2. JOUW BEURT (TODO):
// a) Zet 'rawQuantityFromInput' om naar een écht getal met Number(...) en sla dit op in 'cleanQuantity'
// b) Tel 1 op bij 'cleanQuantity' en sla het resultaat op in 'updatedQuantity' (moet 3 zijn, niet '21'!)
// c) Bereken 'lineTotal' (unitPrice * updatedQuantity) en print het resultaat én het typeof naar de console.

// Schrijf hieronder jouw code:
const cleanQuantity = Number(rawQuantityFromInput);
const updatedQuantity = cleanQuantity + 1;
console.log(`met conversie: ${updatedQuantity}`);
const lineTotal = unitPrice * updatedQuantity;
console.log(lineTotal, typeof lineTotal);
