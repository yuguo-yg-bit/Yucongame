(function () {
  'use strict';
  /* 冰淇淋乐园 · 立体场景收集躲避，摄像机随角色移动 */
  var ID = "ice-cream-land-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#fbcfe8",
    playerColor: "#fb7185",
    playerModel: "character",
    size: 18,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    camDist: 6.2,
    startYaw: 0,
    fogStart: 30,
    fogEnd: 92,
    goal: 14,
    timeLimit: 90,
    build: function (g) {
      var seed = 2319;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 13;
      var decor = ["cone","table","chair","lamp"];
      var dcol = ["#f472b6","#f9a8d4","#ec4899","#fbbf24"];
      for (i = 0; i < 14; i++) {
        x = (rnd() * 2 - 1) * (18 - 2); z = (rnd() * 2 - 1) * (18 - 2);
        if (Math.hypot(x - sx, z - sz) < 4.5) { continue; }
        g.prop(decor[i % decor.length], x, z, { s: 0.85 + rnd() * 0.8, color: dcol[i % dcol.length] });
      }
      var placed = 0, guard = 0;
      while (placed < 14 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (18 - 2.5); z = (rnd() * 2 - 1) * (18 - 2.5);
        if (Math.hypot(x - sx, z - sz) < 4) continue;
        g.item("cone", x, z, { s: 0.85 + rnd() * 0.5, value: 10, color: "#fbbf24" });
        placed++;
      }
      placed = 0; guard = 0;
      while (placed < 5 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (18 - 4); z = (rnd() * 2 - 1) * (18 - 4);
        if (Math.hypot(x - sx, z - sz) < 6.5) continue;
        g.enemy("jelly", x, z, { color: "#f9a8d4", speed: 1.4 + rnd(), r: 0.8, kind: "patrol", bx: Math.max(-(18 - 2), Math.min(18 - 2, x + 6)), bz: z });
        placed++;
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得冰淇淋  +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上障碍  −6"); },
    extraText: function (g) { return g.collected + "/" + 14; }
  };
  new M3D.Runner(C);
})();
