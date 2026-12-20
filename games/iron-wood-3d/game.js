(function () {
  'use strict';
  var ID = 'iron-wood-3d';
  var C = {
    id: ID,
    mode: 'second',
    ground: '#1f3524',
    playerColor: '#86efac',
    size: 20,
    start: [0, 13],
    speed: 5.3,
    jump: true,
    goal: 15,
    timeLimit: 170,
    camDist: 5.6,
    camHeight: 3.5,
    fogStart: 26,
    fogEnd: 86,
    build: function (g) {
      var seed = 3108;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "pine", "crate"];
      var DECOC = ["#1f7a43", "#14663a", "#8a6236"];
      for (i=0;i<24;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<15;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('chest', x, z, {value:10, color:'#a3e635'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#7d8f95'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得铁木果  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到伐木机甲  −6'); }
  };
  new M3D.Runner(C);
})();
