(function () {
  'use strict';
  var ID = 'vineyard-3d';
  var C = {

    id: ID, mode: 'third', ground: '#4a3a52', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 85,
    build: function (g) {
      var seed = 5999; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<11;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('tree',x,z,{s:0.9+rnd()*(1.2-0.9),color:['#2f7a4f', '#3a8a5a'][i%2]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('fence',x,z,{s:1+rnd()*(1-1),color:['#557361'][i%1]}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('gem',x,z,{value:8,color:['#a855f7', '#7c3aed', '#c084fc'][i%3]}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#c8a06a'][i%1],speed:1.5,r:0.85,kind:'patrol',bx:Math.min(16,x+6),bz:z+4}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('摘下一串葡萄  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被稻草人撞到  −6'); },
  };
  new M3D.Runner(C);
})();
