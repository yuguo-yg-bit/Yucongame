(function () {
  'use strict';
  var ID = 'clock-tower-3d';
  var C = {
    id: ID, mode: 'third', ground: '#2f2a3a', playerColor: '#facc15',
    size: 19, start: [0, 13], speed: 5.6, jump: true,
    goal: 14, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 3953; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#4a4a6a", "#6b7280", "#f4c95d", "#3a3a5a"], dm = ["building", "machine", "lamp", "crate"];
      for(i=0;i<17;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<17;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('coin',x,z,{value:10,color:'#fde047'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('robot',x,z,{color:'#94a3b8',speed:1.8,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾取一枚精密齿轮  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被齿轮守卫撞到  −6'); },
  };
  new M3D.Runner(C);
})();
