(function () {
  'use strict';
  var ID = 'ice-rink-3d';
  var C = {
    id: ID, mode: 'third', ground: '#1f3a4a', playerColor: '#7dd3fc',
    size: 20, start: [0, 13], speed: 6.4, jump: false,
    goal: 15, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 2617; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#38bdf8", "#bae6fd", "#7dd3fc", "#e0f2fe"], dm = ["cone", "lamp", "sign", "fence"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('ice',x,z,{value:10,color:'#e0f2fe'}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('penguin',x,z,{color:'#38bdf8',speed:2.1,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集一枚冰晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到滑行的冰球  −6'); },
  };
  new M3D.Runner(C);
})();
