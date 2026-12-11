(function () {
  'use strict';
  var ID = 'flower-delivery-3d';
  var C = {

    id: ID, mode: 'third', ground: '#3a4a3a', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 13], speed: 5.6, jump: true, camDist: 5.8,
    goal: 15, timeLimit: 80,
    build: function (g) {
      var seed = 4333; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('lamp',x,z,{s:1+rnd()*(1-1),color:['#f4c95d'][i%1]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('sign',x,z,{s:1+rnd()*(1-1),color:['#1f6b45'][i%1]}); }
      for(i=0;i<21;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('balloon',x,z,{value:10,color:['#f472b6', '#fb7185', '#c084fc'][i%3]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#9fb0b6'][i%1],speed:1.7,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('送达一束鲜花  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到行人  −6'); },
  };
  new M3D.Runner(C);
})();
