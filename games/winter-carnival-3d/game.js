(function () {
  'use strict';
  var ID = 'winter-carnival-3d';
  var C = {
    id: ID, mode: 'third', ground: '#6b8fa8', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 16, timeLimit: 82,
    build: function (g) {
  var seed=3505; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
    for(i=0;i<10;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('ice',x,z,{s:(3+rnd()*(6-3)),color:['#8fc4d8'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('pine',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#1d8450'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('flag',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#f4c95d'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('lamp',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#f4c95d'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<21;i++){ x=(rnd()*2-1)*13.5; z=(rnd()*2-1)*13.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:10,color:['#e0f7ff'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('penguin',x,z,{color:'#26333c',speed:1.7,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集冰雪星星  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上调皮企鹅  −6'); },
  };
  new M3D.Runner(C);
})();
