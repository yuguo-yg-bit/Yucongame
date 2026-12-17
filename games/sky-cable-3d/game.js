(function () {
  'use strict';
  var ID = 'sky-cable-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#6a8fb3',
    playerColor: '#e0f2fe',
    size: 20,
    start: [0, 13],
    speed: 5.3,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.8,
    build: function (g) {
      var seed = 15607;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["cloud", "building", "lamp", "crystal", "flag"];
      var DECOC = ["#dbe8e0", "#5a7a9a", "#f4c95d", "#bfeaff", "#a3e635"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('coin', x, z, {value:10, color:'#fde68a'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('ufo', x, z, {speed:1.7, r:0.72, kind:'patrol', bx:x+6, bz:z+4, color:'#9fb8c8'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集云中金币  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被飞行机器人撞到  −6'); }
  };
  new M3D.Runner(C);
})();
