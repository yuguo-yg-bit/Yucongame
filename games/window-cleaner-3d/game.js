(function () {
  'use strict';
  var ID = 'window-cleaner-3d';
  var C = {

    id: ID, mode: 'first', ground: '#5a6b78', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 13], speed: 5.2, jump: false, camDist: 5.8,
    goal: 14, timeLimit: 75,
    build: function (g) {
      var seed = 1006; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<5){continue;} g.prop('building',x,z,{s:1,color:['#2b6b4a', '#3a6b7a']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('lamp',x,z,{s:1,color:['#f4c95d']}); }
      for(i=0;i<2;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('sign',x,z,{s:1,color:['#1f6b45']}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('jelly',x,z,{value:10,s:0.7+rnd()*(0.85-0.7),color:['#a8d8e8']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('ufo',x,z,{color:['#8a9fb0'],speed:1.8,r:0.9,kind:'patrol',bx:Math.max(-16,Math.min(16,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('擦净一块玻璃  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到清洁无人机  −6'); },
  };
  new M3D.Runner(C);
})();
