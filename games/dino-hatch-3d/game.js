(function () {
  'use strict';
  var ID = 'dino-hatch-3d';
  var C = {
    id: ID, mode: 'third', ground: '#2f3a2f', playerColor: '#86efac',
    size: 20, start: [0, 13], speed: 5.8, jump: true,
    goal: 14, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 3543; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#5f6f66", "#2f7a43", "#8a6236", "#3f7f5f"], dm = ["rock", "tree", "crate", "fence"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<17;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('star',x,z,{value:10,color:'#fde68a'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('character',x,z,{color:'#4d7c0f',speed:1.8,r:0.9,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集一枚恐龙蛋  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被看护的恐龙撞到  −6'); },
  };
  new M3D.Runner(C);
})();
