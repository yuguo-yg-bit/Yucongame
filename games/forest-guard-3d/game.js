(function () {
  'use strict';
  var ID = 'forest-guard-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1b3320',
    playerColor: '#a3e635',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.3,
    jump: true,
    goal: 18,
    timeLimit: 150,
    camDist: 5.6,
    build: function (g) {
      var seed = 113;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<16;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('tree',x,z,{"color": "#1f6b3a"}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('pine',x,z,{"color": "#14663a"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('rock',x,z,{"color": "#5f6f66", "solid": true, "sw": 0.8, "sd": 0.8}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('lamp',x,z,{}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('gem',x,z,{color:["#38bdf8", "#a3e635", "#f4c95d"][i%3],value:10}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<4.2){i--;continue;} g.enemy('bat',x,z,{color:["#6b4a78", "#7a4f6a"][i%2],speed:1.90,r:0.70,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集到萤火晶石  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被林中精怪撞到  −6'); },

  };
  new M3D.Runner(C);
})();
