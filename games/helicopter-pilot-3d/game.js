(function () {
  'use strict';
  var ID = 'helicopter-pilot-3d';
  var C = {

    id: ID, mode: 'third', ground: '#3a4a52', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 13], speed: 5.6, jump: true, camDist: 5.8,
    goal: 15, timeLimit: 85,
    build: function (g) {
      var seed = 5777; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<7;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('building',x,z,{s:1.2+rnd()*(1.8-1.2),color:['#4a6b58', '#5b6f64'][i%2]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('flag',x,z,{s:1+rnd()*(1-1),color:['#e05a5a'][i%1]}); }
      for(i=0;i<21;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('star',x,z,{value:11,color:['#f4c95d', '#a3e635'][i%2]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('ufo',x,z,{color:['#8a9fb0'][i%1],speed:1.9,r:0.9,kind:'patrol',bx:Math.min(17,x+6),bz:z+4}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('救起一名被困者  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到障碍物  −6'); },
  };
  new M3D.Runner(C);
})();
