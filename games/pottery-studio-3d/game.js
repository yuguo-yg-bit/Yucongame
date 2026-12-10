(function () {
  'use strict';
  var ID = 'pottery-studio-3d';
  var C = {
    id: ID, mode: 'first', ground: '#3a2f2a', playerColor: '#fb923c',
    size: 19, start: [0, 12], speed: 5.2, jump: false,
    goal: 14, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 3647; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#8a6236", "#7a5a3c", "#5a3a2a", "#f4c95d"], dm = ["table", "shelf", "bin", "lamp"];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-12)<3.4){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-12)<3){i--;continue;} g.item('star',x,z,{value:10,color:'#fdba74'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-0,z-12)<6){i--;continue;} g.enemy('robot',x,z,{color:'#a16207',speed:1.7,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('揉好一团陶土  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到旋转的陶艺转盘  −6'); },
  };
  new M3D.Runner(C);
})();
