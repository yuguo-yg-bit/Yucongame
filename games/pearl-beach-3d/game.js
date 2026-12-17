(function () {
  'use strict';
  var ID = 'pearl-beach-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#c2b280',
    playerColor: '#67e8f9',
    size: 20,
    start: [0, 13],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 160,
    camDist: 5.6,
    build: function (g) {
      var seed = 6110;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i, x, z;
      var DECO = ["water", "rock", "flag"];
      var DECOC = ["#3aa0b0", "#8a9a8a", "#f472b6"];
      for (i=0;i<20;i++) { x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if (Math.hypot(x,z-13)<3.4) continue; g.prop(DECO[i%DECO.length], x, z, {s:0.8+rnd()*0.6, color:DECOC[i%DECOC.length]}); }
      for (i=0;i<16;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<2.6) { i--; continue; } g.item('gem', x, z, {value:10, color:'#67e8f9'}); }
      for (i=0;i<6;i++) { x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if (Math.hypot(x,z-13)<4.2) { i--; continue; } g.enemy('robot', x, z, {speed:1.5, r:.72, kind:'patrol', bx:x+6, bz:z+4, color:'#b06a4a'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('获得珍珠  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上寄居蟹机器人  −6'); }
  };
  new M3D.Runner(C);
})();
