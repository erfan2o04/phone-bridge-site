(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Star field ---------- */
  if (window.makeStars) {
    window.makeStars(document.getElementById('stars'), 70, 1405, 500);
  }

  /* ---------- Decorative mini QR (hero mockup) ---------- */
  function drawFakeQr(container) {
    if (!container) return;
    var n = 21;
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + n + ' ' + n);
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.setAttribute('aria-hidden', 'true');

    function finder(x, y) {
      var cells = [];
      for (var r = 0; r < 7; r++) {
        for (var c = 0; c < 7; c++) {
          var border = r === 0 || r === 6 || c === 0 || c === 6;
          var core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          if (border || core) cells.push([x + c, y + r]);
        }
      }
      return cells;
    }

    function reserved(x, y) {
      return (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
    }

    function hash(x, y) {
      var v = (x * 73 + y * 151 + ((x * y) % 47) * 19 + 7) % 97;
      return v < 45;
    }

    var dark = [];
    dark = dark.concat(finder(0, 0), finder(n - 7, 0), finder(0, n - 7));
    for (var i = 8; i < n - 8; i++) {
      if (i % 2 === 0) dark.push([i, 6], [6, i]);
    }
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++) {
        if (reserved(x, y)) continue;
        if (x === 6 || y === 6) continue;
        if (hash(x, y)) dark.push([x, y]);
      }
    }
    var path = '';
    for (var k = 0; k < dark.length; k++) {
      path += 'M' + dark[k][0] + ' ' + dark[k][1] + 'h1v1h-1z';
    }
    var node = document.createElementNS(svgNS, 'path');
    node.setAttribute('d', path);
    node.setAttribute('fill', '#040613');
    svg.appendChild(node);
    container.appendChild(svg);
  }
  drawFakeQr(document.getElementById('fakeQr'));

  /* ---------- Hero typewriter ---------- */
  var typedEl = document.getElementById('heroTyped');
  var phrases = [
    'سلام! این پیام از گوشیمه ✨',
    'تایپ فارسی، بدون کیبورد اضافه',
    'متن کپی‌ شده از کامپیوتر هم اینجاست!',
    'هر چی بنویسم، همون لحظه تایپ می‌شه'
  ];
  if (typedEl) {
    if (reduceMotion) {
      typedEl.textContent = phrases[0];
    } else {
      var pIndex = 0;
      var cIndex = 0;
      var deleting = false;
      typedEl.textContent = '';
      (function typeStep() {
        var phrase = phrases[pIndex];
        if (document.hidden) {
          setTimeout(typeStep, 400);
          return;
        }
        if (!deleting) {
          cIndex += 1;
          typedEl.textContent = phrase.slice(0, cIndex);
          if (cIndex >= phrase.length) {
            deleting = true;
            setTimeout(typeStep, 1900);
            return;
          }
          setTimeout(typeStep, 62);
        } else {
          cIndex -= 1;
          typedEl.textContent = phrase.slice(0, Math.max(0, cIndex));
          if (cIndex <= 0) {
            deleting = false;
            pIndex = (pIndex + 1) % phrases.length;
            setTimeout(typeStep, 420);
            return;
          }
          setTimeout(typeStep, 28);
        }
      })();
    }
  }

  /* ---------- Mascot flight frames + click reaction ---------- */
  var mascot = document.getElementById('heroMascot');
  var mascotImg = document.getElementById('mascotImg');
  var mascotBubble = document.getElementById('mascotBubble');
  if (mascot && mascotImg && mascotBubble) {
    var frames = ['./assets/img/fly.png', './assets/img/fly_run.png'];
    var frameI = 0;
    var reacting = false;
    var resetTimer = null;
    var poofTimer = null;
    if (!reduceMotion) {
      setInterval(function () {
        if (reacting || document.hidden) return;
        frameI = (frameI + 1) % frames.length;
        mascotImg.src = frames[frameI];
      }, 260);
    }
    var ouchLines = [
      'آخ! چرا می‌زنی؟ 😵',
      'آی! دردم گرفت',
      'اِی! داشتم پرواز می‌کردم…'
    ];
    mascot.addEventListener('click', function () {
      if (reacting) return;
      reacting = true;
      mascotImg.src = './assets/img/fall.png';
      mascotBubble.textContent = ouchLines[Math.floor(Math.random() * ouchLines.length)];
      mascot.classList.add('show-bubble');
      clearTimeout(resetTimer);
      clearTimeout(poofTimer);
      poofTimer = setTimeout(function () {
        mascotImg.src = './assets/img/c_blow.png';
      }, 780);
      resetTimer = setTimeout(function () {
        mascotImg.src = frames[frameI % frames.length];
        mascotBubble.textContent = 'کارم داشتی خوشگله ؟ 😏';
        mascot.classList.remove('show-bubble');
        reacting = false;
      }, 1250);
    });
  }

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    function setNav(open) {
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'بستن منو' : 'باز کردن منو');
      mainNav.classList.toggle('open', open);
    }
    navToggle.addEventListener('click', function () {
      setNav(!mainNav.classList.contains('open'));
    });
    mainNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setNav(false);
    });
    document.addEventListener('click', function (event) {
      if (!mainNav.classList.contains('open')) return;
      if (mainNav.contains(event.target) || navToggle.contains(event.target)) return;
      setNav(false);
    });
  }

  /* ---------- Responsive hero stage scaling ---------- */
  var heroStage = document.querySelector('.hero-stage');
  if (heroStage) {
    var STAGE_SIZE = 540;
    var fitHeroStage = function () {
      var width = heroStage.clientWidth;
      if (!width) return;
      var scale = Math.min(1, width / STAGE_SIZE);
      heroStage.style.setProperty('--stage-scale', scale.toFixed(4));
    };
    fitHeroStage();
    window.addEventListener('resize', fitHeroStage, { passive: true });
    window.addEventListener('orientationchange', fitHeroStage);
    if ('ResizeObserver' in window) {
      new ResizeObserver(fitHeroStage).observe(heroStage);
    }
  }

  /* ---------- Reveal on scroll ---------- */
  var revealNodes = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach(function (node) { node.classList.add('visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.slice.call(el.parentNode.children).filter(function (n) {
          return n.classList && n.classList.contains('reveal');
        });
        var delay = Math.min(siblings.indexOf(el), 7) * 55;
        setTimeout(function () { el.classList.add('visible'); }, Math.max(0, delay));
        observer.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealNodes.forEach(function (node) { observer.observe(node); });
    // Safety net: never leave content hidden if IntersectionObserver is
    // throttled (embedded webviews / older mobile browsers).
    window.setTimeout(function () {
      revealNodes.forEach(function (node) { node.classList.add('visible'); });
    }, 2500);
  }

  /* ---------- Header state on scroll ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
