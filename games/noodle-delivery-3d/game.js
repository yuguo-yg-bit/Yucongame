(function () {
  'use strict';
  var ID = 'noodle-delivery-3d';
  var C = {

    id: ID, mode: 'third', ground: '#4a3a2e', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: true, camDist: 5.8,
    goal: 16, timeLimit: 80,
    build: function (g) {
      var seed = 4444; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<7;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('table',x,z,{s:1+rnd()*(1-1),color:['#9a6b40'][i%1]}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('chair',x,z,{s:1+rnd()*(1-1),color:['#3f8a5c'][i%1]}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('barrel',x,z,{value:9,color:['#e8c07a', '#d8a55c'][i%2]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc'][i%1],speed:1.8,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('送出一碗拉面  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞翻了东西  −6'); },
  };
  new M3D.Runner(C);
})();
