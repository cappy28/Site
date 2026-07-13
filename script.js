// E-KAUF — shared site behaviour

document.addEventListener('DOMContentLoaded', function () {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open);
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', false);
      });
    });
  }

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero thermal reveal + temperature count-up (homepage only)
  var heroVisual = document.getElementById('heroVisual');
  if (heroVisual) {
    var tempNum = document.getElementById('tempNum');
    var tempSub = document.getElementById('tempSub');
    var runHeroReveal = function () {
      heroVisual.classList.add('revealed');
      if (prefersReduced) {
        if (tempNum) tempNum.textContent = '15';
        if (tempSub) tempSub.textContent = 'avec E-KAUF';
        return;
      }
      var start = -5, end = 15, duration = 1600, startTime = null;
      function tick(now) {
        if (startTime === null) startTime = now;
        var p = Math.min((now - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        if (tempNum) tempNum.textContent = Math.round(start + (end - start) * eased);
        if (p < 1) { requestAnimationFrame(tick); }
        else if (tempSub) { tempSub.textContent = 'avec E-KAUF'; }
      }
      requestAnimationFrame(tick);
    };
    window.addEventListener('load', function () { setTimeout(runHeroReveal, 400); });
  }

  // Generic scroll reveal for any element flagged .reveal-item
  var revealTargets = document.querySelectorAll('.reveal-item');
  if (revealTargets.length) {
    if ('IntersectionObserver' in window && !prefersReduced) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            setTimeout(function () { entry.target.classList.add('in-view'); }, i * 60);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      revealTargets.forEach(function (t) { io.observe(t); });
    } else {
      revealTargets.forEach(function (t) { t.classList.add('in-view'); });
    }
  }
});
