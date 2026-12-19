/* SATLab Christmas theme: the two touches CSS can't do.
   Loaded by the block at the end of kbd.js, only while the theme is on.
   The look itself is in christmas.css; see the note at its top for how
   to switch the theme off. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  // Labi's Santa hat. It goes in just before the goggle band, so the goggles sit on the fur.
  var HAT = '<g class="xmas-hat">' +
    '<path class="xh-cone" d="M36 36 C36 6 58 -14 90 -12 C118 -10 138 2 146 22 C132 12 120 12 116 20 C120 26 123 31 124 36 Z"/>' +
    '<path class="xh-fur-edge" d="M33 39 Q80 13 127 39"/><path class="xh-fur" d="M33 39 Q80 13 127 39"/>' +
    '<circle class="xh-pom" cx="147" cy="24" r="8"/></g>';

  function dress(root) {
    if (!root || !root.querySelectorAll) return;
    // the flask on the home countdown card swaps its graduation cap for a Santa hat
    Array.prototype.forEach.call(root.querySelectorAll('img.cd-mark'), function (img) {
      if (img.getAttribute('data-xmas')) return;
      img.setAttribute('data-xmas', '1');
      img.src = 'christmas/flask-santa.svg';
    });
    Array.prototype.forEach.call(root.querySelectorAll('svg.labi .lb-head'), function (head) {
      if (head.querySelector('.xmas-hat')) return;
      var tmp = document.createElementNS(NS, 'svg');
      tmp.innerHTML = HAT;
      if (tmp.firstChild) head.insertBefore(tmp.firstChild, head.querySelector('.lb-band'));
    });
  }

  function start() {
    if (document.body.classList.contains('exam')) return; // exam screens stay plain
    dress(document);
    // Labi is drawn later, when a lesson opens
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) dress(n); });
      });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
