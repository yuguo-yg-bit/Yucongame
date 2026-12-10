(function () {
  'use strict';
  var ID = 'gem-mine-3d';
  var C = {
    id: ID, mode: 'third', ground: '#3a2f28', playerColor: '#fbbf24',
    size: 19, start: [0, 13], speed: 5.8, jump: true,
    goal: 15, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 2307; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#6b5a3a", "#8a6236", "#4a3a2a", "#7a6a5a"], dm = ["rock", "crate", "barrel", "machine"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('gem',x,z,{value:10,color:'#38bdf8'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('robot',x,z,{color:'#94a3b8',speed:2.0,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('开采一颗闪亮宝石  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被疾驰的矿车撞到  −6'); },
  };
  new M3D.Runner(C);
})();
