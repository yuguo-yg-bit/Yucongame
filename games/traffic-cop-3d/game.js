(function () {
  'use strict';
  var ID = 'traffic-cop-3d';
  var C = {

    id: ID, mode: 'third', ground: '#3a4038', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: true, camDist: 5.8,
    goal: 16, timeLimit: 80,
    build: function (g) {
      var seed = 5666; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('lamp',x,z,{s:1+rnd()*(1-1),color:['#f4c95d'][i%1]}); }
      for(i=0;i<7;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('sign',x,z,{s:1+rnd()*(1-1),color:['#e05a5a'][i%1]}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('character',x,z,{value:10,color:['#f4c95d', '#7dd3fc', '#f472b6'][i%3]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('car',x,z,{color:['#e05a5a', '#7dd3fc', '#f4c95d'][i%3],speed:2.2,r:1.1,kind:'patrol',bx:Math.min(16,x+6),bz:z+4}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('引导一位行人  +' + it.value); },
    onHit: function (g) { g.addScore(-7); g.showMsg('被车辆撞到  −7'); },
  };
  new M3D.Runner(C);
})();
