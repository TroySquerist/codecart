/**
 * BLOK 1 — Oefening 3: Voorraad- en Bestelregels (===, &&, || en if/else)
 *
 * Korte uitleg:
 * - Strikte vergelijking: `===` (gelijk aan), `!==` (niet gelijk aan), `<`, `<=`, `>`, `>=`.
 * - Logische operatoren: `&&` (ÉN — allebei waar), `||` (OF — minstens één waar), `!` (NIET — keert om).
 * - `if / else if / else`: voert het eerste blok uit waarvan de voorwaarde `true` is.
 *
 * Meer uitleg:
 * - `if / else`: https://javascript.info/ifelse
 * - Logische operatoren (`&&`, `||`, `!`): https://javascript.info/logical-operators
 */

// Verander deze testwaarden gerust om verschillende situaties (edge cases!) te testen:
const stock = 1;
const requestedQuantity = 3;
const isAccountBlocked = true;

// 1. WORKED EXAMPLE: Logische operatoren combineren
// Een klant mag alleen bestellen als er voorraad is, het aantal minimaal 1 is,
// het aantal op voorraad past ÉN het account niet geblokkeerd is:
const canOrder =
  stock > 0 && requestedQuantity > 0 && requestedQuantity <= stock && !isAccountBlocked;

console.log('Bestelling toegestaan?', canOrder);

// Draai dit bestand in de terminal met:
// npx tsx blok-1/exercises/03-stock-decisions.js

// 2. JOUW BEURT (TODO):
// Schrijf een if / else if / else-structuur die een variabele 'deliveryMessage' vult:
// - Als stock === 0               -> 'Niet leverbaar'
// - Als requestedQuantity <= 0    -> 'Ongeldig aantal'
// - Als requestedQuantity > stock -> 'Onvoldoende voorraad voor dit aantal'
// - Als stock < 5                 -> 'Laatste stuks! Morgen in huis'
// - Anders                        -> 'Direct uit voorraad leverbaar'

// TODO: Vul hier je if / else if / else in:
let deliveryMessage = '';
if (stock === 0 && canOrder === true) {
  deliveryMessage = 'Niet leverbaar';
} else if (requestedQuantity <= 0 && canOrder === true) {
  deliveryMessage = 'Ongeldig aantal';
} else if (requestedQuantity > stock && canOrder === true) {
  deliveryMessage = 'Onvoldoende voorraad voor dit aantal';
} else if (stock < 5 && canOrder === true) {
  deliveryMessage = 'Laatste stuks! morgen in huis';
} else if (canOrder === true) {
  deliveryMessage = 'Direct uit voorraad leverbaar';
} else {
  deliveryMessage = 'Mag niet bestellen';
}
console.log('Leverstatus:', deliveryMessage);

// GIT-STAP NA AFLOOP (lokaal in de terminal):
// git status
// git add blok-1/exercises/03-stock-decisions.js
// git commit -m "feat: complete exercise 03 stock decisions"
