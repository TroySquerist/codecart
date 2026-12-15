import { CartItem, Product } from '../../../blok-3/codecart-ts-cart/models/shopTypes';
import {
  PaymentMethod,
  simulatePaymentStep,
  verifyStockInWarehouse,
  wait
} from '../helpers/shopSimulator';

/**
 * EINDOPDRACHT BLOK 4 — Zelfstandige CodeCart `CheckoutService` + Pull Request
 *
 * Maak eerst je eigen feature branch aan:
 *   git switch -c feature/checkout-<jouw-voornaam>
 *
 * Controleer je werk met:
 *   npm run typecheck
 *   npm run check:blok4
 *
 * Spiekbriefje:
 * - `async methode(...): Promise<OrderConfirmation>` -> geeft altijd een Promise met een OrderConfirmation terug.
 * - Vergeet `await` niet voor `verifyStockInWarehouse(...)` en `simulatePaymentStep(...)`!
 * - Zet de flow in `try { ... } catch (error) { ... }` zodat elke `throw new Error(...)` netjes `{ status: 'failed', ... }` wordt.
 * - Naslag: https://javascript.info/async-await
 */

export interface OrderConfirmation {
  orderNumber: string;
  paidAmount: number;
  status: 'confirmed' | 'failed';
  message: string;
}

// De interface CheckoutInput voor jouw eindopdracht:
export interface CheckoutInput {
  customerEmail: string;
  items: CartItem[];
  giftWrap?: boolean;
  paymentMethod: PaymentMethod;
}

export class CheckoutService {
  // =========================================================================
  // WORKED EXAMPLE — Bestudeer hoe async/await + Promise<OrderConfirmation> werken
  // =========================================================================
  async placeSimpleOrder(items: CartItem[], totalAmount: number): Promise<OrderConfirmation> {
    if (items.length === 0) {
      throw new Error('Kan geen lege winkelmand afrekenen.');
    }

    for (const item of items) {
      const available = await verifyStockInWarehouse(item.product.id, item.quantity);
      if (!available) {
        return {
          orderNumber: 'N/A',
          paidAmount: 0,
          status: 'failed',
          message: `Helaas, ${item.product.name} is net niet meer op voorraad in het magazijn.`
        };
      }
    }

    await wait(250);
    return {
      orderNumber: `CC-${Date.now()}`,
      paidAmount: totalAmount,
      status: 'confirmed',
      message: `Bestelling bevestigd! Betaald: €${totalAmount.toFixed(2)}`
    };
  }

  // =========================================================================
  // DEEL 1 (VERPLICHT) — Implementeer zelfstandig `validateAndCheckout`
  // =========================================================================
  /**
   * Acceptatiecriteria (User Story):
   * 1. Filter eerst alle items met `item.quantity <= 0` weg met `.filter()`.
   * 2. Blijven er 0 geldige items over? Gooi dan een `Error('Winkelmand is leeg.')`
   *    (of vang hem in je eigen `try / catch` op zodat er `status: 'failed'` uitkomt!).
   *    LET OP: Zorg dat deze methode bij fouten ALTIJD netjes een `OrderConfirmation`
   *    met `{ orderNumber: 'N/A', paidAmount: 0, status: 'failed', message: ... }` teruggeeft
   *    door een `try / catch`-blok te gebruiken!
   * 3. Controleer voor elk geldig item met `await verifyStockInWarehouse(item.product.id, item.quantity)`
   *    of er voorraad is. Zo niet: geef `status: 'failed'` terug met een duidelijke melding.
   * 4. Bereken het totaalbedrag (`item.product.price * item.quantity` optellen) en tel er
   *    `€2.95` bij op als `input.giftWrap === true`.
   * 5. Betaalregel: bij `input.paymentMethod === 'achteraf'` mag het totaalbedrag NIET `>= 250` zijn!
   *    Is het bedrag `250` of hoger? Gooi dan een `Error('Achteraf betalen mag alleen onder €250,-')`.
   * 6. Roep `await simulatePaymentStep(totalAmount, input.paymentMethod)` aan.
   * 7. Geef bij succes een `OrderConfirmation` terug met:
   *    - `orderNumber` dat begint met `'CC-'`
   *    - `paidAmount`: het berekende totaalbedrag
   *    - `status`: `'confirmed'`
   *    - `message`: een duidelijke bevestigingstekst voor de klant
   */
  async validateAndCheckout(input: CheckoutInput): Promise<OrderConfirmation> {
    // TODO: Bouw hier zelfstandig de volledige asynchrone checkout-stroom (met try / catch)!
    return {
      orderNumber: 'N/A',
      paidAmount: 0,
      status: 'failed',
      message: 'TODO: Implementeer validateAndCheckout in checkoutService.ts'
    };
  }

  // =========================================================================
  // DEEL 2 (STRETCH GOAL / BONUS VOOR SNELLE LOPERS)
  // =========================================================================
  /**
   * Wacht 200ms (`await wait(200)`) en geeft alle producten uit `catalog` terug die:
   * - in dezelfde `category` vallen als `soldOutProduct`
   * - NIET hetzelfde `id` hebben als `soldOutProduct`
   * - op voorraad zijn (`stock > 0`)
   */
  async findAlternativeProducts(soldOutProduct: Product, catalog: Product[]): Promise<Product[]> {
    await wait(200);
    // Optionele bonus:
    return [];
  }
}
