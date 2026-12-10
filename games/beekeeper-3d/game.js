(function () {
  'use strict';
  var ID = 'beekeeper-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3a4a1e',
    playerColor: '#f4c95d',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.2,
    jump: true,
    goal: 20,
    timeLimit: 150,
    camDist: 5.6,
    build: function (g) {
      var seed = 1109;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('mushroom',x,z,{"color": "#d94f4f"}); }
      for(i=0;i<12;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('tree',x,z,{"color": "#3f8a4a"}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('balloon',x,z,{"color": "#f4c95d"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('barrel',x,z,{"color": "#8a6236"}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('gem',x,z,{color:["#f4c95d", "#fbbf24", "#fde68a"][i%3],value:10}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<4.2){i--;continue;} g.enemy('jelly',x,z,{color:["#f4c95d", "#fbbf24"][i%2],speed:1.90,r:0.70,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集到蜂蜜  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被蜜蜂蜇到  −6'); },

  };
  new M3D.Runner(C);
})();
