import { CartItem, Coupon, Product } from '../models/shopTypes';

/**
 * PRAKTIJKOPDRACHT BLOK 3 — Modulaire TypeScript `ShoppingCart` class
 *
 * Merk op hoeveel deze opbouw lijkt op een Playwright Page Object (`export class CartPage { ... }`)!
 * Controleer je werk met:
 *   npm run typecheck
 *   npm run check:blok3o
 *
 * Spiekbriefje:
 * - `class`: bundelt eigen data (`private items`) en methodes (`addItem`, `getSubtotal`) in één bouwsteen.
 * - `constructor(...)`: draait één keer bij `new ShoppingCart(...)` om beginwaarden in te stellen.
 * - `this`: verwijst binnen een methode naar de data en methodes van dit specifieke winkelmand-object.
 * - `void`: return-type van een methode die iets uitvoert, maar geen waarde teruggeeft.
 * - Naslag: https://www.typescriptlang.org/docs/handbook/2/classes.html · https://javascript.info/try-catch
 */
export class ShoppingCart {
  private items: CartItem[] = [];
  private activeCoupon: Coupon | undefined = undefined;
  private customerEmail: string;

  constructor(customerEmail: string) {
    this.customerEmail = customerEmail;
  }

  getCustomerEmail(): string {
    return this.customerEmail;
  }

  getItems(): CartItem[] {
    return this.items;
  }

  // =========================================================================
  // STAP 1 — WORKED EXAMPLE: Veilig toevoegen met runtime validatie (throw)
  // =========================================================================
  addItem(product: Product, quantity: number): void {
    if (quantity <= 0) {
      throw new Error('Aantal moet minimaal 1 zijn.');
    }

    const existing = this.items.find((item) => item.product.id === product.id);
    const newTotalQty = (existing ? existing.quantity : 0) + quantity;

    if (newTotalQty > product.stock) {
      throw new Error(
        `Onvoldoende voorraad voor ${product.name} (gevraagd: ${newTotalQty}, voorraad: ${product.stock}).`
      );
    }

    if (existing) {
      existing.quantity = newTotalQty;
    } else {
      this.items.push({ product, quantity });
    }
  }

  getSubtotal(): number {
    let total = 0;
    for (const item of this.items) {
      total += item.product.price * item.quantity;
    }
    return total;
  }

  // =========================================================================
  // STAP 2 — FADED GUIDANCE: Verwijder een artikel op basis van productId
  // =========================================================================
  removeItemById(productId: number): void {
    // TODO: Gebruik `this.items = this.items.filter(...)` zodat alleen items
    //       overblijven waarvan `item.product.id !== productId`
    this.items = this.items.filter((product) => product.product.id !== productId);
  }

  // =========================================================================
  // STAP 3 — ZELFSTANDIG: Kortingscode valideren & totaalbedrag na korting
  // =========================================================================
  /**
   * Past een Coupon toe en geeft het NIEUWE totaalbedrag (na korting) terug:
   * 1. Als `coupon.isExpired === true`, gooi dan een fout met `throw new Error(...)`!
   * 2. Als het winkelmandje leeg is (`this.getSubtotal() === 0`), gooi ook een `Error`!
   * 3. Sla de geldige coupon op in `this.activeCoupon = coupon`.
   * 4. Geef het nieuwe eindbedrag terug (tip: werk `getFinalTotal()` hieronder uit
   *    en roep `return this.getFinalTotal();` aan zodat je de kortingsformule maar op 1 plek schrijft!).
   */
  applyCoupon(coupon: Coupon): number {
    if (coupon.isExpired === true) {
      throw new Error('coupon is verlopen :(');
    } else {
      this.activeCoupon = coupon;
    }
    if (this.getSubtotal() === 0) {
      throw new Error('Het winkelmandje is leeg');
    }

    // TODO: Implementeer de controles (throw new Error), sla activeCoupon op en return het eindbedrag
    return this.getFinalTotal();
  }

  /**
   * Berekent het eindbedrag na toepassing van `this.activeCoupon` (als die aanwezig is):
   * - Geen actieve coupon of subtotaal === 0 -> geef `subtotal` terug.
   * - `coupon.type === 'percentage'` -> trek `subtotal * (coupon.value / 100)` af.
   * - `coupon.type === 'fixed'` -> trek `coupon.value` af.
   * - Zorg dat het eindbedrag nooit onder `0` duikt (bijv. met `Math.max(0, subtotal - discount)`).
   */
  getFinalTotal(): number {
    const coupon = this.activeCoupon;
    const subtotal = this.getSubtotal();

    if (!coupon || subtotal === 0) {
      return subtotal;
    }
    if (coupon.type === 'percentage') {
      return Math.max(0, subtotal - subtotal * (coupon.value / 100));
    } else if (coupon.type === 'fixed') {
      return Math.max(0, subtotal - coupon.value);
    }
    // TODO: Bereken het eindbedrag rekening houdend met `this.activeCoupon`
    else {
      return this.getSubtotal();
    }
  }

  /**
   * Geeft `true` terug als `this.getFinalTotal() >= 50`, anders `false`.
   */
  isEligibleForFreeShipping(): boolean {
    if (this.getFinalTotal() >= 50) {
      return true;
    } else {
      return false;
    }
    // TODO: Pas aan zodat bedragen vanaf €50,- recht geven op gratis verzending
    return false;
  }
}
