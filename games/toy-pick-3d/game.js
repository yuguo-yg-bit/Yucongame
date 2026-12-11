(function () {
  'use strict';
  var ID = 'toy-pick-3d';
  var C = {

    id: ID, mode: 'third', ground: '#3e3a5a', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 80,
    build: function (g) {
      var seed = 4555; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('cone',x,z,{s:1+rnd()*(1.2-1),color:['#ff8c42', '#7dd3fc'][i%2]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('crate',x,z,{s:0.9+rnd()*(1.1-0.9),color:['#8a6236'][i%1]}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('star',x,z,{value:8,color:['#f4c95d', '#f472b6', '#7dd3fc'][i%3]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#c084fc', '#a78bfa'][i%2],speed:1.6,r:0.8,kind:'patrol',bx:Math.min(16,x+6),bz:z+4}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('捡到一个玩具  +' + it.value); },
    onHit: function (g) { g.addScore(-5); g.showMsg('撞到玩具机器人  −5'); },
  };
  new M3D.Runner(C);
})();
