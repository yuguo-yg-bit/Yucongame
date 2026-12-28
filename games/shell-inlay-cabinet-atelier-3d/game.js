(function () {
  'use strict';
  var LAST = 0, COMBO = 0;
  var ITEM_MODEL = "crystal", ITEM_NAME = "\u87ba\u94bf\u8d1d\u7247", THEME = "#7dd3fc";
  var C = {
    id: "shell-inlay-cabinet-atelier-3d",
    mode: "first",
    ground: "#2c3d4a",
    playerColor: "#e0f2fe",
    size: 20,
    start: [0, 15],
    speed: 5.6,
    baseSpeed: 5.6,
    jump: true,
    goal: 16,
    timeLimit: 134,
    camDist: 5.8,
    camHeight: 3.6,
    fogStart: 28,
    fogEnd: 92,
    build: function (gs) {
      var seed = 90591;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0;
      var i, x, z, sx = 0, sz = 15;
      var props = ["table", "lamp", "crate", "table", "fence", 'lamp', 'crate', 'table', 'fence'];
      var cols = ["#7dd3fc", "#84cc16", "#fde68a", "#4d7c0f", "#a1663a", '#84cc16', '#fde68a', '#4d7c0f', '#a1663a'];
      for (i = 0; i < 24; i++) {
        x = (rnd()*2-1)*18; z = (rnd()*2-1)*18;
        if (Math.hypot(x-sx, z-sz) < 4) continue;
        gs.prop(props[i % props.length], x, z, { s: 0.72 + rnd()*0.62, color: cols[i % cols.length] });
      }
      for (i = 0; i < 3; i++) {
        gs.prop('portal', (i-1)*9, 2 + (i % 2)*3, { s: 1.05, color: THEME, interact: true, radius: 2.8, name: "\u5b9a\u4f4f\u654c\u4eba" });
      }

      for (i = 0; i < 18; i++) {
        x = (rnd()*2-1)*17.5; z = (rnd()*2-1)*17.5;
        if (Math.hypot(x-sx, z-sz) < 3.2) { i--; continue; }
        gs.item("crystal", x, z, { value: 10, color: "#7dd3fc", kind: "\u87ba\u94bf\u8d1d\u7247" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd()*2-1)*17; z = (rnd()*2-1)*17;
        if (Math.hypot(x-sx, z-sz) < 4.6) { i--; continue; }
        gs.enemy("jelly", x, z, {
          speed: 1.4 + rnd()*0.9, r: 0.74, kind: 'patrol',
          bx: Math.max(-20, Math.min(20, x + (rnd()*2-1)*9)),
          bz: Math.max(-20, Math.min(20, z + (rnd()*2-1)*9)),
          color: "#7dd3fc"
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
      gs.frozenUntil = now + 5000; gs.enemies.forEach(function(e){e.frozen=true;});
      gs.addScore(20); gs.showMsg('⚡ "\u5b9a\u4f4f\u654c\u4eba" 激活 +20');
    },
    onHit: function (gs, e) { gs.addScore(-6); gs.showMsg('碰到"\u8d1d\u5149\u6e38\u7075"！−6'); },
    update: function (gs, dt) {
      var now = performance.now();
      if (gs.boostUntil && now > gs.boostUntil) { gs.enemies.forEach(function(e){e.frozen=false;}); gs.boostUntil = 0; }
      if (gs.doubleUntil && now > gs.doubleUntil) gs.doubleUntil = 0;
      if (gs.frozenUntil && now > gs.frozenUntil) { gs.enemies.forEach(function(e){e.frozen=false;}); gs.frozenUntil = 0; }
    },
    extraText: function (gs) {
      var now = performance.now();
      var tag = (gs.boostUntil && now > gs.boostUntil) ? '' :
        ((gs.boostUntil && now < gs.boostUntil) ? ' · 疾行' :
        ((gs.doubleUntil && now < gs.doubleUntil) ? ' · 双倍' :
        ((gs.frozenUntil && now < gs.frozenUntil) ? ' · 定敌' : '')));
      return gs.collected + '/16 · 连击 x' + Math.max(1, COMBO) + tag + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  window.__runner = new M3D.Runner(C);
})();
