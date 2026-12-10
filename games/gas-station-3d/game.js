(function () {
  'use strict';
  var ID = 'gas-station-3d';
  var C = {
    id: ID, mode: 'third', ground: '#2a3038', playerColor: '#facc15',
    size: 20, start: [0, 13], speed: 6.0, jump: true,
    goal: 15, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 3339; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#ef4444", "#3a5a7a", "#facc15", "#6b7280"], dm = ["car", "building", "sign", "barrel"];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-0,z-13)<4.0){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('barrel',x,z,{value:10,color:'#22c55e'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('car',x,z,{color:'#60a5fa',speed:2.2,r:1.0,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('为一辆车加满油  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被进站车辆撞到  −6'); },
  };
  new M3D.Runner(C);
})();
