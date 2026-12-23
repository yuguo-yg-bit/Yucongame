(function () {
  'use strict';
  var LAST = 0, COMBO = 0, SPEED = 5.9, BASE = 10, GOAL = 20;
  var C = {
    id: "nebula-dock-3d",
    mode: "third",
    ground: "#262a4d",
    playerColor: "#a3e635",
    size: 21,
    start: [0, 16],
    speed: SPEED,
    jump: true,
    goal: GOAL,
    timeLimit: 155,
    camDist: 5.8,
    camHeight: 3.6,
    fogStart: 28,
    fogEnd: 92,
    build: function (gs) {
      var seed = 3108;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0;
      var i, x, z;
      var props = ["rocket", "machine", "crate", "lamp", "fence"];
      var cols = ["#7c8cf8", "#4a558c", "#3b4270", "#a3e635", "#5b66a6"];
      for (i = 0; i < 24; i++) {
        x = (rnd() * 2 - 1) * (21 - 2); z = (rnd() * 2 - 1) * (21 - 2);
        if (Math.hypot(x - 0, z - 16) < 4) continue;
        gs.prop(props[i % props.length], x, z, { s: 0.72 + rnd() * 0.62, color: cols[i % cols.length] });
      }
      for (i = 0; i < 3; i++) {
        x = (i - 1) * 9; z = 2 + (i % 2) * 3;
        var p = gs.prop('portal', x, z, { s: 1.05, color: "#a78bfa", interact: true, radius: 2.8, name: "星云脉冲" });
        p.lastT = -9999;
      }
      for (i = 0; i < GOAL; i++) {
        x = (rnd() * 2 - 1) * (21 - 2.5); z = (rnd() * 2 - 1) * (21 - 2.5);
        if (Math.hypot(x - 0, z - 16) < 3.0) { i--; continue; }
        gs.item("gem", x, z, { value: BASE, color: "#a78bfa", kind: "星核" });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * (21 - 4); z = (rnd() * 2 - 1) * (21 - 4);
        if (Math.hypot(x - 0, z - 16) < 3.5) { i--; continue; }
        gs.item("coin", x, z, { value: 25, color: "#f4c95d", kind: "金币" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd() * 2 - 1) * (21 - 3); z = (rnd() * 2 - 1) * (21 - 3);
        if (Math.hypot(x - 0, z - 16) < 4.6) { i--; continue; }
        gs.enemy("ufo", x, z, {
          speed: 1.4 + rnd() * 0.9, r: 0.74, kind: (i % 2 ? 'chase' : 'patrol'),
          bx: Math.max(-21, Math.min(21, x + (rnd() * 2 - 1) * 9)),
          bz: Math.max(-21, Math.min(21, z + (rnd() * 2 - 1) * 9)),
          color: "#e879f9"
        });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; gs.C.speed = SPEED; },
    onHit: function (gs) { COMBO = 0; gs.addScore(-8); gs.showMsg('碰到船坞无人机 −8，连击中断'); },
    onPickup: function (gs, it) {
      var now = performance.now();
      COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
      LAST = now;
      var mul = (gs.doubleUntil && now < gs.doubleUntil) ? 2 : 1;
      var bonus = Math.min(COMBO - 1, 5) * 3;
      var pts = (it.value + bonus) * mul;
      gs.addScore(pts);
      gs.showMsg('拾得' + (it.kind || '宝物') + ' +' + pts + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
    },
    onInteract: function (gs, o) {
      var now = performance.now();
      if (o.lastT && now - o.lastT < 8000) { gs.showMsg('能力充能中…'); return; }
      o.lastT = now; gs.enemies.forEach(function (e) {
        var d = Math.hypot(e.x - o.x, e.z - o.z);
        if (d < 11) { e.frozen = true; if (d < 7) { e.x += (e.x - o.x) * .35; e.z += (e.z - o.z) * .35; } }
      });
      gs.frozenUntil = now + 2200;
      gs.addScore(20); gs.showMsg('⚡ 星云脉冲 激活 +20，脉冲震退附近敌人');
    },
    update: function (gs, dt) {
      var now = performance.now();
      if (gs.boostUntil && now > gs.boostUntil) { gs.boostUntil = 0; gs.C.speed = SPEED; }
      if (gs.frozenUntil && now > gs.frozenUntil) { gs.enemies.forEach(function (e) { e.frozen = false; }); gs.frozenUntil = 0; }
    },
    extraText: function (gs) {
      var now = performance.now();
      var tag = (gs.boostUntil && now < gs.boostUntil) ? ' · 疾行' :
        ((gs.doubleUntil && now < gs.doubleUntil) ? ' · 双倍' :
        ((gs.frozenUntil && now < gs.frozenUntil) ? ' · 定敌' : ''));
      return gs.collected + '/20 · 连击 x' + Math.max(1, COMBO) + tag + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  window.__runner = new M3D.Runner(C);
})();
