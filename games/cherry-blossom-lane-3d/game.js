(function () {
  'use strict';
  var ID = 'cherry-blossom-lane-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#6a5a6f',
    playerColor: '#fbcfe8',
    size: 20,
    start: [0, 13],
    speed: 5.3,
    jump: true,
    goal: 16,
    timeLimit: 170,
    camDist: 5.6,
    build: function (g) {
      var seed = 20143;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "balloon", "rock", "crystal", "lamp"];
      var DECOC = ["#f472b6", "#fbcfe8", "#5f6f66", "#f9a8d4", "#f4c95d"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('balloon', x, z, {value:10, color:'#f9a8d4'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.7, r:0.72, kind:'chase', bx:x+6, bz:z+4, color:'#c07a9a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('接住飞舞花瓣  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上机关狐  −6'); }
  };
  new M3D.Runner(C);
})();
