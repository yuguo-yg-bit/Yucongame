(function () {
  'use strict';
  var LAST = 0, COMBO = 0;
  var C = {
    id: "wind-sail-regatta-3d",
    mode: "third",
    ground: "#1c4059",
    playerColor: "#38bdf8",
    size: 20,
    start: [0, 14],
    speed: 5.6,
    jump: true,
    goal: 18,
    timeLimit: 155,
    camDist: 5.8,
    camHeight: 3.6,
    fogStart: 28,
    fogEnd: 90,
    build: function (gs) {
      var seed = 85306;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0;
      var i, x, z;
      var props = ["water", "flag", "sign", "lamp", "crate"];
      for (i = 0; i < 22; i++) {
        x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop(props[i % props.length], x, z, { s: 0.7 + rnd() * 0.65, color: "#38bdf8" });
      }
      for (i = 0; i < 3; i++) {
        x = (i - 1) * 9; z = 2 + (i % 2) * 3;
        var p = gs.prop('portal', x, z, { s: 1.05, color: "#38bdf8", interact: true, radius: 2.8, name: "浪涌脉冲" });
        p.lastT = -9999;
      }
      for (i = 0; i < 18; i++) {
        x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
        if (Math.hypot(x, z - 14) < 3.0) { i--; continue; }
        gs.item("ring", x, z, { value: 10, color: "#38bdf8", kind: "风帆徽" });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * 16; z = (rnd() * 2 - 1) * 16;
        if (Math.hypot(x, z - 14) < 3.5) { i--; continue; }
        gs.item("coin", x, z, { value: 25, color: "#f4c95d", kind: "金币" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4.6) { i--; continue; }
        gs.enemy("jelly", x, z, {
          speed: 1.4 + rnd() * 0.9, r: 0.74, kind: (i % 2 ? 'chase' : 'patrol'),
          bx: Math.max(-17, Math.min(17, x + (rnd() * 2 - 1) * 9)),
          bz: Math.max(-17, Math.min(17, z + (rnd() * 2 - 1) * 9)),
          color: "#8a8f9c"
        });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; gs.C.speed = 5.6; },
    onHit: function (gs) { COMBO = 0; gs.addScore(-8); gs.showMsg('碰到赛会水母 −8，连击中断'); },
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
      if (o.lastT && now - o.lastT < 8000) { gs.showMsg('浪涌脉冲充能中…'); return; }
      o.lastT = now;gs.enemies.forEach(function (e) {
        var d = Math.hypot(e.x - o.x, e.z - o.z);
        if (d < 11) { e.frozen = true; if (d < 6) e.x += (e.x - o.x) * .12; }
      });
      gs.frozenUntil = now + 3600;
      gs.addScore(20);
      gs.showMsg('⚡ 浪涌脉冲激活 +20，脉冲震退附近敌人');
    },
    update: function (gs, dt) {
      var now = performance.now();
      if (gs.boostUntil && now > gs.boostUntil) { gs.boostUntil = 0; gs.C.speed = 5.6; }
      if (gs.frozenUntil && now > gs.frozenUntil) {
        gs.enemies.forEach(function (e) { e.frozen = false; });
        gs.frozenUntil = 0;
      }
    },
    extraText: function (gs) {
      var now = performance.now();
      var tag = (gs.boostUntil && now < gs.boostUntil) ? ' · 疾行' :
        ((gs.doubleUntil && now < gs.doubleUntil) ? ' · 双倍' :
        ((gs.frozenUntil && now < gs.frozenUntil) ? ' · 定敌' : ''));
      return gs.collected + '/18 · 连击 x' + Math.max(1, COMBO) + tag + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  window.__runner = new M3D.Runner(C);
})();
