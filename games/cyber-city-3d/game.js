(function () {
  'use strict';
  var ID = 'cyber-city-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#161a24',
    playerColor: '#f0a8ff',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.5,
    jump: true,
    goal: 20,
    timeLimit: 150,
    camDist: 5.6,
    build: function (g) {
      var seed = 1637;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<14;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('building',x,z,{"color": "#2a2a4a", "h": 5}); }
      for(i=0;i<12;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('lamp',x,z,{"color": "#f0a8ff"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('sign',x,z,{"color": "#7dd3fc"}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('ufo',x,z,{}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('crystal',x,z,{color:["#f0a8ff", "#38bdf8", "#a3e635"][i%3],value:10}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<4.2){i--;continue;} g.enemy('ufo',x,z,{color:["#8a9fb0", "#6a7f95"][i%2],speed:2.00,r:0.80,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('截获数据晶体  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被无人机锁定  −6'); },

  };
  new M3D.Runner(C);
})();
