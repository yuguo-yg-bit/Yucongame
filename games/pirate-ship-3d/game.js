(function () {
  'use strict';
  var ID = 'pirate-ship-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2b2418',
    playerColor: '#f4c95d',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.2,
    jump: true,
    goal: 20,
    timeLimit: 150,
    camDist: 5.6,
    build: function (g) {
      var seed = 613;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<14;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('barrel',x,z,{}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('crate',x,z,{}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('sign',x,z,{"color": "#8a5a34"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('fence',x,z,{}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('coin',x,z,{color:["#f4c95d", "#ffe9a8"][i%2],value:10}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('chest',x,z,{color:["#b98349"][i%1],value:15}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<4.2){i--;continue;} g.enemy('character',x,z,{color:["#8b3a3a", "#7a3a5a"][i%2],speed:1.90,r:0.80,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('搜到金币  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被海盗守卫抓到  −6'); },

  };
  new M3D.Runner(C);
})();
