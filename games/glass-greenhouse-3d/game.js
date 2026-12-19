(function () {
  'use strict';
  var ID = 'glass-greenhouse-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#1e3a2e',
    playerColor: '#86efac',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 180,
    camDist: 5.6,
    fogStart: 24,
    fogEnd: 80,
    build: function (g) {
      var seed = 5297;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = [["shelf","#4a6a4a"],["table","#6a8a5a"],["mushroom","#6bd168"],["barrel","#3a5a3a"]];
      var half = 18.5, sz = 13;
      for (i = 0; i < 26; i++) {
        x = (rnd() * 2 - 1) * half; z = (rnd() * 2 - 1) * half;
        if (Math.hypot(x, z - sz) < 3.4) continue;
        var d = DECO[i % DECO.length];
        g.prop(d[0], x, z, { s: 0.8 + rnd() * 0.6, color: d[1] });
      }
      for (i = 0; i < 16; i++) {
        x = (rnd() * 2 - 1) * (half - 0.8); z = (rnd() * 2 - 1) * (half - 0.8);
        if (Math.hypot(x, z - sz) < 2.8) { i--; continue; }
        g.item('crystal', x, z, { value: 10, color: '#86efac' });
      }
      for (i = 0; i < 6; i++) {
        x = (rnd() * 2 - 1) * (half - 1.2); z = (rnd() * 2 - 1) * (half - 1.2);
        if (Math.hypot(x, z - sz) < 4.2) { i--; continue; }
        g.enemy('jelly', x, z, { speed: 1.6, r: 0.72, kind: (i % 2 ? 'chase' : 'patrol'), bx: x + 6, bz: z + 4, color: '#3a9a6a' });
      }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得晶莹绿晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上浇水水母  −6'); }
  };
  new M3D.Runner(C);
})();
