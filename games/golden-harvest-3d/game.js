(function () {
  'use strict';
  var ID = 'golden-harvest-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#9a8a3a',
    playerColor: '#fde68a',
    size: 20,
    start: [0, 13],
    speed: 5.3,
    jump: true,
    goal: 16,
    timeLimit: 175,
    camDist: 5.6,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 2611;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["tree","fence","crate","flag"];
      var DECOC = ["#c9752b","#557361","#8a6236","#a3e635"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('coin', x, z, {value:10, color:'#f4c95d'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.6, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#a08a3a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得麦穗金币  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到稻草机甲  −6'); }
  };
  new M3D.Runner(C);
})();
