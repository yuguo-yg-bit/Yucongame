(function () {
  'use strict';
  var ID = 'book-shelf-3d';
  var C = {

    id: ID, mode: 'third', ground: '#3a4032', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 85,
    build: function (g) {
      var seed = 4999; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('shelf',x,z,{s:1+rnd()*(1.1-1),color:['#7a5a3c', '#8a6236'][i%2]}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*10; z=(rnd()*2-1)*10; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('table',x,z,{s:1+rnd()*(1-1),color:['#9a6b40'][i%1]}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('crate',x,z,{value:8,color:['#e07a5f', '#81b29a', '#f2cc8f'][i%3]}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#9fb0b6'][i%1],speed:1.5,r:0.8,kind:'patrol',bx:Math.min(16,x+6),bz:z+4}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('归位一本书  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到移动书车  −6'); },
  };
  new M3D.Runner(C);
})();
