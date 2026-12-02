// Scroll reveal + count-up numbers + screenshot galleries. The page works fine without this file.
// Screenshot galleries: thumbnails swap the big image (links still open the full image without JS).
document.querySelectorAll('.shot').forEach(function (shot) {
  var main = shot.querySelector('.shot-main');
  if (!main) return;
  shot.querySelectorAll('.thumb').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      main.src = a.getAttribute('href');
      main.alt = a.dataset.alt || '';
      shot.querySelectorAll('.thumb').forEach(function (t) { t.classList.remove('is-active'); });
      a.classList.add('is-active');
    });
  });
});

(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce) {
    // Stop the SVG route dot from moving for people who prefer less motion.
    document.querySelectorAll('animateMotion').forEach(function (el) { el.remove(); });
    return;
  }
  if (!('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('js');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  document.querySelectorAll('[data-count]').forEach(function (el) {
    var target = +el.dataset.count, suffix = el.dataset.suffix || '', t0 = null;
    var seen = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      seen.disconnect();
      function tick(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / 1100, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : '');
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    seen.observe(el);
  });
})();
