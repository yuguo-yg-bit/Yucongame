(function () {
  'use strict';
  /* 茶园 · 立体场景收集躲避，摄像机随角色移动 */
  var ID = "tea-plantation-3d";
  var C = {
    id: ID,
    mode: "first",
    ground: "#3f6b3f",
    playerColor: "#86efac",
    playerModel: "character",
    size: 20,
    start: [0, 15],
    speed: 5.4,
    jump: true,
    camDist: 6.2,
    startYaw: 0,
    fogStart: 30,
    fogEnd: 92,
    goal: 15,
    timeLimit: 92,
    build: function (g) {
      var seed = 2307;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 15;
      var decor = ["pine","tree","fence","sign"];
      var dcol = ["#166534","#22c55e","#4ade80","#15803d"];
      for (i = 0; i < 18; i++) {
        x = (rnd() * 2 - 1) * (20 - 2); z = (rnd() * 2 - 1) * (20 - 2);
        if (Math.hypot(x - sx, z - sz) < 4.5) { continue; }
        g.prop(decor[i % decor.length], x, z, { s: 0.85 + rnd() * 0.8, color: dcol[i % dcol.length] });
      }
      var placed = 0, guard = 0;
      while (placed < 15 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (20 - 2.5); z = (rnd() * 2 - 1) * (20 - 2.5);
        if (Math.hypot(x - sx, z - sz) < 4) continue;
        g.item("gem", x, z, { s: 0.85 + rnd() * 0.5, value: 10, color: "#86efac" });
        placed++;
      }
      placed = 0; guard = 0;
      while (placed < 6 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (20 - 4); z = (rnd() * 2 - 1) * (20 - 4);
        if (Math.hypot(x - sx, z - sz) < 6.5) continue;
        g.enemy("robot", x, z, { color: "#14532d", speed: 1.4 + rnd(), r: 0.8, kind: "patrol", bx: Math.max(-(20 - 2), Math.min(20 - 2, x + 6)), bz: z });
        placed++;
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得茶叶  +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上障碍  −6"); },
    extraText: function (g) { return g.collected + "/" + 15; }
  };
  new M3D.Runner(C);
})();
