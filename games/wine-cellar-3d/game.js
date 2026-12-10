(function () {
  'use strict';
  var ID = 'wine-cellar-3d';
  var C = {
    id: ID, mode: 'third', ground: '#2a1f24', playerColor: '#f472b6',
    size: 19, start: [0, 13], speed: 5.6, jump: true,
    goal: 14, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 4057; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#7e22ce", "#7a5a3c", "#5a3a2a", "#f4c95d"], dm = ["barrel", "shelf", "crate", "lamp"];
      for(i=0;i<17;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('barrel',x,z,{value:10,color:'#a855f7'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('character',x,z,{color:'#831843',speed:1.6,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('品鉴一桶陈年佳酿  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到酒窖管理员  −6'); },
  };
  new M3D.Runner(C);
})();
