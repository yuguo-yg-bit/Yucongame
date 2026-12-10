(function () {
  'use strict';
  var ID = 'harvest-rush-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#5a4a24',
    playerColor: '#a3e635',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.3,
    jump: true,
    goal: 22,
    timeLimit: 160,
    camDist: 5.6,
    build: function (g) {
      var seed = 1423;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('tree',x,z,{"color": "#5a8a3a"}); }
      for(i=0;i<12;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('mushroom',x,z,{"color": "#d94f4f"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('fence',x,z,{}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('water',x,z,{"w": 4, "d": 4}); }
      for(i=0;i<26;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('star',x,z,{color:["#f472b6", "#f4c95d", "#a3e635"][i%3],value:10}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('mushroom',x,z,{color:["#d94f4f"][i%1],value:12}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<4.2){i--;continue;} g.enemy('character',x,z,{color:["#8a6a3a", "#7a5a2a"][i%2],speed:0.90,r:0.80,kind:'patrol',bx:x+(rnd()*2-1)*9,bz:z+(rnd()*2-1)*9}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收获果蔬  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被稻草人拦住  −6'); },

  };
  new M3D.Runner(C);
})();
