/**
 * BLOK 1 — Oefening 1: De CodeCart Winkelmand-teller (const vs. let & template strings)
 *
 * Korte uitleg:
 * - `const`: variabele die niet opnieuw toegewezen mag worden (standaardkeuze).
 * - `let`: variabele waarvan de waarde mag veranderen (zoals een teller: `cartQuantity += 1`).
 * - Template string (backticks `` `...` ``): tekst waarin je met `${variabele}` waarden kunt invullen.
 *
 * Meer uitleg:
 * - Variabelen (`const` / `let`): https://javascript.info/variables
 */

// 1. WORKED EXAMPLE (Bestudeer en voorspel eerst wat er in de terminal verschijnt!)
const shopName = 'CodeCart';
let cartQuantity = 0;

cartQuantity += 1;
console.log(`Welkom bij ${shopName}! Aantal artikelen: ${cartQuantity}`);

// Draai dit bestand dan in de terminal met:
// npx tsx blok-1/exercises/01-cart-counter.js

// 2. JOUW BEURT (TODO):
// a) Maak een constante 'productName' met de waarde 'Draadloze Gaming Muis'
// b) Maak een constante 'unitPrice' met het getal 49.95
// c) Verhoog 'cartQuantity' nog eens met 2 (zodat het totaal op 3 uitkomt)
// d) Maak een constante 'cartMessage' met backticks (`...`) zodat precies dit wordt geprint:
//    "3x Draadloze Gaming Muis in winkelmand (€49.95 per stuk)"

// Schrijf hieronder jouw code:

const productname = 'Draadloze Gaming Muis';
const unitPrice = 49.95;
cartQuantity += 2;
const cartMessage = `${cartQuantity}x ${productname} in winkelmand (€${unitPrice} per stuk)`;
console.log(cartMessage);
