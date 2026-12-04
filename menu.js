/* Mobile menu behaviour: opens from the hamburger and closes itself when a link is chosen,
   when the visitor taps outside, presses Escape, or the screen grows past the phone layout. */
(function () {
  var nav = document.querySelector('nav');
  var btn = nav && nav.querySelector('.hamburger');
  var menu = nav && nav.querySelector('.nav-links');
  if (!btn || !menu) return;

  function isOpen() { return nav.classList.contains('menu-open'); }
  function setOpen(open) {
    nav.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!isOpen()); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', function (e) { if (isOpen() && !nav.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { setOpen(false); btn.focus(); } });
  // also close when the section changes via the address bar, and when the hamburger itself disappears
  window.addEventListener('hashchange', function () { setOpen(false); });
  window.addEventListener('pageshow', function () { setOpen(false); });   // back button restores a closed menu
  function onResize() { if (isOpen() && getComputedStyle(btn).display === 'none') setOpen(false); }
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', function () { setOpen(false); });
})();
