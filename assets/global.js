/* LifeNest - Global JS */
(function () {
  'use strict';

  // Fade-in on scroll
  const fadeEls = document.querySelectorAll('.fade-in');
  const observerOptions = { root: null, rootMargin: '0px 0px -60px 0px', threshold: 0.1 };
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  fadeEls.forEach(function (el) { observer.observe(el); });

  // Mobile menu toggle
  const menuToggle = document.querySelector('[data-mobile-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () { mobileMenu.classList.add('is-open'); });
    document.querySelectorAll('[data-mobile-menu-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { mobileMenu.classList.remove('is-open'); });
    });
  }

  // Cart drawer
  const cartDrawer = document.getElementById('cart-drawer');
  const cartOverlay = document.querySelector('.cart-drawer__overlay');
  const openCartButtons = document.querySelectorAll('[data-open-cart]');
  const closeCartButtons = document.querySelectorAll('[data-close-cart]');
  if (cartDrawer) {
    openCartButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        cartDrawer.classList.add('is-open');
        if (cartOverlay) cartOverlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });
    function closeCart() {
      cartDrawer.classList.remove('is-open');
      if (cartOverlay) cartOverlay.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    closeCartButtons.forEach(function (btn) { btn.addEventListener('click', closeCart); });
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
  }

  // Accordion toggle (product FAQs, etc.)
  document.querySelectorAll('[data-accordion-trigger]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var content = this.nextElementSibling;
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      content.hidden = expanded;
    });
  });
})();
