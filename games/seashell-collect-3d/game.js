(function () {
  'use strict';
  var ID = 'seashell-collect-3d';
  var C = {

    id: ID, mode: 'third', ground: '#d9c9a0', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 15, timeLimit: 75,
    build: function (g) {
      var seed = 1007; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('tree',x,z,{s:1,color:['#1f7a43']}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('rock',x,z,{s:1,color:['#7a8a80']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('water',x,z,{s:4,color:['#2b8fb3']}); }
      for(i=0;i<26;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('mushroom',x,z,{value:10,s:0.75+rnd()*(0.85-0.75),color:['#f0d0a0', '#e8b8b0']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('bat',x,z,{color:['#e0603a'],speed:1.6,r:0.6,kind:'patrol',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡到一枚贝壳  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被小螃蟹夹到  −6'); },
  };
  new M3D.Runner(C);
})();
