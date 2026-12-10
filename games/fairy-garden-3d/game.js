(function () {
  'use strict';
  var ID = 'fairy-garden-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#234a2c',
    playerColor: '#f0a8ff',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.2,
    jump: true,
    goal: 20,
    timeLimit: 150,
    camDist: 5.6,
    build: function (g) {
      var seed = 419;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<14;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('mushroom',x,z,{"color": "#d94f4f"}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('tree',x,z,{"color": "#2f8f5a"}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('balloon',x,z,{"color": "#f472b6"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('lamp',x,z,{"color": "#f0a8ff"}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('star',x,z,{color:["#f472b6", "#f4c95d", "#a3e635"][i%3],value:10}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<4.2){i--;continue;} g.enemy('bat',x,z,{color:["#b06ab3", "#8a4f9a"][i%2],speed:1.80,r:0.70,kind:'patrol',bx:x+(rnd()*2-1)*9,bz:z+(rnd()*2-1)*9}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集到花蜜  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被暗夜小妖撞到  −6'); },

  };
  new M3D.Runner(C);
})();
