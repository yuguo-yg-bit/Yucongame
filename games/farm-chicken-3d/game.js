(function () {
  'use strict';
  var ID = 'farm-chicken-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#263a24',
    playerColor: '#f4c95d',
    size: 20,
    start: [0, 13],
    speed: 6.2,
    jump: true,
    goal: 16,
    timeLimit: 110,
    camDist: 6.0,
    build: function (g) {
      var seed = 6111; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#557361", "#8a6236", "#3f7f5f", "#1f7a43"];
      var dm = ["fence", "crate", "barrel", "tree"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; if(Math.hypot(x-0,z-13)<2.8){i--;continue;} g.item('coin',x,z,{value:10,color:'#f4e0b0'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-13)<5){i--;continue;} g.enemy('character',x,z,{color:'#e05a5a',speed:1.6,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡到一枚鸡蛋  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被公鸡追啄  −6'); },
  };
  new M3D.Runner(C);
})();