/* Cards slide in from the sides as they scroll into view, and slide back out when
   the visitor scrolls back up. Each card gets --p from 0 (off to the side) to 1 (in place). */
(function () {
  var grids = [].slice.call(document.querySelectorAll('[data-slide]'));
  if (!grids.length) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;                       // cards stay in place, no motion
  var narrow = window.matchMedia('(max-width: 820px)');
  var cards = [];
  grids.forEach(function (g) {
    var sec = g.closest('section'); if (sec) sec.classList.add('slide-clip');   // no sideways scrolling
    [].slice.call(g.children).forEach(function (c, i) { c.classList.add('slide-card'); cards.push({ el: c, i: i, grid: g }); });
  });
  var ticking = false;
  function clamp(n) { return n < 0 ? 0 : n > 1 ? 1 : n; }
  function update() {
    ticking = false;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    cards.forEach(function (c) {
      // one column on narrow screens: every card moves on its own, alternating sides
      var r = (narrow.matches ? c.el : c.grid).getBoundingClientRect();
      var p = clamp((vh * 0.96 - r.top) / (vh * 0.34));
      c.el.style.setProperty('--p', p.toFixed(3));
    });
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
})();
