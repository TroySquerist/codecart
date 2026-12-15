/**
 * BLOK 2 — Oefening 1: Functies, Arrow Functions & de 'return'-valkuil
 * Draai dit bestand met:
 *   npx tsx blok-2/exercises/01-functions-and-return.js
 *
 * Korte uitleg:
 * - Functie: herbruikbaar stuk code dat invoer (parameters) kan krijgen en een uitkomst teruggeeft.
 * - return vs. console.log: `console.log()` toont alleen tekst op het scherm; `return` geeft de waarde
 *   echt terug om verder mee te rekenen (zonder `return` geeft een functie `undefined` terug).
 * - Arrow function (`=>`): kortere schrijfwijze voor een functie, bijv. `const double = (n) => n * 2;`
 *
 * Meer uitleg:
 * - Functies: https://javascript.info/function-basics
 * - Arrow functions: https://javascript.info/arrow-functions-basics
 */

// 1. PREDICT & INVESTIGATE: Wat is het verschil tussen onderstaande twee functies?
function printTotalWrong(price, quantity) {
  console.log(price * quantity); // Print wel naar het scherm, maar geeft NIETS terug!
}

function calculateLineTotal(price, quantity) {
  if (quantity <= 0) {
    return 0;
  }
  return price * quantity; // Geeft het getal terug aan de aanroeper
}

const wrongResult = printTotalWrong(25, 2);
const rightResult = calculateLineTotal(25, 2);

console.log('Waarde van wrongResult:', wrongResult); // undefined!
console.log('Rekenen met wrongResult (wrongResult * 2):', wrongResult * 2); // NaN!
console.log('Waarde van rightResult:', rightResult); // 50

// 2. JOUW BEURT (TODO):
// a) Schrijf een functie 'applyPercentageDiscount(amount, percentage)' die het bedrag NA korting teruggeeft (return!).
//    Voorbeeld: applyPercentageDiscount(100, 15) geeft 85 terug; applyPercentageDiscount(50, 15) geeft 42.5 terug.
//    (Rond dus niet af op hele euro's — formatEuro zorgt straks voor 2 decimalen.)
// b) Schrijf een korte arrow function 'formatEuro' die van een getal een nette prijs maakt:
//    const formatEuro = (amount) => ...  (bijv. "€85.00" met amount.toFixed(2))
// c) Roep beide functies aan en print het eindresultaat.

// Schrijf hieronder jouw code:
function applyPercentageDiscount(subtotal, discountAmount) {
  return subtotal * ((100 - discountAmount) / 100);
}
const formatEuro = (postdiscountprice) => `€${postdiscountprice.toFixed(2)}`;

const subtotal = 50;
const discount = 15;
const postdiscountprice = applyPercentageDiscount(subtotal, discount);
const postdiscountpriceeuros = formatEuro(postdiscountprice);
console.log(postdiscountpriceeuros);
