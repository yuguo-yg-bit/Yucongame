(function () {
  'use strict';
  var ID = 'library-heist-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2a2f3a',
    playerColor: '#7dd3fc',
    size: 20,
    start: [0, 13],
    speed: 6.2,
    jump: true,
    goal: 16,
    timeLimit: 110,
    camDist: 6.0,
    build: function (g) {
      var seed = 6103; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#7a5a3c", "#9a6b40", "#f4c95d", "#2b6b4a"];
      var dm = ["shelf", "table", "lamp", "building"];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0,z-13)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; if(Math.hypot(x-0,z-13)<2.8){i--;continue;} g.item('gem',x,z,{value:10,color:'#38bdf8'}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-13)<5){i--;continue;} g.enemy('robot',x,z,{color:'#7d8f95',speed:1.5,r:0.8,kind:'patrol',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('找到一本秘籍  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上书架  −6'); },
  };
  new M3D.Runner(C);
})();