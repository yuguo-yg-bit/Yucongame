(function () {
  'use strict';
  var LAST = 0, COMBO = 0;
  var ITEM_MODEL = "gem", ITEM_NAME = "\u6e29\u6da6\u7389\u73e0", THEME = "#10b981";
  var C = {
    id: "jade-bead-polishing-room-3d",
    mode: "third",
    ground: "#244c3e",
    playerColor: "#86efac",
    size: 20,
    start: [0, 15],
    speed: 5.6,
    baseSpeed: 5.6,
    jump: true,
    goal: 17,
    timeLimit: 136,
    camDist: 5.8,
    camHeight: 3.6,
    fogStart: 28,
    fogEnd: 92,
    build: function (gs) {
      var seed = 80370;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0;
      var i, x, z, sx = 0, sz = 15;
      var props = ["gem", "lamp", "crate", "table", "fence", 'lamp', 'crate', 'table', 'fence'];
      var cols = ["#10b981", "#84cc16", "#fde68a", "#4d7c0f", "#a1663a", '#84cc16', '#fde68a', '#4d7c0f', '#a1663a'];
      for (i = 0; i < 24; i++) {
        x = (rnd()*2-1)*18; z = (rnd()*2-1)*18;
        if (Math.hypot(x-sx, z-sz) < 4) continue;
        gs.prop(props[i % props.length], x, z, { s: 0.72 + rnd()*0.62, color: cols[i % cols.length] });
      }
      for (i = 0; i < 3; i++) {
        gs.prop('portal', (i-1)*9, 2 + (i % 2)*3, { s: 1.05, color: THEME, interact: true, radius: 2.8, name: "\u75be\u884c\u52a0\u901f" });
      }

      for (i = 0; i < 18; i++) {
        var a = i / 18 * Math.PI * 2, rad = 6.2 + (i % 3) * 3.6;
        gs.item("gem", Math.cos(a)*rad, Math.sin(a)*rad + 1.5, { value: 10, color: "#10b981", kind: "\u6e29\u6da6\u7389\u73e0" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd()*2-1)*17; z = (rnd()*2-1)*17;
        if (Math.hypot(x-sx, z-sz) < 4.6) { i--; continue; }
        gs.enemy("ufo", x, z, {
          speed: 1.4 + rnd()*0.9, r: 0.74, kind: 'patrol',
          bx: Math.max(-20, Math.min(20, x + (rnd()*2-1)*9)),
          bz: Math.max(-20, Math.min(20, z + (rnd()*2-1)*9)),
          color: "#10b981"
        });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd()*2-1)*16; z = (rnd()*2-1)*16;
        if (Math.hypot(x-sx, z-sz) < 3.5) { i--; continue; }
        gs.item('coin', x, z, { value: 25, color: '#f4c95d', kind: '金币' });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; gs.C.speed = gs.baseSpeed; gs.boostUntil = 0; gs.doubleUntil = 0; gs.frozenUntil = 0; },
    onPickup: function (gs, it) {
      var now = performance.now();
      COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
      LAST = now;
      var mul = (gs.doubleUntil && now < gs.doubleUntil) ? 2 : 1;
      var pts = (it.value + Math.min(COMBO - 1, 5) * 3) * mul;
      gs.addScore(pts);
      gs.showMsg('拾得' + (it.kind || '宝物') + ' +' + pts + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
    },
    onInteract: function (gs, o) {
      var now = performance.now();
      if (o.lastT && now - o.lastT < 8000) { gs.showMsg('能力充能中…'); return; }
      o.lastT = now;
      gs.boostUntil = now + 7000; gs.C.speed = gs.baseSpeed * 1.55;
      gs.addScore(20); gs.showMsg('⚡ "\u75be\u884c\u52a0\u901f" 激活 +20');
    },
    onHit: function (gs, e) { gs.addScore(-6); gs.showMsg('碰到"\u7389\u5c51\u77f3\u7075"！−6'); },
    update: function (gs, dt) {
      var now = performance.now();
      if (gs.boostUntil && now > gs.boostUntil) { gs.C.speed = gs.baseSpeed; gs.boostUntil = 0; }
      if (gs.doubleUntil && now > gs.doubleUntil) gs.doubleUntil = 0;
      if (gs.frozenUntil && now > gs.frozenUntil) { gs.C.speed = gs.baseSpeed; gs.frozenUntil = 0; }
    },
    extraText: function (gs) {
      var now = performance.now();
      var tag = (gs.boostUntil && now > gs.boostUntil) ? '' :
        ((gs.boostUntil && now < gs.boostUntil) ? ' · 疾行' :
        ((gs.doubleUntil && now < gs.doubleUntil) ? ' · 双倍' :
        ((gs.frozenUntil && now < gs.frozenUntil) ? ' · 定敌' : '')));
      return gs.collected + '/17 · 连击 x' + Math.max(1, COMBO) + tag + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  window.__runner = new M3D.Runner(C);
})();
