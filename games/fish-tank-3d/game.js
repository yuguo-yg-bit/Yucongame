(function () {
  'use strict';
  var ID = 'fish-tank-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#16303a',
    playerColor: '#38bdf8',
    size: 19,
    start: [0, 12],
    speed: 5.8,
    jump: true,
    goal: 14,
    timeLimit: 110,
    camDist: 6.0,
    build: function (g) {
      var seed = 6116; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#2b8fb3", "#5f6f66", "#7dd3fc", "#1f7a43"];
      var dm = ["water", "rock", "crystal", "tree"];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<14;i++){ x=(rnd()*2-1)*15.5; z=(rnd()*2-1)*15.5; if(Math.hypot(x-0,z-12)<2.8){i--;continue;} g.item('fish',x,z,{value:10,color:'#f4a261'}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0,z-12)<5){i--;continue;} g.enemy('jelly',x,z,{color:'#c084fc',speed:1.4,r:0.8,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('喂饱一条小鱼  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上水母  −6'); },
  };
  new M3D.Runner(C);
})();