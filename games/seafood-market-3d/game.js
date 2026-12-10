(function () {
  'use strict';
  var ID = 'seafood-market-3d';
  var C = {
    id: ID, mode: 'third', ground: '#1f3540', playerColor: '#67e8f9',
    size: 20, start: [0, 13], speed: 6.0, jump: true,
    goal: 15, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 3749; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#2f6a7a", "#8a6236", "#3a5a6a", "#1f6b45"], dm = ["counter", "crate", "barrel", "sign"];
      for(i=0;i<17;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('fish',x,z,{value:10,color:'#7dd3fc'}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('jelly',x,z,{color:'#f472b6',speed:1.7,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收购一条新鲜海鱼  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到湿滑的水母  −6'); },
  };
  new M3D.Runner(C);
})();
