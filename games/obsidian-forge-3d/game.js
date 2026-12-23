(function () {
  'use strict';
  var LAST = 0, COMBO = 0, SPEED = 5.7, BASE = 10, GOAL = 20;
  var C = {
    id: "obsidian-forge-3d",
    mode: "third",
    ground: "#3b2c2c",
    playerColor: "#a3e635",
    size: 20,
    start: [0, 15],
    speed: SPEED,
    jump: true,
    goal: GOAL,
    timeLimit: 150,
    camDist: 5.8,
    camHeight: 3.6,
    fogStart: 28,
    fogEnd: 92,
    build: function (gs) {
      var seed = 3112;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0;
      var i, x, z;
      var props = ["oven", "lava", "machine", "barrel", "rock"];
      var cols = ["#ef4444", "#fb923c", "#57534e", "#7c2d12", "#44403c"];
      for (i = 0; i < 24; i++) {
        x = (rnd() * 2 - 1) * (20 - 2); z = (rnd() * 2 - 1) * (20 - 2);
        if (Math.hypot(x - 0, z - 15) < 4) continue;
        gs.prop(props[i % props.length], x, z, { s: 0.72 + rnd() * 0.62, color: cols[i % cols.length] });
      }
      for (i = 0; i < 3; i++) {
        x = (i - 1) * 9; z = 2 + (i % 2) * 3;
        var p = gs.prop('portal', x, z, { s: 1.05, color: "#f97316", interact: true, radius: 2.8, name: "熔火脉冲" });
        p.lastT = -9999;
      }
      for (i = 0; i < GOAL; i++) {
        x = (rnd() * 2 - 1) * (20 - 2.5); z = (rnd() * 2 - 1) * (20 - 2.5);
        if (Math.hypot(x - 0, z - 15) < 3.0) { i--; continue; }
        gs.item("gem", x, z, { value: BASE, color: "#f97316", kind: "黑曜石" });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * (20 - 4); z = (rnd() * 2 - 1) * (20 - 4);
        if (Math.hypot(x - 0, z - 15) < 3.5) { i--; continue; }
        gs.item("coin", x, z, { value: 25, color: "#f4c95d", kind: "金币" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd() * 2 - 1) * (20 - 3); z = (rnd() * 2 - 1) * (20 - 3);
        if (Math.hypot(x - 0, z - 15) < 4.6) { i--; continue; }
        gs.enemy("robot", x, z, {
          speed: 1.4 + rnd() * 0.9, r: 0.74, kind: (i % 2 ? 'chase' : 'patrol'),
          bx: Math.max(-20, Math.min(20, x + (rnd() * 2 - 1) * 9)),
          bz: Math.max(-20, Math.min(20, z + (rnd() * 2 - 1) * 9)),
          color: "#f87171"
        });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; gs.C.speed = SPEED; },
    onHit: function (gs) { COMBO = 0; gs.addScore(-8); gs.showMsg('碰到熔炉机甲 −8，连击中断'); },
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
      gs.addScore(20); gs.showMsg('⚡ 熔火脉冲 激活 +20，脉冲震退附近敌人');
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
