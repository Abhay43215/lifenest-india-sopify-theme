/* Product gallery - thumbnails and zoom */
(function () {
  'use strict';
  var main = document.querySelector('.product__media-main img');
  var thumbs = document.querySelectorAll('.product__media-thumbs img');
  if (main && thumbs.length) {
    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        thumbs.forEach(function (t) { t.classList.remove('is-active'); });
        thumb.classList.add('is-active');
        main.src = thumb.dataset.fullSize || thumb.src;
        main.alt = thumb.alt;
      });
    });
  }
})();
