/* TSSS landing — accordion, scroll-reveal, smooth scroll */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- FAQ accordion ---------------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));

  function closeItem(item) {
    var btn = item.querySelector('.faq-item__q');
    var panel = item.querySelector('.faq-item__a');
    item.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    panel.style.maxHeight = '0px';
  }

  function openItem(item) {
    var btn = item.querySelector('.faq-item__q');
    var panel = item.querySelector('.faq-item__a');
    item.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    panel.style.maxHeight = panel.scrollHeight + 'px';
  }

  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-item__q');
    var panel = item.querySelector('.faq-item__a');

    // sync initial state (first item is pre-opened in markup)
    if (item.classList.contains('is-open')) {
      panel.style.maxHeight = panel.scrollHeight + 'px';
    } else {
      panel.style.maxHeight = '0px';
    }

    btn.addEventListener('click', function () {
      if (item.classList.contains('is-open')) {
        closeItem(item);
      } else {
        faqItems.forEach(closeItem); // accordion: one open at a time
        openItem(item);
      }
    });
  });

  // keep open panel sized correctly after resize
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      faqItems.forEach(function (item) {
        if (item.classList.contains('is-open')) {
          var panel = item.querySelector('.faq-item__a');
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }
      });
    }, 120);
  });

  /* ---------------- Scroll reveal ---------------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* ---------------- Hero title: scale each line edge-to-edge ---------------- */
  var heroTitle = document.querySelector('.hero__title');
  if (heroTitle) {
    var fitLines = Array.prototype.slice.call(heroTitle.querySelectorAll('.fit-line'));

    var fitHeroTitle = function () {
      var width = heroTitle.clientWidth;
      if (!width || !fitLines.length) return;
      fitLines.forEach(function (line) {
        line.style.fontSize = '100px'; // stable reference for measuring natural width
        var natural = line.scrollWidth;
        if (!natural) return;
        var size = (width / natural) * 100;
        size = Math.max(18, Math.min(size, 120));
        line.style.fontSize = size + 'px';
      });
    };

    fitHeroTitle();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitHeroTitle); // re-fit once the real webfont swaps in
    }

    var heroResizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(heroResizeTimer);
      heroResizeTimer = setTimeout(fitHeroTitle, 120);
    });
  }

  /* ---------------- Smooth scroll to #start-test ---------------- */
  document.querySelectorAll('a[href="#start-test"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.getElementById('start-test');
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  });
})();
