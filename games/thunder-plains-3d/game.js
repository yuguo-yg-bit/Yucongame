(function () {
  'use strict';
  var ID = 'thunder-plains-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2a2a3a',
    playerColor: '#fde047',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 170,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 88,
    build: function (g) {
      var seed = 6818;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "rock", "crystal", "pine", "mushroom"];
      var DECOC = ["#4a4a5a", "#5a5a6a", "#facc15", "#facc15", "#a3a3a3"];
      for (i=0;i<24;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('star', x, z, {value:10, color:'#facc15'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#a3a3a3'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得雷鸣晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到荒原机甲  −6'); }
  };
  new M3D.Runner(C);
})();
