(function () {
  'use strict';
  var LAST = 0, COMBO = 0, BOOST = 0, DOUBLE = 0;
  var C = {
    id: "chrysoprase-vale-3d",
    mode: "third",
    ground: "#244a3a",
    playerColor: "#6ee7b7",
    size: 20,
    start: [0, 14],
    speed: 5.5,
    jump: true,
    goal: 16,
    timeLimit: 150,
    camDist: 5.8,
    camHeight: 3.6,
    fogStart: 28,
    fogEnd: 90,
    build: function (gs) {
      var seed = 60010;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0;
      var i, x, z;
      for (i = 0; i < 8; i++) {
        x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("tree", x, z, { s: 0.7 + rnd() * 0.6, color: "#2f8a5e" });
      }
      for (i = 0; i < 10; i++) {
        x = (rnd() * 2 - 1) * 18; z = (rnd() * 2 - 1) * 18;
        if (Math.hypot(x, z - 14) < 4) continue;
        gs.prop("mushroom", x, z, { s: 0.7 + rnd() * 0.6, color: "#a7f3d0" });
      }
      for (i = 0; i < 3; i++) {
        x = (i - 1) * 9; z = 2 + (i % 2) * 3;
        var p = gs.prop('portal', x, z, { s: 1.05, color: '#6ee7b7', interact: true, radius: 2.8, name: '玉髓灯阵' });
        p.lastT = -9999;
      }
      for (i = 0; i < 16; i++) {
        x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
        if (Math.hypot(x, z - 14) < 3.0) { i--; continue; }
        gs.item("gem", x, z, { value: 10, color: "#34d399" });
      }
      for (i = 0; i < 7; i++) {
        x = (rnd() * 2 - 1) * 17; z = (rnd() * 2 - 1) * 17;
        if (Math.hypot(x, z - 14) < 4.6) { i--; continue; }
        gs.enemy("bat", x, z, {
          speed: 1.4 + rnd() * 0.9, r: 0.74, kind: (i % 2 ? 'chase' : 'patrol'),
          bx: Math.max(-17, Math.min(17, x + (rnd() * 2 - 1) * 9)),
          bz: Math.max(-17, Math.min(17, z + (rnd() * 2 - 1) * 9)),
          color: "#3b5a45"
        });
      }
    },
    onStart: function (gs) { LAST = 0; COMBO = 0; BOOST = 0; DOUBLE = 0; gs.C.speed = 5.5; },
    onHit: function (gs) { COMBO = 0; gs.addScore(-8); gs.showMsg('碰到幽谷蝠 −8，连击中断'); },
    onPickup: function (gs, it) {
      var now = performance.now();
      COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
      LAST = now;
      var mul = (DOUBLE && now < DOUBLE) ? 2 : 1;
      var bonus = Math.min(COMBO - 1, 5) * 3;
      gs.addScore((it.value + bonus) * mul);
      gs.showMsg('拾得绿玉髓 +' + ((it.value + bonus) * mul) + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
    },
    onInteract: function (gs, o) {
      var now = performance.now();
      if (o.lastT && now - o.lastT < 8000) { gs.showMsg('玉髓灯阵充能中…'); return; }
      o.lastT = now;
      gs.enemies.forEach(function (e) { if (Math.hypot(e.x - o.x, e.z - o.z) < 10) e.frozen = true; });
      gs.frozenUntil = now + 4200;
      gs.addScore(20);
      gs.showMsg('⚡ 玉髓灯阵激活 +20，定住附近幽谷蝠');
    },
    update: function (gs) {
      var now = performance.now();
      if (gs.frozenUntil && now > gs.frozenUntil) {
        gs.enemies.forEach(function (e) { e.frozen = false; });
        gs.frozenUntil = 0;
      }
    },
    extraText: function (gs) {
      return gs.collected + '/16 · 连击 x' + Math.max(1, COMBO) + (gs.frozenUntil ? ' · 定敌' : '') + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
    }
  };
  new M3D.Runner(C);
})();
