(function () {
  'use strict';
  var ID = 'rainbow-meadow-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a6b4a',
    playerColor: '#f9a8d4',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 18,
    timeLimit: 165,
    camDist: 5.6,
    build: function (g) {
      var seed = 3319;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "balloon", "mushroom", "cone", "crystal"];
      var DECOC = ["#2f8f5a", "#f472b6", "#f87171", "#fbbf24", "#a3e635"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<18;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('balloon', x, z, {value:10, color:'#f472b6'}); }
      for (i=0;i<5;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('jelly', x, z, {speed:1.5, r:0.72, kind:'patrol', bx:x+6, bz:z+4, color:'#c084fc'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('抓住彩虹彩球  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上糖霜怪  −6'); }
  };
  new M3D.Runner(C);
})();
