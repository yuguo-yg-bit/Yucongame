(function () {
  'use strict';
  var ID = 'popcorn-stand-3d';
  var C = {

    id: ID, mode: 'third', ground: '#8a6a5a', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 11], speed: 5.2, jump: true, camDist: 5.8,
    goal: 15, timeLimit: 70,
    build: function (g) {
      var seed = 1016; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 11;
      for(i=0;i<3;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('machine',x,z,{s:1,color:['#427a5c']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('counter',x,z,{s:1,color:['#2f6a4a']}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('chair',x,z,{s:1,color:['#3f8a5c']}); }
      for(i=0;i<2;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('sign',x,z,{s:1,color:['#f4c95d']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('lamp',x,z,{s:1,color:['#f4c95d']}); }
      for(i=0;i<26;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('barrel',x,z,{value:10,s:0.7+rnd()*(0.8-0.7),color:['#f4e4b0']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('character',x,z,{color:['#c0a0d8'],speed:1.8,r:0.7,kind:'chase',bx:Math.max(-14,Math.min(14,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('抱起一桶爆米花  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到散场的人群  −6'); },
  };
  new M3D.Runner(C);
})();
