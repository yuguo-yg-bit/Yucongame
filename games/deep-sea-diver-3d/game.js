(function () {
  'use strict';
  var ID = 'deep-sea-diver-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#0d2b3e',
    playerColor: '#38bdf8',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.0,
    jump: true,
    goal: 18,
    timeLimit: 150,
    camDist: 5.6,
    build: function (g) {
      var seed = 307;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('rock',x,z,{"color": "#3a6a78"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('pine',x,z,{"color": "#1f6b5a"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('fish',x,z,{"color": "#f4a261"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('water',x,z,{"w": 5, "d": 5}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('gem',x,z,{color:["#e0f7ff", "#7dd3fc", "#f4c95d"][i%3],value:10}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<4.2){i--;continue;} g.enemy('jelly',x,z,{color:["#c084fc", "#a855f7"][i%2],speed:1.70,r:0.80,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采到一颗珍珠  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到毒水母被蜇  −6'); },

  };
  new M3D.Runner(C);
})();
