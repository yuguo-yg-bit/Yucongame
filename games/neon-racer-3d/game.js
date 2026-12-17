(function () {
  'use strict';
  var ID = 'neon-racer-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#2a1a3a',
    playerColor: '#f0abfc',
    size: 20,
    start: [0, 13],
    speed: 5.6,
    jump: true,
    goal: 16,
    timeLimit: 160,
    camDist: 5.6,
    build: function (g) {
      var seed = 16713;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["building", "lamp", "car", "sign", "crystal"];
      var DECOC = ["#4a2a6a", "#f0abfc", "#22d3ee", "#f472b6", "#a855f7"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('star', x, z, {value:10, color:'#f0abfc'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.9, r:0.72, kind:'chase', bx:x+6, bz:z+4, color:'#a855f7'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集能量星核  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上巡逻机甲  −6'); }
  };
  new M3D.Runner(C);
})();
