import { Product } from '../blok-3/codecart-ts-cart/models/shopTypes';
import {
  CheckoutInput,
  CheckoutService,
  OrderConfirmation
} from './codecart-checkout/services/checkoutService';

let passed = 0;
let failed = 0;

function check(description: string, condition: boolean, hint?: string): void {
  if (condition) {
    console.log(`✅ ${description}`);
    passed += 1;
  } else {
    console.log(`❌ ${description}`);
    if (hint) console.log(`   💡 Tip: ${hint}`);
    failed += 1;
  }
}

async function safeCheckout(
  service: CheckoutService,
  input: CheckoutInput
): Promise<{ ok: true; value: OrderConfirmation } | { ok: false; error: unknown }> {
  try {
    return { ok: true, value: await service.validateAndCheckout(input) };
  } catch (error) {
    return { ok: false, error };
  }
}

function isCleanFailure(result: OrderConfirmation): boolean {
  return (
    result.status === 'failed' &&
    result.paidAmount === 0 &&
    result.orderNumber === 'N/A' &&
    result.message.trim().length > 0 &&
    !result.message.startsWith('TODO:')
  );
}

function formatError(error: unknown): string {
  if (error instanceof Error) {
    return `${error.name}: ${error.message}`;
  }
  return String(error);
}

