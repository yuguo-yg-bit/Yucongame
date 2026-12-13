(function () {
  'use strict';
  /* 雪原牧场 · 立体场景收集躲避，摄像机随角色移动 */
  var ID = "snow-farm-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#e2e8f0",
    playerColor: "#38bdf8",
    playerModel: "character",
    size: 19,
    start: [0, 14],
    speed: 5.4,
    jump: true,
    camDist: 6.2,
    startYaw: 0,
    fogStart: 30,
    fogEnd: 92,
    goal: 14,
    timeLimit: 90,
    build: function (g) {
      var seed = 2312;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 14;
      var decor = ["pine","ice","fence","crate"];
      var dcol = ["#94a3b8","#cbd5e1","#7dd3fc","#e2e8f0"];
      for (i = 0; i < 16; i++) {
        x = (rnd() * 2 - 1) * (19 - 2); z = (rnd() * 2 - 1) * (19 - 2);
        if (Math.hypot(x - sx, z - sz) < 4.5) { continue; }
        g.prop(decor[i % decor.length], x, z, { s: 0.85 + rnd() * 0.8, color: dcol[i % dcol.length] });
      }
      var placed = 0, guard = 0;
      while (placed < 14 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (19 - 2.5); z = (rnd() * 2 - 1) * (19 - 2.5);
        if (Math.hypot(x - sx, z - sz) < 4) continue;
        g.item("ice", x, z, { s: 0.85 + rnd() * 0.5, value: 10, color: "#bae6fd" });
        placed++;
      }
      placed = 0; guard = 0;
      while (placed < 6 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (19 - 4); z = (rnd() * 2 - 1) * (19 - 4);
        if (Math.hypot(x - sx, z - sz) < 6.5) continue;
        g.enemy("robot", x, z, { color: "#475569", speed: 1.4 + rnd(), r: 0.8, kind: "patrol", bx: Math.max(-(19 - 2), Math.min(19 - 2, x + 6)), bz: z });
        placed++;
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得雪球  +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上障碍  −6"); },
    extraText: function (g) { return g.collected + "/" + 14; }
  };
  new M3D.Runner(C);
})();
