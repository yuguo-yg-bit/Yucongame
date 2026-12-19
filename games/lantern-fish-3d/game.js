(function () {
  'use strict';
  var ID = 'lantern-fish-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#123b42',
    playerColor: '#67e8f9',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 15,
    timeLimit: 175,
    camDist: 5.6,
    fogStart: 24,
    fogEnd: 80,
    build: function (g) {
      var seed = 5233;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = [["water","#1e6b78"],["rock","#466b6e"],["pine","#1f5a52"]];
      var half = 18.5, sz = 13;
      for (i = 0; i < 26; i++) {
        x = (rnd() * 2 - 1) * half; z = (rnd() * 2 - 1) * half;
        if (Math.hypot(x, z - sz) < 3.4) continue;
        var d = DECO[i % DECO.length];
        g.prop(d[0], x, z, { s: 0.8 + rnd() * 0.6, color: d[1] });
      }
      for (i = 0; i < 15; i++) {
        x = (rnd() * 2 - 1) * (half - 0.8); z = (rnd() * 2 - 1) * (half - 0.8);
        if (Math.hypot(x, z - sz) < 2.8) { i--; continue; }
        g.item('fish', x, z, { value: 10, color: '#67e8f9' });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * (half - 1.2); z = (rnd() * 2 - 1) * (half - 1.2);
        if (Math.hypot(x, z - sz) < 4.2) { i--; continue; }
        g.enemy('jelly', x, z, { speed: 1.6, r: 0.72, kind: (i % 2 ? 'chase' : 'patrol'), bx: x + 6, bz: z + 4, color: '#3aa7b8' });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得幽蓝灯鱼  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上发光水母  −6'); }
  };
  new M3D.Runner(C);
})();
