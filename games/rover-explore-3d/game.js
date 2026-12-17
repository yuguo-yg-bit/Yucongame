(function () {
  'use strict';
  var ID = 'rover-explore-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#9a4a32',
    playerColor: '#fdba74',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 6.0,
    build: function (g) {
      var seed = 11183;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["rock", "crate", "car", "cone", "building"];
      var DECOC = ["#b56a4a", "#7a6a4a", "#c0563a", "#e2552f", "#8a4a32"];
      for (i=0;i<22;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.8) { i--; continue; } g.item('crate', x, z, {value:10, color:'#fbbf24'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.6, r:0.72, kind:'patrol', bx:x+6, bz:z+4, color:'#b56a4a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集矿样本  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上探测机器人  −6'); }
  };
  new M3D.Runner(C);
})();
