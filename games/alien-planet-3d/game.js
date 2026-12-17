(function () {
  'use strict';
  var ID = 'alien-planet-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#3a5a4a',
    playerColor: '#a7f3d0',
    size: 20,
    start: [0, 13],
    speed: 5.3,
    jump: true,
    goal: 16,
    timeLimit: 170,
    camDist: 5.6,
    build: function (g) {
      var seed = 12289;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["crystal", "mushroom", "rock", "cloud", "lamp"];
      var DECOC = ["#a7f3d0", "#c084fc", "#5f7a6a", "#c8d8d0", "#f4c95d"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('crystal', x, z, {value:10, color:'#a7f3d0'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('ufo', x, z, {speed:1.8, r:0.72, kind:'chase', bx:x+6, bz:z+4, color:'#7ac0a0'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集异星晶体  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被外星浮游体撞到  −6'); }
  };
  new M3D.Runner(C);
})();
