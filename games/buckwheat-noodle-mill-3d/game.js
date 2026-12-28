(function () {
  'use strict';
  var LAST = 0, COMBO = 0;
  var ITEM_MODEL = "chest", ITEM_NAME = "\u835e\u9ea6\u9762\u997c", THEME = "#c2854b";
  var C = {
    id: "buckwheat-noodle-mill-3d",
    mode: "first",
    ground: "#554733",
    playerColor: "#e7d5b5",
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
      var seed = 73041;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0;
      var i, x, z, sx = 0, sz = 15;
      var props = ["barrel", "lamp", "crate", "table", "fence", 'lamp', 'crate', 'table', 'fence'];
      var cols = ["#c2854b", "#84cc16", "#fde68a", "#4d7c0f", "#a1663a", '#84cc16', '#fde68a', '#4d7c0f', '#a1663a'];
      for (i = 0; i < 24; i++) {
        x = (rnd()*2-1)*18; z = (rnd()*2-1)*18;
        if (Math.hypot(x-sx, z-sz) < 4) continue;
        gs.prop(props[i % props.length], x, z, { s: 0.72 + rnd()*0.62, color: cols[i % cols.length] });
      }
      for (i = 0; i < 3; i++) {
        gs.prop('portal', (i-1)*9, 2 + (i % 2)*3, { s: 1.05, color: THEME, interact: true, radius: 2.8, name: "\u53cc\u500d\u5f97\u5206" });
      }

      for (i = 0; i < 18; i++) {
        x = (rnd()*2-1)*17.5; z = (rnd()*2-1)*17.5;
        if (Math.hypot(x-sx, z-sz) < 3.2) { i--; continue; }
        gs.item("chest", x, z, { value: 10, color: "#c2854b", kind: "\u835e\u9ea6\u9762\u997c" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd()*2-1)*17; z = (rnd()*2-1)*17;
        if (Math.hypot(x-sx, z-sz) < 4.6) { i--; continue; }
        gs.enemy("ufo", x, z, {
          speed: 1.4 + rnd()*0.9, r: 0.74, kind: 'patrol',
          bx: Math.max(-20, Math.min(20, x + (rnd()*2-1)*9)),
          bz: Math.max(-20, Math.min(20, z + (rnd()*2-1)*9)),
          color: "#c2854b"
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
      gs.doubleUntil = now + 7000;
      gs.addScore(20); gs.showMsg('⚡ "\u53cc\u500d\u5f97\u5206" 激活 +20');
    },
    onHit: function (gs, e) { gs.addScore(-6); gs.showMsg('碰到"\u78e8\u76d8\u7c89\u7075"！−6'); },
    update: function (gs, dt) {
      var now = performance.now();
      if (gs.boostUntil && now > gs.boostUntil) {  gs.boostUntil = 0; }
      if (gs.doubleUntil && now > gs.doubleUntil) gs.doubleUntil = 0;
      if (gs.frozenUntil && now > gs.frozenUntil) {  gs.frozenUntil = 0; }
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
