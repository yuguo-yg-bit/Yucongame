(function () {
  'use strict';
  var ID = 'space-walk-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#141a2c',
    playerColor: '#38bdf8',
    size: 20,
    start: [0, 13],
    speed: 6.0,
    jump: true,
    goal: 16,
    timeLimit: 120,
    camDist: 6.0,
    build: function (g) {
      var seed = 6110; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#e8efe8", "#2b6b4a", "#7dd3fc", "#f4c95d"];
      var dm = ["rocket", "building", "crystal", "lamp"];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; if(Math.hypot(x-0,z-13)<2.8){i--;continue;} g.item('star',x,z,{value:10,color:'#7dd3fc'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-13)<5){i--;continue;} g.enemy('ufo',x,z,{color:'#8a9fb0',speed:1.5,r:0.8,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集到一颗星星  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上飞碟  −6'); },
  };
  new M3D.Runner(C);
})();