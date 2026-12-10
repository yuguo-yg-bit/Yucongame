(function () {
  'use strict';
  var ID = 'splash-park-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1a3440',
    playerColor: '#38bdf8',
    size: 20,
    start: [0, 13],
    speed: 6.4,
    jump: true,
    goal: 16,
    timeLimit: 120,
    camDist: 6.0,
    build: function (g) {
      var seed = 6120; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#2b8fb3", "#7dd3fc", "#5f6f66", "#f4c95d"];
      var dm = ["water", "slide", "rock", "lamp"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; if(Math.hypot(x-0,z-13)<2.8){i--;continue;} g.item('ring',x,z,{value:10,color:'#38bdf8'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-13)<5){i--;continue;} g.enemy('jelly',x,z,{color:'#c084fc',speed:1.6,r:0.8,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡到一个游泳圈  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被水花溅了一身  −6'); },
  };
  new M3D.Runner(C);
})();