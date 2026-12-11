(function () {
  'use strict';
  var ID = 'vacuum-robot-3d';
  var C = {

    id: ID, mode: 'first', ground: '#7a8a7a', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 11], speed: 5.2, jump: true, camDist: 5.8,
    goal: 16, timeLimit: 75,
    build: function (g) {
      var seed = 1017; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 11;
      for(i=0;i<5;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('table',x,z,{s:1,color:['#9a6b40']}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('chair',x,z,{s:1,color:['#3f8a5c']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('shelf',x,z,{s:1,color:['#8a5a3c']}); }
      for(i=0;i<2;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('bed',x,z,{s:1,color:['#4a6b58']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('lamp',x,z,{s:1,color:['#f4c95d']}); }
      for(i=0;i<28;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('jelly',x,z,{value:10,s:0.65+rnd()*(0.8-0.65),color:['#a0a8a0']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#9fb0b6'],speed:1.6,r:0.8,kind:'chase',bx:Math.max(-14,Math.min(14,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('吸走一团灰尘  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到另一台机器人  −6'); },
  };
  new M3D.Runner(C);
})();
