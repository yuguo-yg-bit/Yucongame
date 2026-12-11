(function () {
  'use strict';
  var ID = 'dog-walk-3d';
  var C = {

    id: ID, mode: 'third', ground: '#2f6a3f', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 16, timeLimit: 80,
    build: function (g) {
      var seed = 4222; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('tree',x,z,{s:0.9+rnd()*(1.3-0.9),color:['#1f7a43', '#259254'][i%2]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('pine',x,z,{s:1+rnd()*(1.4-1),color:['#14663a'][i%1]}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('star',x,z,{value:8,color:['#f4c95d', '#f7e0a0'][i%2]}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#c8a06a', '#b8905a'][i%2],speed:1.5,r:0.85,kind:'patrol',bx:Math.min(16,x+6),bz:z+4}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡到一根骨头  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被大狗撞到  −6'); },
  };
  new M3D.Runner(C);
})();
