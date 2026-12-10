(function () {
  'use strict';
  var ID = 'butterfly-garden-3d';
  var C = {
    id: ID, mode: 'third', ground: '#1e3a2f', playerColor: '#fb7185',
    size: 20, start: [0, 13], speed: 5.6, jump: true,
    goal: 15, timeLimit: 100, camDist: 6.0,
    build: function (g) {
      var seed = 2513; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#2f7a43", "#1f5a35", "#c0843c", "#3f7f5f"], dm = ["tree", "pine", "mushroom", "fence"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.85+rnd()*0.4}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-0,z-13)<3){i--;continue;} g.item('star',x,z,{value:10,color:'#fda4af'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-0,z-13)<6){i--;continue;} g.enemy('bat',x,z,{color:'#1f2937',speed:1.6,r:0.7,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集一缕花蜜  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被花间蜘蛛吓到  −6'); },
  };
  new M3D.Runner(C);
})();
