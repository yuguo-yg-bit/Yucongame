(function () {
  'use strict';
  var ID = 'desert-oasis-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a3320',
    playerColor: '#f4c95d',
    size: 20,
    start: [0, 13],
    speed: 6.4,
    jump: true,
    goal: 14,
    timeLimit: 110,
    camDist: 6.0,
    build: function (g) {
      var seed = 6109; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#5f6f66", "#8a6236", "#3f7f5f", "#259254"];
      var dm = ["rock", "crate", "barrel", "tree"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<14;i++){ x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; if(Math.hypot(x-0,z-13)<2.8){i--;continue;} g.item('gem',x,z,{value:10,color:'#f4c95d'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-13)<5){i--;continue;} g.enemy('robot',x,z,{color:'#7d8f95',speed:1.6,r:0.8,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('发现一颗宝石  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到滚烫岩石  −6'); },
  };
  new M3D.Runner(C);
})();