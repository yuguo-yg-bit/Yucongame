(function () {
  'use strict';
  var ID = 'onyx-dunes-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#211f26',
    playerColor: '#a78bfa',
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
      var seed = 14309;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["rock", "cone", "crystal", "rock", "cone"];
      var DECOC = ["#3b3742", "#4a4552", "#a78bfa", "#6d5f8a", "#2e2b35"];
      for (i=0;i<24;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('gem', x, z, {value:10, color:'#a78bfa'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#8b5cf6'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得黑曜晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到沙海机甲  −6'); }
  };
  new M3D.Runner(C);
})();
