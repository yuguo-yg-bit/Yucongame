(function () {
  'use strict';
  var ID = 'snow-summit-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#d8e8ef',
    playerColor: '#e05a5a',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 150,
    camDist: 5.6,
    build: function (g) {
      var seed = 1529;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<12;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('ice',x,z,{"w": 4, "d": 4}); }
      for(i=0;i<12;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('pine',x,z,{"color": "#2a5a3a"}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('rock',x,z,{"color": "#a8b8c8"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('flag',x,z,{"color": "#e05a5a"}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('flag',x,z,{color:["#e05a5a", "#f4c95d", "#7dd3fc"][i%3],value:10}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<4.2){i--;continue;} g.enemy('penguin',x,z,{color:["#26333c"][i%1],speed:1.70,r:0.70,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('插上一面登山旗  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被企鹅撞倒  −6'); },

  };
  new M3D.Runner(C);
})();
