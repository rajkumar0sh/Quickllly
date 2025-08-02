/* ========= GLOBAL HELPERS ========= */

/* --- small reusable utils --- */
const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];

/* --- cart backed by localStorage --- */
const CART_KEY = 'quicklly-cart';

const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || '[]');
const saveCart = cart => localStorage.setItem(CART_KEY, JSON.stringify(cart));

/* ========= HEADER ACTIVE LINK ========= */
const setActiveNav = () => {
  const current = location.pathname.split('/').pop() || 'index.html';
  $$('.site-header nav a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === current);
  });
};

/* ========= PRICE-RANGE FILTER (products.html) ========= */
const initPriceFilter = () => {
  const range = $('#priceRange');
  const value = $('#priceValue');
  if (!range || !value) return;

  const update = () => {
    const max = +range.value;
    value.textContent = '$' + max;
    $$('.product-card').forEach(card => {
      const price = +card.dataset.price;
      card.style.display = price <= max ? '' : 'none';
    });
  };
  range.addEventListener('input', update);
  update(); // run once
};

/* ========= ADD-TO-CART HANDLERS ========= */
const handleAddToCart = () => {
  $$('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id   = btn.dataset.id;
      const name = btn.dataset.name;
      const price = +btn.dataset.price;
      const qty   = 1;

      const cart = getCart();
      const existing = cart.find(i => i.id === id);
      if (existing) {
        existing.qty += qty;
      } else {
        cart.push({ id, name, price, qty });
      }
      saveCart(cart);
      btn.textContent = 'Added ✓';
      setTimeout(() => btn.textContent = 'Add to Cart', 1200);
    });
  });
};

/* ========= ON DOM READY ========= */
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initPriceFilter();
  handleAddToCart();
});