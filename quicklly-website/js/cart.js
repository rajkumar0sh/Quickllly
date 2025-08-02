/* ========= CART PAGE & CHECKOUT PREP ========= */

/* --- helpers --- */
const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];

const CART_KEY = 'quicklly-cart';

const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || '[]');
const saveCart = cart => localStorage.setItem(CART_KEY, JSON.stringify(cart));

/* --- render cart items --- */
const renderCart = () => {
  const cart = getCart();
  const container = $('#cart-items');
  const emptyMsg = $('#empty-message');
  const summary = $('#cart-summary');
  const totalSpan = $('#cart-total');

  if (!container || !emptyMsg || !summary) return; // not cart.html

  // clear old
  container.innerHTML = '';

  if (cart.length === 0) {
    emptyMsg.style.display = 'block';
    summary.style.display = 'none';
    return;
  }

  emptyMsg.style.display = 'none';
  summary.style.display = 'block';

  let total = 0;

  cart.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <span>${item.name} (x${item.qty})</span>
      <span>$${(item.price * item.qty).toFixed(2)}</span>
      <button class="remove-btn neon-button" data-index="${index}">Remove</button>
    `;
    container.appendChild(row);
    total += item.price * item.qty;
  });

  totalSpan.textContent = total.toFixed(2);
};

/* --- remove item --- */
const handleRemove = () => {
  document.addEventListener('click', e => {
    if (e.target.classList.contains('remove-btn')) {
      const idx = +e.target.dataset.index;
      const cart = getCart();
      cart.splice(idx, 1);
      saveCart(cart);
      renderCart();
    }
  });
};

/* --- checkout page: populate summary --- */
const populateCheckoutSummary = () => {
  const cart = getCart();
  const list = $('#summary-list');
  const totalSpan = $('#order-total');

  if (!list || !totalSpan) return; // not checkout.html

  list.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} × ${item.qty} = $${(item.price * item.qty).toFixed(2)}`;
    list.appendChild(li);
    total += item.price * item.qty;
  });

  totalSpan.textContent = total.toFixed(2);
};

/* --- checkout form submit (demo) --- */
const handleCheckoutSubmit = () => {
  const form = $('#checkout-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Order placed! 🎉 (this is a demo)');
    saveCart([]); // empty cart
    location.href = 'index.html';
  });
};

/* ========= INIT ========= */
document.addEventListener('DOMContentLoaded', () => {
  renderCart();
  handleRemove();
  populateCheckoutSummary();
  handleCheckoutSubmit();
});