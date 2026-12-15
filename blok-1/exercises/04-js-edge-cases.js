/**
 * BLOK 1 — Oefening 4 (Verdieping): JavaScript-valkuilen & Grenswaarden
 *
 * Korte uitleg:
 * - `===` vs. `==`: `===` controleert zowel waarde als datatype (voorkomt verrassingen zoals `'5' == 5`); gebruik altijd `===`.
 * - Floating-point (`0.1 + 0.2`): kommagetallen kunnen afrondfoutjes geven — reken bij geld daarom vaak in gehele centen.
 * - Short-circuit (`a || b`): geeft `b` terug als `a` leeg/"falsy" is (zoals `''`, `0` of `undefined`).
 *
 * Meer uitleg:
 * - Vergelijkingen (`===` vs. `==`): https://javascript.info/comparison
 * - Getallen & afronding: https://javascript.info/number#imprecise-calculations
 */

// 1. PREDICT & RUN — Waarom gebruiken we ALTIJD === en nooit == ?
//    Voorspel voor elke regel eerst true of false voordat je het script draait!
console.log("'5' == 5 :", '5' == 5);
console.log("'5' === 5:", '5' === 5);
console.log('0 == false :', 0 == false);
console.log('0 === false:', 0 === false);
console.log("'' == 0 :", '' == 0);
console.log("'' === 0:", '' === 0);

// 2. PREDICT & RUN — Kommagetallen bij geldbedragen (floating-point)
const itemA = 0.1;
const itemB = 0.2;
const sum = itemA + itemB;
console.log('0.1 + 0.2 =', sum);
console.log('Is 0.1 + 0.2 === 0.3?', sum === 0.3);

// Draai dit bestand dan in de terminal met:
// npx tsx blok-1/exercises/04-js-edge-cases.js

// 3. JOUW BEURT (TODO):
// a) Reken `itemA` en `itemB` allebei eerst om naar gehele centen (`Math.round(bedrag * 100)`),
//    tel de centen op en controleer of het totaal exact gelijk is aan `30` (`=== 30`). Print het resultaat!
let bedrag = Math.round(itemA * 100) + Math.round(itemB * 100);
console.log('bedrag:', bedrag);
console.log(bedrag === 30);
// b) Korte-circuitlogica (short-circuiting): voorspel wat onderstaande regel oplevert
//    als `couponCode` een lege string `''` is, en test daarna ook eens met `'WELKOM10'`:
const couponCode = 'WELKOM10';
const displayedCode = couponCode || 'Geen kortingscode ingevuld';
console.log('Getoonde code:', displayedCode);

// c) Schrijf hieronder een eigen testgeval met `&&` of `||` (bijv. toegang tot een korting):
if (couponCode === 'WELKOM10' && bedrag >= 30) {
  bedrag *= 0.9;
}

console.log('bedrag na korting:', bedrag);
