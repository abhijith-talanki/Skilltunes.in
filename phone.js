/* Phone screens: on small screens the two back phones slide out from behind the
   middle one as the visitor scrolls, and tuck back in when they scroll up. */
(function () {
  var stack = document.querySelector('.phone-stack');
  if (!stack) return;
  var small = window.matchMedia('(max-width: 640px)');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ticking = false;

  function clamp(n) { return n < 0 ? 0 : n > 1 ? 1 : n; }
  function update() {
    ticking = false;
    if (!small.matches || reduce.matches) { stack.style.removeProperty('--p'); return; }
    var r = stack.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var centre = r.top + r.height / 2;
    // stacked while the phone is low on the screen, fully fanned once it reaches the upper middle
    stack.style.setProperty('--p', clamp((vh * 0.95 - centre) / (vh * 0.42)).toFixed(3));
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  if (small.addEventListener) { small.addEventListener('change', request); reduce.addEventListener('change', request); }
  update();
})();
