// =============================================
//  ONE PIECE THEME - JavaScript
// =============================================

document.addEventListener('DOMContentLoaded', function () {

  // ---- SCROLL TO TOP ----
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('visible', window.scrollY > 400);
    });
    scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ---- FADE UP ANIMATIONS ----
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 100);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    fadeEls.forEach(el => observer.observe(el));
  }

  // ---- ADD TO CART (AJAX) ----
  window.addToCart = function (variantId, quantity = 1) {
    fetch('/cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: variantId, quantity })
    })
      .then(res => res.json())
      .then(item => {
        showCartNotification(item.title);
        updateCartCount();
      })
      .catch(err => console.error('Error adding to cart:', err));
  };

  // ---- CART COUNT UPDATE ----
  function updateCartCount() {
    fetch('/cart.js')
      .then(res => res.json())
      .then(cart => {
        const count = document.querySelector('.cart-count');
        if (count) {
          count.textContent = cart.item_count;
          count.style.display = cart.item_count > 0 ? 'flex' : 'none';
        }
      });
  }

  // ---- NOTIFICATION TOAST ----
  function showCartNotification(title) {
    const existing = document.querySelector('.cart-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'cart-toast';
    toast.innerHTML = `
      <span>⚓</span>
      <div>
        <strong>¡Añadido!</strong>
        <p>${title}</p>
      </div>
      <a href="/cart">Ver carrito →</a>
    `;
    toast.style.cssText = `
      position: fixed; bottom: 30px; left: 30px; z-index: 9999;
      background: rgba(10,15,44,0.97); border: 1px solid rgba(200,134,10,0.6);
      border-radius: 8px; padding: 16px 20px; display: flex; align-items: center;
      gap: 14px; box-shadow: 0 10px 40px rgba(0,0,0,0.5);
      animation: toastIn 0.4s ease; max-width: 320px;
      font-family: 'Raleway', sans-serif;
    `;

    const style = document.createElement('style');
    style.textContent = `
      @keyframes toastIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      .cart-toast span { font-size: 1.5rem; }
      .cart-toast strong { color: #F0B429; font-size: 0.9rem; display: block; }
      .cart-toast p { color: rgba(245,237,214,0.75); font-size: 0.82rem; margin: 2px 0 0; }
      .cart-toast a { color: #C8860A; font-size: 0.8rem; text-decoration: none; white-space: nowrap; font-weight: 600; }
      .cart-toast a:hover { color: #FFD700; }
    `;
    document.head.appendChild(style);
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = 'opacity 0.3s, transform 0.3s';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // ---- HEADER SCROLL EFFECT ----
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 50
        ? '0 4px 30px rgba(0,0,0,0.5)'
        : 'none';
    });
  }

});
