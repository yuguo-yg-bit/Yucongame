(function () {
  'use strict';
  var ID = 'fish-market-3d';
  var C = {

    id: ID, mode: 'third', ground: '#2e4a5a', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 16, timeLimit: 80,
    build: function (g) {
      var seed = 4777; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('barrel',x,z,{s:1+rnd()*(1.1-1),color:['#3f7f5f'][i%1]}); }
      for(i=0;i<7;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('crate',x,z,{s:0.9+rnd()*(1.1-0.9),color:['#6d8a78'][i%1]}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('fish',x,z,{value:10,color:['#f4a261', '#7dd3fc', '#f472b6'][i%3]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('jelly',x,z,{color:['#c084fc'][i%1],speed:1.4,r:0.85,kind:'patrol',bx:Math.min(16,x+6),bz:z+4}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*11; z=(rnd()*2-1)*11; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#9fb0b6'][i%1],speed:1.6,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('分拣一条鲜鱼  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被水母缠住  −6'); },
  };
  new M3D.Runner(C);
})();
