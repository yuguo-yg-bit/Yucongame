(function () {
  'use strict';
  var ID = 'berry-pick-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1f3a26',
    playerColor: '#e05a5a',
    size: 20,
    start: [0, 13],
    speed: 6.2,
    jump: true,
    goal: 16,
    timeLimit: 110,
    camDist: 6.0,
    build: function (g) {
      var seed = 6106; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#1f7a43", "#8a6236", "#3f7f5f", "#557361"];
      var dm = ["tree", "crate", "barrel", "fence"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; if(Math.hypot(x-0,z-13)<2.8){i--;continue;} g.item('mushroom',x,z,{value:10,color:'#d94f4f'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-13)<5){i--;continue;} g.enemy('penguin',x,z,{color:'#26333c',speed:1.6,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采到一颗草莓  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被稻草人吓到  −6'); },
  };
  new M3D.Runner(C);
})();