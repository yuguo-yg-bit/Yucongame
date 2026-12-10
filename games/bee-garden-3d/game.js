(function () {
  'use strict';
  var ID = 'bee-garden-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2a3820',
    playerColor: '#f4c95d',
    size: 20,
    start: [0, 13],
    speed: 6.4,
    jump: true,
    goal: 16,
    timeLimit: 110,
    camDist: 6.0,
    build: function (g) {
      var seed = 6115; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#1f7a43", "#14663a", "#557361", "#f472b6"];
      var dm = ["tree", "pine", "fence", "balloon"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; if(Math.hypot(x-0,z-13)<2.8){i--;continue;} g.item('star',x,z,{value:10,color:'#f4c95d'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-13)<5){i--;continue;} g.enemy('bat',x,z,{color:'#5a3f66',speed:1.7,r:0.8,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采到一罐花蜜  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被马蜂蜇到  −6'); },
  };
  new M3D.Runner(C);
})();