(function () {
  'use strict';
  var ID = 'study-room-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2a2f3a',
    playerColor: '#7dd3fc',
    size: 19,
    start: [0, 12],
    speed: 6.0,
    jump: true,
    goal: 14,
    timeLimit: 100,
    camDist: 6.0,
    build: function (g) {
      var seed = 6117; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#9a6b40", "#3f8a5c", "#7a5a3c", "#f4c95d"];
      var dm = ["table", "chair", "shelf", "lamp"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<14;i++){ x=(rnd()*2-1)*15.5; z=(rnd()*2-1)*15.5; if(Math.hypot(x-0,z-12)<2.8){i--;continue;} g.item('gem',x,z,{value:10,color:'#7dd3fc'}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0,z-12)<5){i--;continue;} g.enemy('robot',x,z,{color:'#7d8f95',speed:1.5,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡到一份学习笔记  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到课桌  −6'); },
  };
  new M3D.Runner(C);
})();