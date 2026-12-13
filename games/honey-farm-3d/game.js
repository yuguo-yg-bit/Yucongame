(function () {
  'use strict';
  /* 蜂蜜农场 · 立体场景收集躲避，摄像机随角色移动 */
  var ID = "honey-farm-3d";
  var C = {
    id: ID,
    mode: "third",
    ground: "#c9a227",
    playerColor: "#fbbf24",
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
      var seed = 2306;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z, sx = 0, sz = 13;
      var decor = ["barrel","crate","fence","tree"];
      var dcol = ["#b45309","#d97706","#a16207","#ca8a04"];
      for (i = 0; i < 14; i++) {
        x = (rnd() * 2 - 1) * (18 - 2); z = (rnd() * 2 - 1) * (18 - 2);
        if (Math.hypot(x - sx, z - sz) < 4.5) { continue; }
        g.prop(decor[i % decor.length], x, z, { s: 0.85 + rnd() * 0.8, color: dcol[i % dcol.length] });
      }
      var placed = 0, guard = 0;
      while (placed < 14 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (18 - 2.5); z = (rnd() * 2 - 1) * (18 - 2.5);
        if (Math.hypot(x - sx, z - sz) < 4) continue;
        g.item("chest", x, z, { s: 0.85 + rnd() * 0.5, value: 10, color: "#fbbf24" });
        placed++;
      }
      placed = 0; guard = 0;
      while (placed < 5 && guard++ < 600) {
        x = (rnd() * 2 - 1) * (18 - 4); z = (rnd() * 2 - 1) * (18 - 4);
        if (Math.hypot(x - sx, z - sz) < 6.5) continue;
        g.enemy("penguin", x, z, { color: "#78350f", speed: 1.4 + rnd(), r: 0.8, kind: "patrol", bx: Math.max(-(18 - 2), Math.min(18 - 2, x + 6)), bz: z });
        placed++;
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg("拾得蜂蜜罐  +" + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg("撞上障碍  −6"); },
    extraText: function (g) { return g.collected + "/" + 14; }
  };
  new M3D.Runner(C);
})();
