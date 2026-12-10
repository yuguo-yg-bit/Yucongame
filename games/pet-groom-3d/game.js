(function () {
  'use strict';
  var ID = 'pet-groom-3d';
  var C = {
    id: ID, mode: 'first', ground: '#3a2f3a', playerColor: '#f9a8d4',
    size: 19, start: [0, 12], speed: 5.2, jump: false,
    goal: 14, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 3133; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#f9a8d4", "#7dd3fc", "#8a6236", "#4a7a5a"], dm = ["table", "sink", "shelf", "bin"];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-12)<3.4){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-12)<3){i--;continue;} g.item('star',x,z,{value:10,color:'#fda4af'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-0,z-12)<6){i--;continue;} g.enemy('character',x,z,{color:'#c0843c',speed:1.6,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收获一颗爱心  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞翻了美容台  −6'); },
  };
  new M3D.Runner(C);
})();
