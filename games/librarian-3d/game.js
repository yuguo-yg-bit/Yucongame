(function () {
  'use strict';
  var ID = 'librarian-3d';
  var C = {
    id: ID, mode: 'third', ground: '#2f2a24', playerColor: '#fbbf24',
    size: 20, start: [0, 13], speed: 5.6, jump: true,
    goal: 15, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 3441; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#7a5a3c", "#8a6236", "#5a3a2a", "#f4c95d"], dm = ["shelf", "table", "chair", "lamp"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('chest',x,z,{value:10,color:'#60a5fa'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('robot',x,z,{color:'#94a3b8',speed:1.7,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('把一本书归位  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到移动的书车  −6'); },
  };
  new M3D.Runner(C);
})();
