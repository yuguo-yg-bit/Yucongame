(function () {
  'use strict';
  var ID = 'amber-swamp-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2f3a1e',
    playerColor: '#f4c95d',
    size: 20,
    start: [0, 13],
    speed: 5.5,
    jump: true,
    goal: 14,
    timeLimit: 165,
    camDist: 5.6,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 3606;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = [["tree", "#3a6a3a"], ["rock", "#6a7a4a"], ["mushroom", "#d94f4f"]];
      var half = 18.5, sz = 13;
      for (i = 0; i < 26; i++) {
        x = (rnd() * 2 - 1) * half; z = (rnd() * 2 - 1) * half;
        if (Math.hypot(x, z - sz) < 3.4) continue;
        var d = DECO[i % DECO.length];
        g.prop(d[0], x, z, { s: 0.8 + rnd() * 0.6, color: d[1] });
      }
      for (i = 0; i < 14; i++) {
        x = (rnd() * 2 - 1) * (half - 0.8); z = (rnd() * 2 - 1) * (half - 0.8);
        if (Math.hypot(x, z - sz) < 2.8) { i--; continue; }
        g.item('balloon', x, z, { value: 10, color: '#fbbf24' });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * (half - 1.2); z = (rnd() * 2 - 1) * (half - 1.2);
        if (Math.hypot(x, z - sz) < 4.2) { i--; continue; }
        g.enemy('jelly', x, z, { speed: 1.6, r: 0.72, kind: (i % 2 ? 'chase' : 'patrol'), bx: x + 6, bz: z + 4, color: '#7a8a3a' });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得琥珀气泡  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上毒沼水母  −6'); }
  };
  new M3D.Runner(C);
})();
