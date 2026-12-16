/**
 * BLOK 3 — Oefening 1: Interfaces, Optionele Properties (?) & Union Types
 * Draai dit bestand met:
 *   npx tsx blok-3/exercises/01-interfaces-and-unions.ts
 *
 * Korte uitleg:
 * - `interface`: beschrijft de vaste vorm (eigenschappen & types) van een object.
 * - Optioneel veld (`?`): een eigenschap zoals `discountCode?: string` mag weggelaten worden.
 * - Union type (`|`): staat alleen specifieke keuzes of meerdere types toe, bijv. `'customer' | 'admin'`.
 * - Getypeerde functie: `(param: Type): ReturnType` — vermijd `any`, anders zet je het vangnet uit.
 *
 * Meer uitleg:
 * - Everyday Types (interfaces, unions, `?`): https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
 */

// 1. WORKED EXAMPLE: Union type + Interface met een optioneel veld
type UserRole = 'customer' | 'admin';

interface CodeCartUser {
  id: number;
  email: string;
  role: UserRole;
  discountCode?: string; // Optioneel veld: mag weggelaten worden!
}

function formatWelcomeBanner(user: CodeCartUser): string {
  if (user.discountCode) {
    return `Welkom ${user.email} (${user.role}) — Actieve code: ${user.discountCode}`;
  }
  return `Welkom ${user.email} (${user.role})`;
}

const demoCustomer: CodeCartUser = {
  id: 1,
  email: 'starter@codecart.nl',
  role: 'customer'
};
console.log(formatWelcomeBanner(demoCustomer));

// 2. JOUW BEURT (TODO):
// a) Maak een union type 'OrderStatus' dat alleen 'draft' | 'paid' | 'shipped' toestaat.
// b) Maak een interface 'OrderSummary' met:
//    - orderId: string
//    - totalAmount: number
//    - status: OrderStatus
//    - trackingCode?: string (optioneel!)
// c) Schrijf een getypeerde functie 'describeOrder(order: OrderSummary): string'
//    en test bewust wat Error Lens doet als je status: 'verloren' probeert mee te geven!

type OrderStatus = 'draft' | 'paid' | 'shipped';

interface OrderSummary {
  orderId: string;
  totalAmount: number;
  status: OrderStatus;
  trackingCode?: string;
}

function describeOrder(order: OrderSummary): string {
  return 'verloren';
}
