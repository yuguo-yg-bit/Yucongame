(function () {
  'use strict';
  var ID = 'ninja-train-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#22262e',
    playerColor: '#f0a8ff',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.6,
    jump: true,
    goal: 18,
    timeLimit: 150,
    camDist: 5.6,
    build: function (g) {
      var seed = 1013;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('car',x,z,{"color": "#3a4a5a"}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('crate',x,z,{}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('lamp',x,z,{"color": "#f0a8ff"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('barrel',x,z,{}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('star',x,z,{color:["#e0e8f0", "#f472b6", "#f4c95d"][i%3],value:10}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<4.2){i--;continue;} g.enemy('robot',x,z,{color:["#3a4a55", "#2a3038"][i%2],speed:2.00,r:0.80,kind:'patrol',bx:x+(rnd()*2-1)*9,bz:z+(rnd()*2-1)*9}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拿到手里剑  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被黑衣守卫发现  −6'); },

  };
  new M3D.Runner(C);
})();
