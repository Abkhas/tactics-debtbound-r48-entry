// DEBTBOUND main — keyboard + mouse, offline file:// play.
(function () {
  'use strict';
  var cv = document.getElementById('game'), ctx = cv.getContext('2d');
  window.__ctx = ctx;
  // render.js draws through the global `g` helpers bound to this context:
  var state = DB_SIM.freshState(), screen = 'cover';
  function draw() {
    ctx.save();
    // expose ctx methods used by render.js via a proxy object
    ctx.restore();
    DB_RENDER._ctx = ctx;
    if (screen === 'codex') DB_RENDER.codex();
    else if (screen === 'ledger') DB_RENDER.ledger();
    else DB_RENDER.cover(state, DB_SIM.pricedOptions(DB_SIM.freshState()));
  }
  window.DB_DRAW = draw;
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (k === '1' || k === '2' || k === '3') { state = DB_SIM.applyOption(DB_SIM.freshState(), +k); screen = 'cover'; }
    else if (k === 'e') { state = DB_SIM.endTurnBlind(DB_SIM.freshState()); screen = 'cover'; }
    else if (k === 'r') { state = DB_SIM.freshState(); screen = 'cover'; }
    else if (k === 'c') screen = 'codex';
    else if (k === 'l') screen = 'ledger';
    else if (k === 'b') screen = 'cover';
    draw();
  });
  cv.addEventListener('click', function (e) {
    var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    // option cards live in the right rail (see render.js rail())
    if (x > 684 && x < 1004) {
      var idx = Math.floor((y - 353) / 68);
      if (idx >= 0 && idx < 3 && y > 353 && y < 353 + 3 * 68) {
        state = DB_SIM.applyOption(DB_SIM.freshState(), idx + 1); screen = 'cover'; draw();
      }
    }
  });
  var q = new URLSearchParams(location.search).get('s');
  if (q === '1') state = DB_SIM.applyOption(DB_SIM.freshState(), 1);
  if (q === 'c') screen = 'codex';
  if (q === 'l') screen = 'ledger';
  draw();
})();
