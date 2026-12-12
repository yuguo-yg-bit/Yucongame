(function () {
  'use strict';
  var ID = 'dragon-lair-3d';
  var C = {
    id: ID, mode: 'third', ground: '#4a3038', playerColor: '#f4c95d', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.4, jump: true, camDist: 6.2,
    fogStart: 30, fogEnd: 92,
    goal: 15, timeLimit: 88,
    build: function (g) {
  var seed=4717; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
    for(i=0;i<14;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*(1.6-0.9)),color:['#4a2a30'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('lava',x,z,{s:(3+rnd()*(6-3)),color:['#f08c3a'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crystal',x,z,{s:(0.9+rnd()*(1.2-0.9)),color:['#c084fc'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<20;i++){ x=(rnd()*2-1)*15.5; z=(rnd()*2-1)*15.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('chest',x,z,{value:14,color:['#f4c95d'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('ufo',x,z,{color:'#8a3a3a',speed:2.0,r:0.9,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('搜集巨龙宝藏  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被飞龙撞到  −6'); },
  };
  new M3D.Runner(C);
})();
