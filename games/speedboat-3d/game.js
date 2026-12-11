(function () {
  'use strict';
  var ID = 'speedboat-3d';
  var C = {

    id: ID, mode: 'third', ground: '#245a6a', playerColor: '#a3e635', playerModel: 'character',
    size: 18, start: [0, 14], speed: 6.0, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 90,
    build: function (g) {
      var seed = 5888; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 14;
      for(i=0;i<10;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('rock',x,z,{s:1+rnd()*(1.5-1),color:['#5f6f66'][i%1]}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('flag',x,z,{s:1+rnd()*(1-1),color:['#e05a5a'][i%1]}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('ring',x,z,{value:9,color:['#a3e635', '#f4c95d'][i%2]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('jelly',x,z,{color:['#7dd3fc'][i%1],speed:1.5,r:0.9,kind:'patrol',bx:Math.min(18,x+6),bz:z+4}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('穿越一个浮标  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上礁石  −6'); },
  };
  new M3D.Runner(C);
})();
