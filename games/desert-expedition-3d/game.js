(function () {
  'use strict';
  var ID = 'desert-expedition-3d';
  var C = {
    id: ID, mode: 'third', ground: '#9a7b4f', playerColor: '#f4c95d', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.6, jump: true, camDist: 6.2,
    fogStart: 30, fogEnd: 92,
    goal: 15, timeLimit: 85,
    build: function (g) {
  var seed=3404; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
    for(i=0;i<12;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*(1.5-0.9)),color:['#8a6f42'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('barrel',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#a07840'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crate',x,z,{s:(0.9+rnd()*(1.2-0.9)),color:['#9a7b4f'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<20;i++){ x=(rnd()*2-1)*15.5; z=(rnd()*2-1)*15.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('coin',x,z,{value:10,color:['#ffe9a8'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:'#a08050',speed:1.9,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾取沙漠金币  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上机械蝎子  −6'); },
  };
  new M3D.Runner(C);
})();
