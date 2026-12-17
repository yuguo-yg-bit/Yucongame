(function () {
  'use strict';
  var ID = 'deep-salvage-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#1c4a63',
    playerColor: '#7dd3fc',
    size: 20,
    start: [0, 13],
    speed: 5.1,
    jump: true,
    goal: 14,
    timeLimit: 175,
    camDist: 5.6,
    build: function (g) {
      var seed = 14499;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["rock", "crystal", "fish", "jelly", "building"];
      var DECOC = ["#4a6a7a", "#7dd3fc", "#f4a261", "#c084fc", "#3a5a6a"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<14;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('chest', x, z, {value:10, color:'#fbbf24'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('jelly', x, z, {speed:1.4, r:0.72, kind:'patrol', bx:x+6, bz:z+4, color:'#a78bfa'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('打捞沉船宝箱  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰上发光水母  −6'); }
  };
  new M3D.Runner(C);
})();
