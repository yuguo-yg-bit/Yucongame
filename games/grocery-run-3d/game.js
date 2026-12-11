(function () {
  'use strict';
  var ID = 'grocery-run-3d';
  var C = {

    id: ID, mode: 'first', ground: '#3a3a2e', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: false, camDist: 5.8,
    goal: 15, timeLimit: 75,
    build: function (g) {
      var seed = 4111; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<7;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('shelf',x,z,{s:1+rnd()*(1.2-1),color:['#7a5a3c'][i%1]}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('barrel',x,z,{s:0.9+rnd()*(1.1-0.9),color:['#4a7f5f'][i%1]}); }
      for(i=0;i<20;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('crate',x,z,{value:10,color:['#e0a458', '#c98b4b', '#f0cf8a'][i%3]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc', '#9fb0b6'][i%2],speed:1.7,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收入一件商品  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到理货机器人  −6'); },
  };
  new M3D.Runner(C);
})();
