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

window.addEventListener('load', initReveal);

/* Bag */
let count = 0;
function addToBag(name) {
  count++;
  const bagCount = document.getElementById('bag-count');
  if (bagCount) bagCount.textContent = count;
  showToast(name + ' added to bag ✓');
}

/* Toast */
let tt;
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    // Create toast if it doesn't exist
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
