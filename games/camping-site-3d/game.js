(function () {
  'use strict';
  var ID = 'camping-site-3d';
  var C = {
    id: ID, mode: 'third', ground: '#1f3626', playerColor: '#fbbf24',
    size: 20, start: [0, 13], speed: 5.8, jump: true,
    goal: 14, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 2929; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#1f5a35", "#5f6f66", "#8a6236", "#3f7f5f"], dm = ["pine", "rock", "crate", "fence"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<17;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('crate',x,z,{value:10,color:'#d97706'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('character',x,z,{color:'#7a4a2f',speed:1.6,r:0.9,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡到一捆木柴  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被林中野兽撞到  −6'); },
  };
  new M3D.Runner(C);
})();
