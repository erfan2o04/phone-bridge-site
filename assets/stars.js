// Lutalica pixel star field — tiny deterministic generator, no images needed.
(function () {
  'use strict';
  var COLORS = ['#ffffff', '#c084fc', '#a855f7', '#b168ff'];

  function makeStars(container, count, seed) {
    if (!container) return;
    var state = (seed || 1337) >>> 0;
    function rnd() {
      state = (state * 1664525 + 1013904223) >>> 0;
      return state / 4294967296;
    }
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var star = document.createElement('span');
      star.className = 'star' + (i % 9 === 0 ? ' twinkle' : '');
      var size = rnd() < 0.25 ? 3 : 2;
      star.style.left = (rnd() * 100).toFixed(2) + '%';
      star.style.top = (rnd() * 100).toFixed(2) + '%';
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.background = COLORS[Math.floor(rnd() * COLORS.length)];
      star.style.animationDelay = (rnd() * 2.4).toFixed(2) + 's';
      frag.appendChild(star);
    }
    container.appendChild(frag);
  }

  window.makeStars = makeStars;
})();
