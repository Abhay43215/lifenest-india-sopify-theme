/* Hero typing animation - optional */
(function () {
  'use strict';
  var el = document.querySelector('.hero__title [data-typing]');
  if (!el) return;
  var text = el.getAttribute('data-typing') || el.textContent;
  var speed = parseInt(el.getAttribute('data-typing-speed'), 10) || 80;
  el.textContent = '';
  el.classList.add('typing-cursor');
  var i = 0;
  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      el.classList.remove('typing-cursor');
      setTimeout(function () {
        el.classList.add('typing-cursor');
        i = 0;
        el.textContent = '';
        type();
      }, 2000);
    }
  }
  setTimeout(type, 800);
})();
