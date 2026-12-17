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
  // WORKED EXAMPLE — Bestudeer hoe async/await + try/catch + Promise<OrderConfirmation> werken
  // =========================================================================
  async placeSimpleOrder(items: CartItem[], totalAmount: number): Promise<OrderConfirmation> {
    try {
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
        orderNumber: `CC-${Date.now()}`, // Uniek nummer op basis van huidig tijdstip
        paidAmount: totalAmount,
        status: 'confirmed',
        message: `Bestelling bevestigd! Betaald: €${totalAmount.toFixed(2)}`
      };
    } catch (error) {
      return {
        orderNumber: 'N/A',
        paidAmount: 0,
        status: 'failed',
        message: error instanceof Error ? error.message : 'Onbekende fout tijdens afrekenen.'
      };
    }
  }

  // =========================================================================
  // DEEL 1 (VERPLICHT) — Implementeer zelfstandig `validateAndCheckout`
  // =========================================================================
  /**
   * Acceptatiecriteria (User Story):
   * Algemeen — Foutafhandeling:
   *   Wikkel de volledige body van deze methode in één `try { ... } catch (error) { ... }`-blok
   *   (net zoals in `placeSimpleOrder` hierboven). Geef in `catch` altijd een nette `OrderConfirmation`
   *   terug met `{ orderNumber: 'N/A', paidAmount: 0, status: 'failed', message: ... }`,
   *   zodat elke `throw new Error(...)` binnen `try` veilig wordt omgezet naar `status: 'failed'`.
   *
   * 1. Filter eerst alle items met `item.quantity <= 0` weg met `.filter()`.
   * 2. Blijven er 0 geldige items over? Gooi dan binnen je `try`-blok een `Error('Winkelmand is leeg.')`
   *    (je `catch`-blok zet die automatisch om naar `{ orderNumber: 'N/A', paidAmount: 0, status: 'failed', ... }`).
   * 3. Controleer voor elk geldig item met `await verifyStockInWarehouse(item.product.id, item.quantity)`
   *    of er voorraad is. Zo niet: gooi een `Error` met een duidelijke melding (je `catch` maakt er `status: 'failed'` van).
   * 4. Bereken het totaalbedrag (`item.product.price * item.quantity` optellen) en tel er
   *    `€2.95` bij op als `input.giftWrap === true`.
   * 5. Betaalregel: bij `input.paymentMethod === 'achteraf'` mag het totaalbedrag
   *    (inclusief eventuele cadeauverpakking!) NIET `>= 250` zijn.
   *    Is het bedrag `250` of hoger? Gooi dan een `Error('Achteraf betalen mag alleen onder €250,-')`.
   * 6. Roep `await simulatePaymentStep(totalAmount, input.paymentMethod)` aan binnen je `try / catch`
   *    (de teruggegeven transactiecode mag je optioneel opnemen in `message`).
   * 7. Geef bij succes een `OrderConfirmation` terug met:
   *    - `orderNumber` dat begint met `'CC-'`
   *    - `paidAmount`: het berekende totaalbedrag
   *    - `status`: `'confirmed'`
   *    - `message`: een duidelijke bevestigingstekst voor de klant (je mag `input.customerEmail` of de
   *      transactiecode hier optioneel in vermelden; het e-mailadres hoeft niet apart gevalideerd te worden)
   */
  async validateAndCheckout(input: CheckoutInput): Promise<OrderConfirmation> {
    // TODO: Bouw hier zelfstandig de volledige asynchrone checkout-stroom (met try / catch)!

    try {
      const items = input.items.filter((item) => item.quantity > 0);
      if (items.length === 0) {
        throw new Error('Winkelmandje is leeg');
      }
      let subtotal = 0;
      for (const item of items) {
        if ((await verifyStockInWarehouse(item.product.id, item.quantity)) === false) {
          throw new Error(`geen stock voor item ${item.product.name}`);
        }
        subtotal += item.product.price * item.quantity;
      }
      if (input.giftWrap === true) {
        subtotal += 2.95;
      }
      if (input.paymentMethod === 'achteraf' && subtotal >= 250) {
        throw new Error('Bedrag mag niet hoger dan 250 euro zijn voor achteraf betalen');
      }
      const finalmessage = await simulatePaymentStep(subtotal, input.paymentMethod);
      return {
        orderNumber: `${Math.floor(1000 + Math.random() * 9000)}`,
        paidAmount: subtotal,
        status: 'confirmed',
        message: `Bedankt voor je aankoop (${finalmessage}), de bevestiging is verstuurd naar: ${input.customerEmail}`
      };
    } catch (error) {
      return {
        orderNumber: 'N/A',
        paidAmount: 0,
        status: 'failed',
        message: error instanceof Error ? error.message : 'er is iets mis gegaan'
      };
    }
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
    const categorySame = catalog.filter((item) => item.category === soldOutProduct.category);
    return [];
  }
}
