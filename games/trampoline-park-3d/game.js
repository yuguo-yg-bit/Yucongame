(function () {
  'use strict';
  var ID = 'trampoline-park-3d';
  var C = {
    id: ID, mode: 'third', ground: '#2b3a4a', playerColor: '#fbbf24',
    size: 20, start: [0, 13], speed: 6.2, jump: true,
    goal: 14, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 2101; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#f472b6", "#fbbf24", "#60a5fa", "#a3e635"], dm = ["cone", "crate", "flag", "ring"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<17;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('star',x,z,{value:10,color:'#fde047'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('penguin',x,z,{color:'#f472b6',speed:1.8,r:0.8,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('踩到一颗弹跳星星  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到蹦床护栏  −6'); },
  };
  new M3D.Runner(C);
})();
