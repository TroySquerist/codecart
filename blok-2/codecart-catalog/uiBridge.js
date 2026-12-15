import {
  findProductById,
  getAvailableProducts,
  getCartSummary,
  searchProductsByCategory
} from './cartLogic.js';
import { codeCartCatalog } from './catalogData.js';

const categorySelect = document.querySelector('#category-select');
const inStockCheckbox = document.querySelector('#in-stock-only');
const catalogGrid = document.querySelector('#catalog-grid');
const cartCountBadge = document.querySelector('#cart-count-badge');
const cartItemsList = document.querySelector('#cart-items-list');
const cartSubtotalEl = document.querySelector('#cart-subtotal');
const cartFreeShippingEl = document.querySelector('#cart-free-shipping');
const clearCartBtn = document.querySelector('#clear-cart-btn');
const feedbackBox = document.querySelector('#feedback-box');

let cartItems = [];

function showFeedback(message) {
  feedbackBox.style.display = 'block';
  feedbackBox.textContent = message;
}

function hideFeedback() {
  feedbackBox.style.display = 'none';
}

function handleAddToCart(productId) {
  hideFeedback();
  const product = findProductById(codeCartCatalog, productId);

  if (!product) {
    showFeedback(
      `findProductById(${productId}) gaf nog 'undefined' terug. Implementeer Level 2 in cartLogic.js!`
    );
    return;
  }

  if (Array.isArray(product)) {
    showFeedback(
      `findProductById(${productId}) gaf een array terug i.p.v. één product-object. Gebruik .find() i.p.v. .filter()!`
    );
    return;
  }

  const existing = cartItems.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cartItems.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      quantity: 1
    });
  }
  renderCart();
}

function renderCatalog() {
  let visibleProducts = searchProductsByCategory(codeCartCatalog, categorySelect.value) ?? [];
  if (inStockCheckbox.checked) {
    visibleProducts = getAvailableProducts(visibleProducts) ?? [];
  }

  catalogGrid.innerHTML = visibleProducts
    .map(
      (product) => `
      <article class="product-card" data-testid="product-${product.id}">
        <div>
          <span class="badge ${product.stock > 0 ? 'badge-success' : 'badge-danger'}">
            ${product.stock > 0 ? `${product.stock} op voorraad` : 'Uitverkocht'}
          </span>
          <p class="muted" style="margin: 0.5rem 0 0.2rem">${product.category}</p>
          <h3 style="margin: 0; font-size: 1rem">${product.name}</h3>
        </div>
        <div>
          <div class="price-tag" style="margin-bottom: 0.6rem">€${product.price.toFixed(2)}</div>
          <button
            class="btn"
            style="width: 100%"
            data-product-id="${product.id}"
            ${product.stock === 0 ? 'disabled' : ''}
          >
            + In winkelmand
          </button>
        </div>
      </article>
    `
    )
    .join('');

  catalogGrid.querySelectorAll('button[data-product-id]').forEach((btn) => {
    btn.addEventListener('click', () => handleAddToCart(Number(btn.dataset.productId)));
  });
}

function renderCart() {
  if (cartItems.length === 0) {
    cartItemsList.innerHTML = '<p class="muted">Je winkelmand is nog leeg.</p>';
  } else {
    cartItemsList.innerHTML = cartItems
      .map(
        (item) => `
        <div class="summary-row">
          <span>${item.quantity}x ${item.name}</span>
          <span>€${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      `
      )
      .join('');
  }

  const summary = getCartSummary(cartItems) ?? {
    itemCount: 0,
    subtotal: 0,
    freeShipping: false
  };

  cartCountBadge.textContent = `${summary.itemCount} stuks`;
  cartSubtotalEl.textContent = `€${Number(summary.subtotal).toFixed(2)}`;
  cartFreeShippingEl.textContent =
    summary.itemCount === 0
      ? '— (mandje is leeg)'
      : summary.freeShipping
        ? 'Ja (Gratis!)'
        : 'Nee (€4.95)';
}

categorySelect.addEventListener('change', renderCatalog);
inStockCheckbox.addEventListener('change', renderCatalog);
clearCartBtn.addEventListener('click', () => {
  cartItems = [];
  hideFeedback();
  renderCart();
});

renderCatalog();
renderCart();
