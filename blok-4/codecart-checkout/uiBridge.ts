import { CartItem, Product } from '../../blok-3/codecart-ts-cart/models/shopTypes';
import { PaymentMethod } from './helpers/shopSimulator';
import { CheckoutService } from './services/checkoutService';

const mouse: Product = {
  id: 103,
  name: 'Draadloze Ergonomische Muis',
  category: 'Accessoires',
  price: 49.5,
  stock: 12
};
const cable: Product = {
  id: 105,
  name: 'Thunderbolt 4 Kabel',
  category: 'Kabels & Hubs',
  price: 24.95,
  stock: 18
};
const keyboard: Product = {
  id: 101,
  name: 'Mechanisch Toetsenbord RGB',
  category: 'Accessoires',
  price: 89.95,
  stock: 5
};
const soldOutInWarehouseDock: Product = {
  id: 102,
  name: 'USB-C Triple Display Dock',
  category: 'Kabels & Hubs',
  price: 119.0,
  stock: 2
};

const scenarios: Record<string, CartItem[]> = {
  normal: [
    { product: mouse, quantity: 1 },
    { product: cable, quantity: 1 }
  ],
  highValue: [{ product: keyboard, quantity: 3 }],
  warehouseOut: [{ product: soldOutInWarehouseDock, quantity: 1 }],
  empty: [{ product: mouse, quantity: 0 }]
};

const service = new CheckoutService();

const scenarioSelect = document.querySelector<HTMLSelectElement>('#scenario-select')!;
const emailInput = document.querySelector<HTMLInputElement>('#email-input')!;
const paymentSelect = document.querySelector<HTMLSelectElement>('#payment-select')!;
const giftwrapCheckbox = document.querySelector<HTMLInputElement>('#giftwrap-checkbox')!;
const checkoutBtn = document.querySelector<HTMLButtonElement>('#checkout-btn')!;

const statusIndicator = document.querySelector<HTMLParagraphElement>('#status-indicator')!;
const confirmationBox = document.querySelector<HTMLDivElement>('#confirmation-box')!;
const confStatus = document.querySelector<HTMLElement>('#conf-status')!;
const confOrder = document.querySelector<HTMLElement>('#conf-order')!;
const confAmount = document.querySelector<HTMLElement>('#conf-amount')!;
const confMessage = document.querySelector<HTMLDivElement>('#conf-message')!;

checkoutBtn.addEventListener('click', async () => {
  checkoutBtn.disabled = true;
  statusIndicator.textContent = '⏳ Magazijnvoorraad & betaling worden gecontroleerd (await)...';
  confMessage.style.display = 'none';

  try {
    const result = await service.validateAndCheckout({
      customerEmail: emailInput.value,
      items: scenarios[scenarioSelect.value] ?? [],
      giftWrap: giftwrapCheckbox.checked,
      paymentMethod: paymentSelect.value as PaymentMethod
    });

    statusIndicator.textContent = 'Verwerking afgerond:';
    confirmationBox.style.display = 'block';

    confStatus.textContent = result.status.toUpperCase();
    confOrder.textContent = result.orderNumber;
    confAmount.textContent = `€${result.paidAmount.toFixed(2)}`;

    confMessage.style.display = 'block';
    confMessage.className = `alert ${result.status === 'confirmed' ? 'alert-success' : 'alert-error'}`;
    confMessage.textContent = result.message;
  } catch (error) {
    statusIndicator.textContent = 'Ongevangen fout opgetreden:';
    confirmationBox.style.display = 'none';
    confMessage.style.display = 'block';
    confMessage.className = 'alert alert-error';
    const detail = error instanceof Error ? error.message : String(error);
    confMessage.textContent = `Ongevangen Error in validateAndCheckout ("${detail}"). Vang fouten af met try / catch in checkoutService.ts!`;
  } finally {
    checkoutBtn.disabled = false;
  }
});
