/**
 * PRAKTIJKOPDRACHT BLOK 1 — CodeCart Checkout- & Verzendkosten-check
 *
 * Zodra je dit bestand opslaat:
 * - Zie je het resultaat direct live in de browser (via `npm run dev`)
 * - Kun je jouw logica automatisch nakijken in de terminal met: `npm run check:blok1`
 *
 * Let op: laat de functieregel bovenaan en het `return`-blok onderaan precies zo staan.
 *
 * Spiekbriefje:
 * - `===` (exact gelijk), `>=` (groter of gelijk), `&&` (ÉN), `||` (OF).
 * - `if (...) { ... } else if (...) { ... } else { ... }` -> kiest het eerste passende pad.
 * - Template string `` `€${finalTotal.toFixed(2)}` `` -> tekst met variabele én altijd 2 decimalen.
 * - Naslag: https://javascript.info/ifelse · https://javascript.info/logical-operators
 */

export function evaluateOrder(unitPrice, quantity, stock, hasDiscountCode) {
  // =========================================================================
  // STAP 1 — WORKED EXAMPLE (Al voor je uitgewerkt: bestudeer hoe dit werkt!)
  // =========================================================================
  let stockBadge = '';
  if (stock === 0) {
    stockBadge = 'Uitverkocht';
  } else if (stock < 5) {
    stockBadge = `Bijna op! Nog maar ${stock} op voorraad`;
  } else {
    stockBadge = 'Op voorraad';
  }

  // =========================================================================
  // STAP 2 — FADED GUIDANCE (Vul de ontbrekende berekening en conditie aan)
  // =========================================================================

  // 2a. Bereken het subtotaal (unitPrice * quantity).
  //     Let op de randvoorwaarde: als quantity <= 0 of stock === 0, moet subtotal 0 zijn!
  let subtotal = 0;
  if (quantity > 0 && stock > 0) {
    // TODO: Bereken hier het subtotaal (unitPrice vermenigvuldigd met quantity)
    subtotal = unitPrice * quantity;
    console.log('subtotal:', subtotal);
  } else if (quantity <= 0 || stock === 0) {
    subtotal = 0;
  }
  if (stock < quantity) {
    subtotal = 0;
  }

  // 2b. Ledenkorting: als hasDiscountCode waar (true) is ÉN subtotal minimaal 50 is,
  //     krijgt de klant 10% korting (subtotal * 0.10).
  let discountAmount = 0;
  // TODO: Pas 'false' hieronder aan naar de juiste conditie met &&
  if (hasDiscountCode === true && subtotal >= 50) {
    discountAmount = subtotal * 0.1;
  }

  const priceAfterDiscount = subtotal - discountAmount;

  // =========================================================================
  // STAP 3 — ZELFSTANDIG MAKEN (Verzendkosten & Samenvattingstekst)
  // =========================================================================

  // 3a. Verzendkosten-regel (denk als een tester aan de randgevallen!):
  //     - Is het winkelmandje leeg (priceAfterDiscount === 0)? Dan zijn verzendkosten 0!
  //     - Is priceAfterDiscount >= 50? Gratis verzending: 0!
  //     - Anders betaalt de klant 4.95 verzendkosten.
  let shippingCost = 0;
  // TODO: Schrijf hier zelf de if / else if / else voor shippingCost:

  const finalTotal = priceAfterDiscount + shippingCost;

  // 3b. Maak met backticks (`...`) een nette samenvatting in 'summaryText':
  //     - Als finalTotal === 0: "Je winkelmandje bij CodeCart is leeg."
  //     - Anders bijv.: "Bestelling van 2 artikel(en) — Eindtotaal: €54.90"
  //       Tip: met finalTotal.toFixed(2) toon je altijd netjes 2 decimalen!
  let summaryText = 'TODO: Vul summaryText in checkoutRules.js';
  // TODO: Schrijf hier de if / else voor summaryText:

  // =========================================================================
  // BONUS / STRETCH (OPTIONEEL) — Wat als quantity > stock?
  // =========================================================================
  // Denk als een tester: nu rekent de code gewoon door als een klant 10 muizen
  // invult terwijl er maar 4 op voorraad zijn!
  // Uitbreiding: pas je logica aan zodat bij `quantity > stock` (en `stock > 0`):
  // - óf `summaryText` hieronder een duidelijke voorraadwaarschuwing toont,
  // - óf je vóór Stap 2a met een extra variabele (bijv. `let effectiveQuantity = quantity`)
  //   het aantal begrenst op `stock` en `stockBadge` bijwerkt (zo blijven korting en
  //   verzendkosten automatisch kloppen zonder code te herhalen).

  // Verander niets aan dit return-blok (de CodeCart webshop leest deze waarden uit):
  return {
    stockBadge,
    subtotal,
    discountAmount,
    shippingCost,
    finalTotal,
    summaryText
  };
}
