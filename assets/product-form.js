/* Product form - variant change, add to cart feedback */
(function () {
  'use strict';
  var form = document.querySelector('form[action*="/cart/add"]');
  if (!form) return;
  var variantSelect = form.querySelector('[name="id"]');
  if (variantSelect) {
    variantSelect.addEventListener('change', function () {
      var opt = variantSelect.options[variantSelect.selectedIndex];
      if (opt && opt.dataset.price) {
        var priceEl = document.querySelector('.product__price .price');
        if (priceEl) priceEl.textContent = opt.dataset.price;
      }
    });
  }
  form.addEventListener('submit', function () {
    var btn = form.querySelector('[type="submit"]');
    if (btn) {
      btn.disabled = true;
      btn.dataset.loadingText = btn.textContent;
      btn.textContent = btn.dataset.loadingText || 'Adding...';
    }
  });
})();
