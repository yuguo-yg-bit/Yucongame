(function () {
  'use strict';
  var ID = 'cat-cafe-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#2b2438',
    playerColor: '#f4a261',
    size: 19,
    start: [0, 12],
    speed: 5.8,
    jump: true,
    goal: 12,
    timeLimit: 100,
    camDist: 6.0,
    build: function (g) {
      var seed = 6102; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      var dc = ["#9a6b40", "#3f8a5c", "#7a5a3c", "#f4c95d"];
      var dm = ["table", "chair", "counter", "shelf", "lamp"];
      for(i=0;i<16;i++){ x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0; if(Math.hypot(x-0,z-12)<3.6){continue;} g.prop(dm[i%dm.length],x,z,{color:dc[i%dc.length],s:0.9+rnd()*0.3}); }
      for(i=0;i<12;i++){ x=(rnd()*2-1)*15.5; z=(rnd()*2-1)*15.5; if(Math.hypot(x-0,z-12)<2.8){i--;continue;} g.item('star',x,z,{value:10,color:'#ff8fb1'}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0,z-12)<5){i--;continue;} g.enemy('jelly',x,z,{color:'#c084fc',speed:1.4,r:0.8,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('猫咪蹭出爱心  +10'); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞翻了桌椅  −6'); },
  };
  new M3D.Runner(C);
})();