async function runChecks(): Promise<void> {
  console.log('\n🔎 CodeCart Self-Check — Blok 4 (Async CheckoutService)\n');

  const service = new CheckoutService();

  const mouse: Product = {
    id: 103,
    name: 'Muis',
    category: 'Accessoires',
    price: 50,
    stock: 10
  };
  const keyboard: Product = {
    id: 101,
    name: 'Toetsenbord',
    category: 'Accessoires',
    price: 100,
    stock: 10
  };
  const outOfWarehouseProduct: Product = {
    id: 102,
    name: 'USB-C Dock',
    category: 'Kabels & Hubs',
    price: 119,
    stock: 3
  };

  // 1. Succesvolle iDEAL-bestelling met cadeauverpakking (+€2.95) en weggefilterde ongeldige aantallen
  const okWithGiftWrap = await safeCheckout(service, {
    customerEmail: 'test@codecart.nl',
    items: [
      { product: mouse, quantity: 2 }, // €100
      { product: keyboard, quantity: 0 }, // moet genegeerd worden door .filter()
      { product: mouse, quantity: -1 } // negatief aantal moet ook weggefilterd worden
    ],
    giftWrap: true, // + €2.95 = €102.95
    paymentMethod: 'ideal'
  });

  check(
    'Geldige bestelling met giftWrap (+€2.95) en gefilterde 0/-1 aantallen slaagt (€102.95, CC-...)',
    okWithGiftWrap.ok &&
      okWithGiftWrap.value.status === 'confirmed' &&
      okWithGiftWrap.value.orderNumber.startsWith('CC-') &&
      Math.abs(okWithGiftWrap.value.paidAmount - 102.95) < 0.001 &&
      okWithGiftWrap.value.message.trim().length > 0 &&
      !okWithGiftWrap.value.message.startsWith('TODO:'),
    !okWithGiftWrap.ok
      ? `Ongevangen fout (${formatError(okWithGiftWrap.error)}). Wikkel je logica in een try / catch-blok.`
      : 'Filter op item.quantity > 0, tel €2.95 op bij giftWrap === true en geef een CC-... ordernummer terug.'
  );

  // 2. Succesvolle bestelling ZONDER cadeauverpakking
  const okWithoutGiftWrap = await safeCheckout(service, {
    customerEmail: 'test@codecart.nl',
    items: [{ product: keyboard, quantity: 1 }], // €100
    paymentMethod: 'ideal'
  });

  check(
    'Geldige bestelling zonder giftWrap rekent geen €2.95 extra (€100.00)',
    okWithoutGiftWrap.ok &&
      okWithoutGiftWrap.value.status === 'confirmed' &&
      okWithoutGiftWrap.value.orderNumber.startsWith('CC-') &&
      Math.abs(okWithoutGiftWrap.value.paidAmount - 100) < 0.001,
    !okWithoutGiftWrap.ok
      ? `Ongevangen fout (${formatError(okWithoutGiftWrap.error)}).`
      : 'Tel €2.95 alleen op wanneer `input.giftWrap === true`.'
  );

  // 3. Achteraf betalen ONDER €250,- moet wél slagen
  const achterafAllowed = await safeCheckout(service, {
    customerEmail: 'test@codecart.nl',
    items: [{ product: keyboard, quantity: 2 }], // €200
    paymentMethod: 'achteraf'
  });

  check(
    'Achteraf betalen onder €250,- (€200.00) slaagt met status "confirmed"',
    achterafAllowed.ok &&
      achterafAllowed.value.status === 'confirmed' &&
      Math.abs(achterafAllowed.value.paidAmount - 200) < 0.001,
    !achterafAllowed.ok
      ? `Ongevangen fout (${formatError(achterafAllowed.error)}).`
      : 'Weiger "achteraf" alleen wanneer totalAmount >= 250 (onder €250 moet achteraf betalen slagen).'
  );

  // 4. Achteraf betalen BOVEN €250,- moet geweigerd worden (status: failed)
  const achterafTooHigh = await safeCheckout(service, {
    customerEmail: 'test@codecart.nl',
    items: [{ product: keyboard, quantity: 3 }], // €300
    paymentMethod: 'achteraf'
  });

  check(
    'Achteraf betalen boven €250,- (€300) wordt netjes geweigerd (status: "failed", paidAmount: 0, orderNumber: "N/A")',
    achterafTooHigh.ok && isCleanFailure(achterafTooHigh.value),
    !achterafTooHigh.ok
      ? `Ongevangen fout (${formatError(achterafTooHigh.error)}). Vang je eigen throw op in try / catch!`
      : 'Gooi bij paymentMethod === "achteraf" && totalAmount >= 250 een Error en vang die op in try / catch.'
  );

  // 5. Grenswaarde achteraf betalen op exact €250,00
  const achterafExact250 = await safeCheckout(service, {
    customerEmail: 'test@codecart.nl',
    items: [{ product: mouse, quantity: 5 }], // exact €250.00
    paymentMethod: 'achteraf'
  });

  check(
    'Grenswaarde: achteraf betalen op exact €250.00 wordt geweigerd (gebruik >= 250, niet > 250)',
    achterafExact250.ok && isCleanFailure(achterafExact250.value),
    !achterafExact250.ok
      ? `Ongevangen fout (${formatError(achterafExact250.error)}). Vang de Error op in try / catch!`
      : 'Achteraf betalen mag alleen ONDER €250,-: controleer met `totalAmount >= 250`.'
  );

  // 6. Magazijncheck (product ID 102 is niet op voorraad in verifyStockInWarehouse)
  const warehouseFail = await safeCheckout(service, {
    customerEmail: 'test@codecart.nl',
    items: [{ product: outOfWarehouseProduct, quantity: 1 }],
    paymentMethod: 'ideal'
  });

  check(
    'Asynchrone magazijncheck (await verifyStockInWarehouse) weigert uitverkocht product 102',
    warehouseFail.ok && isCleanFailure(warehouseFail.value),
    !warehouseFail.ok
      ? `Ongevangen fout (${formatError(warehouseFail.error)}). Vang fouten af in try / catch!`
      : 'Gebruik `const inStock = await verifyStockInWarehouse(item.product.id, item.quantity)` (zonder await is een Promise altijd truthy!).'
  );

  // 7. Creditcard-daglimiet (> €1000) toetst dat `await simulatePaymentStep(...)` wordt aangeroepen & afgevangen
  //    Let op: beide productregels hebben <= 10 stuks, zodat verifyStockInWarehouse slaagt en echt simulatePaymentStep de fout gooit!
  const creditcardOverLimit = await safeCheckout(service, {
    customerEmail: 'test@codecart.nl',
    items: [
      { product: keyboard, quantity: 10 }, // €1000 (<= 10 stuks in magazijn)
      { product: mouse, quantity: 1 } // + €50 = €1050 (> €1000 creditcard-limiet)
    ],
    paymentMethod: 'creditcard'
  });

  check(
    'Betaalstap (await simulatePaymentStep) weigert creditcard boven €1000,- en vangt de Error netjes af',
    creditcardOverLimit.ok && isCleanFailure(creditcardOverLimit.value),
    !creditcardOverLimit.ok
      ? `Ongevangen fout (${formatError(creditcardOverLimit.error)}). Zet \`await simulatePaymentStep(...)\` binnen je try / catch!`
      : 'Roep `await simulatePaymentStep(totalAmount, input.paymentMethod)` aan in je try-blok en zet errors om naar status: "failed".'
  );

  // 8. Lege winkelmand (zowel alleen 0-aantallen als lege array [])
  const zeroOnlyFail = await safeCheckout(service, {
    customerEmail: 'test@codecart.nl',
    items: [{ product: mouse, quantity: 0 }],
    paymentMethod: 'ideal'
  });
  const emptyArrayFail = await safeCheckout(service, {
    customerEmail: 'test@codecart.nl',
    items: [],
    paymentMethod: 'ideal'
  });

  check(
    'Lege winkelmand ([] of alleen 0-aantallen) geeft netjes status: "failed", paidAmount: 0, orderNumber: "N/A"',
    zeroOnlyFail.ok &&
      isCleanFailure(zeroOnlyFail.value) &&
      emptyArrayFail.ok &&
      isCleanFailure(emptyArrayFail.value),
    !zeroOnlyFail.ok || !emptyArrayFail.ok
      ? 'Ongevangen fout bij lege winkelmand. Zet de check op 0 items binnen je try / catch (of return status: "failed").'
      : 'Controleer na .filter() of validItems.length === 0 en geef status: "failed", paidAmount: 0, orderNumber: "N/A" terug.'
  );

  // 9. Stabiliteitscheck voor de optionele Bonus (findAlternativeProducts)
  let alternatives: Product[] | null = null;
  let bonusError: unknown = null;
  try {
    alternatives = await service.findAlternativeProducts(mouse, [
      mouse,
      keyboard,
      outOfWarehouseProduct
    ]);
  } catch (error) {
    bonusError = error;
  }

  check(
    'Bonus-methode findAlternativeProducts draait zonder runtime-fout en geeft een array terug',
    bonusError === null && Array.isArray(alternatives),
    bonusError
      ? `Fout in findAlternativeProducts (${formatError(bonusError)}).`
      : 'Zorg dat findAlternativeProducts altijd een Product[] teruggeeft.'
  );

  // ==========================================================================
  // JOUW EXTRA TESTCASES (Testers-mindset — optionele verdieping)
  // ==========================================================================
  // Voeg hieronder zelf 2 extra async checks toe met `await` en `check(...)`.
  // Voorbeeld:
  //   const res = await safeCheckout(service, {
  //     customerEmail: 'test@codecart.nl',
  //     items: [{ product: keyboard, quantity: 10 }],
  //     paymentMethod: 'creditcard'
  //   });
  //   check('Omschrijving van je test', res.ok && res.value.status === 'confirmed');
  //
  // Ideeën:
  // 1. Achteraf betalen over de grens door cadeauverpakking: maak een product van €248,
  //    test 1x dit product met `giftWrap: true` (€250.95) en `paymentMethod: 'achteraf'`
  //    -> moet `'failed'` zijn (bewijst dat je de €250-check ná het optellen van giftWrap doet!).
  // 2. Creditcard exact op de limiet (€1000.00): test `10x keyboard` zonder `giftWrap`
  //    met `paymentMethod: 'creditcard'` -> moet `'confirmed'` zijn (`> 1000`, niet `>= 1000`).
  // 3. (Stretch Goal): controleer dat `alternatives` hierboven uit `findAlternativeProducts`
  //    exact 1 product bevat met `id === 101` (`keyboard`: zelfde categorie, ander id, stock > 0).

  console.log(`\nScore Blok 4: ${passed}/${passed + failed} checks geslaagd.\n`);
  if (failed > 0) process.exitCode = 1;
}

runChecks();
