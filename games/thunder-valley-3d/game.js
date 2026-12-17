(function () {
  'use strict';
  var ID = 'thunder-valley-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#3b3b52',
    playerColor: '#fcd34d',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.6,
    build: function (g) {
      var seed = 6641;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["rock", "crystal", "cone", "lamp", "tree"];
      var DECOC = ["#4a4a63", "#fcd34d", "#6b5b8a", "#f4c95d", "#3f5f52"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('crystal', x, z, {value:10, color:'#fcd34d'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('ufo', x, z, {speed:1.8, r:0.72, kind:'chase', bx:x+6, bz:z+4, color:'#7a6a9a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集雷纹晶体  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被电气体击中  −6'); }
  };
  new M3D.Runner(C);
})();
