(function () {
  'use strict';
  var ID = 'bird-feed-3d';
  var C = {

    id: ID, mode: 'third', ground: '#355a45', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.2, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 85,
    build: function (g) {
      var seed = 6006; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('tree',x,z,{s:0.9+rnd()*(1.3-0.9),color:['#1f7a43', '#259254'][i%2]}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('mushroom',x,z,{s:1+rnd()*(1.2-1),color:['#d94f4f'][i%1]}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('star',x,z,{value:8,color:['#f4c95d', '#f7e0a0'][i%2]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('bat',x,z,{color:['#5a3f66'][i%1],speed:1.7,r:0.8,kind:'patrol',bx:Math.min(16,x+6),bz:z+4}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('引来一只小鸟  +' + it.value); },
    onHit: function (g) { g.addScore(-5); g.showMsg('被蝙蝠撞到  −5'); },
  };
  new M3D.Runner(C);
})();
