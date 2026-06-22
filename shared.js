/* Scroll reveal */
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.1 });

function initReveal() {
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  /* Fire reveals already in viewport */
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
  });
}

/* Cart State Management */
function getCart() {
  const cart = localStorage.getItem('lumara_cart');
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem('lumara_cart', JSON.stringify(cart));
  updateBagCount();
}

function getCartCount() {
  return getCart().reduce((acc, item) => acc + item.quantity, 0);
}

function updateBagCount() {
  const count = getCartCount();
  const bagCounts = document.querySelectorAll('#bag-count'); // There might be multiple or we just want to update all instances
  bagCounts.forEach(el => el.textContent = count);
}

// Ensure the product object passed has: id, name, price, img, variant (optional)
function addToBag(product) {
  const cart = getCart();
  // We identify items by id. For now, variant is hardcoded as 'Standard Wood' if omitted.
  const variant = product.variant || 'Standard Wood';
  
  const existingIndex = cart.findIndex(i => i.id === product.id && i.variant === variant);
  
  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      variant: variant,
      quantity: 1
    });
  }
  
  saveCart(cart);
  showToast(product.name + ' added to bag ✓');
}

/* Toast */
let tt;
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.innerHTML = `
      <div class="flex items-center gap-3 text-sm font-bold shadow-2xl px-6 py-4 rounded-full"
           style="background:var(--ink); color:white; border:2px solid var(--ink);">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        <span id="toast-msg"></span>
      </div>
    `;
    document.body.appendChild(t);
  }
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  clearTimeout(tt);
  tt = setTimeout(() => t.classList.remove('show'), 2800);
}

/* Newsletter */
function handleSubscribe(e) {
  if (e) e.preventDefault();
  const btn = document.getElementById('nl-btn');
  if (btn) {
    btn.textContent = "You're in! ✓";
    btn.style.background = '#333';
    btn.disabled = true;
    const emailIn = document.getElementById('nl-email');
    if (emailIn) emailIn.value = '';
    setTimeout(() => {
      btn.textContent = 'Join the List';
      btn.style.background = '';
      btn.disabled = false;
    }, 4000);
  }
}

window.addEventListener('load', () => {
  initReveal();
  updateBagCount();

  // Setup Bag button navigation
  const bagBtns = document.querySelectorAll('#bag-btn');
  bagBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.href = 'cart.html';
    });
  });
});
