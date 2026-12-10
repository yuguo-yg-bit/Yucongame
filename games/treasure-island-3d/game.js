(function () {
  'use strict';
  var ID = 'treasure-island-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#c8a860',
    playerColor: '#f4c95d',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 160,
    camDist: 5.6,
    build: function (g) {
      var seed = 1741;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('water',x,z,{"w": 5, "d": 5}); }
      for(i=0;i<12;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('tree',x,z,{"color": "#2f8f5a"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('rock',x,z,{"color": "#8a7355"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('barrel',x,z,{}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('chest',x,z,{color:["#b98349", "#f4c95d"][i%2],value:12}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<4.2){i--;continue;} g.enemy('character',x,z,{color:["#8b3a3a", "#6a4a8a"][i%2],speed:1.90,r:0.80,kind:'patrol',bx:x+(rnd()*2-1)*9,bz:z+(rnd()*2-1)*9}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('挖到一只宝箱  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被守宝海盗拦下  −6'); },

  };
  new M3D.Runner(C);
})();
