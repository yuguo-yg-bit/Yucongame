(function () {
  'use strict';
  var ID = 'candy-cane-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#8a4a6a',
    playerColor: '#fbcfe8',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 18,
    timeLimit: 170,
    camDist: 5.6,
    build: function (g) {
      var seed = 9971;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["cone", "balloon", "mushroom", "crystal", "tree"];
      var DECOC = ["#fb7185", "#f472b6", "#f87171", "#fde68a", "#e879a8"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<18;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('balloon', x, z, {value:10, color:'#fb7185'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('jelly', x, z, {speed:1.6, r:0.72, kind:'chase', bx:x+6, bz:z+4, color:'#f9a8d4'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('摘得糖果气球  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上软糖怪  −6'); }
  };
  new M3D.Runner(C);
})();
