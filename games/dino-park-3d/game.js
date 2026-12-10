(function () {
  'use strict';
  var ID = 'dino-park-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2f5a2a',
    playerColor: '#a3e635',
    size: 22.0,
    start: [0.0, 14.0],
    speed: 5.4,
    jump: true,
    goal: 18,
    timeLimit: 160,
    camDist: 5.6,
    build: function (g) {
      var seed = 1849;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<14;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('tree',x,z,{"color": "#2f8f5a"}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('pine',x,z,{"color": "#14663a"}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('rock',x,z,{"color": "#5f6f66"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*20.0; z=(rnd()*2-1)*20.0; if(Math.hypot(x-0.0,z-14.0)<3.2){continue;} g.prop('water',x,z,{"w": 4, "d": 4}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*19.0; z=(rnd()*2-1)*19.0; if(Math.hypot(x-0.0,z-14.0)<2.8){i--;continue;} g.item('star',x,z,{color:["#e8f2d8", "#f4c95d", "#7dd3fc"][i%3],value:10}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*19.0; z=(rnd()*2-1)*19.0; if(Math.hypot(x-0.0,z-14.0)<4.2){i--;continue;} g.enemy('character',x,z,{color:["#4a7a4a", "#5a6a3a"][i%2],speed:1.80,r:0.90,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡到恐龙蛋  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被恐龙撞飞  −6'); },

  };
  new M3D.Runner(C);
})();
