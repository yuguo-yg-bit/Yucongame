(function () {
  'use strict';
  var ID = 'amber-port-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#5a4a2a',
    playerColor: '#fcd34d',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 180,
    camDist: 5.6,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 2118;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = [["barrel","#92400e"], ["crate","#b45309"], ["lamp","#fbbf24"]];
      for (i=0;i<24;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length][0], x, z, {s:0.8+rnd()*0.6, color:DECO[i%DECO.length][1]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('chest', x, z, {value:10, color:'#d97706'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.6, r:0.72, kind:i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#78350f'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾得琥珀箱  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到港口机甲  −6'); }
  };
  new M3D.Runner(C);
})();
