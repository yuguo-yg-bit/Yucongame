(function () {
  'use strict';
  var ID = 'deep-sea-fishing-3d';
  var C = {
    id: ID, mode: 'third', ground: '#14465c', playerColor: '#67e8f9', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.0, jump: false, camDist: 6.2,
    fogStart: 30, fogEnd: 92,
    goal: 15, timeLimit: 88,
    build: function (g) {
  var seed=4414; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
    for(i=0;i<12;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('water',x,z,{s:(3+rnd()*(6-3)),color:['#38bdf8'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#3a6b7a'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('barrel',x,z,{s:(0.9+rnd()*(1.2-0.9)),color:['#8a6236'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<20;i++){ x=(rnd()*2-1)*15.5; z=(rnd()*2-1)*15.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('fish',x,z,{value:12,color:['#38bdf8'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('jelly',x,z,{color:'#c084fc',speed:1.6,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收获深海鱼群  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被水母蜇到  −6'); },
  };
  new M3D.Runner(C);
})();
