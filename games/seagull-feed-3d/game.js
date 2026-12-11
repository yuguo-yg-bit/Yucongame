(function () {
  'use strict';
  var ID = 'seagull-feed-3d';
  var C = {

    id: ID, mode: 'third', ground: '#c8b98f', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 16, timeLimit: 75,
    build: function (g) {
      var seed = 1009; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('water',x,z,{s:4,color:['#2b8fb3']}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('rock',x,z,{s:1,color:['#7a8a80']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('lamp',x,z,{s:1,color:['#f4c95d']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('fence',x,z,{s:1,color:['#557361']}); }
      for(i=0;i<28;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('fish',x,z,{value:10,s:0.75+rnd()*(0.9-0.75),color:['#f4a261', '#e0b050']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('bat',x,z,{color:['#d8d8c8'],speed:1.8,r:0.6,kind:'patrol',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡起一条小鱼  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被贪吃的大鸟撞到  −6'); },
  };
  new M3D.Runner(C);
})();
