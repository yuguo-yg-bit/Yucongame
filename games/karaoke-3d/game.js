(function () {
  'use strict';
  var ID = 'karaoke-3d';
  var C = {
    id: ID, mode: 'third', ground: '#4a2f4a', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.2, jump: true, camDist: 6.0,
    goal: 18, timeLimit: 80,
    build: function (g) {
  var seed=1177; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<5;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('machine',x,z,{s:(1.0+rnd()*0.1),color:['#5a4a7a'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('counter',x,z,{s:1.0,color:['#2f6a4a'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.5){continue;} g.prop('chair',x,z,{s:1.0,color:['#3f8a5c'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<18;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:10,color:['#f472b6','#f4c95d'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:['#5a3f66'][i%1],speed:1.6,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集音符  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被蝙蝠撞到  −6'); },
  };
  new M3D.Runner(C);
})();
