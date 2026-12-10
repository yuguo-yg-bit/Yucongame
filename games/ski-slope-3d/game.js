(function () {
  'use strict';
  var ID = 'ski-slope-3d';
  var C = {
    id: ID, mode: 'third', ground: '#e2e8f0', playerColor: '#ef4444',
    size: 20, start: [0, 13], speed: 6.6, jump: true,
    goal: 15, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 3237; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#1f5a35", "#ef4444", "#94a3b8", "#f97316"], dm = ["pine", "flag", "rock", "cone"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('coin',x,z,{value:10,color:'#fbbf24'}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('penguin',x,z,{color:'#f8fafc',speed:2.0,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('穿越一处旗门  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到雪人障碍  −6'); },
  };
  new M3D.Runner(C);
})();
