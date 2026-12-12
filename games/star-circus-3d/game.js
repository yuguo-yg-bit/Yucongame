(function () {
  'use strict';
  var ID = 'star-circus-3d';
  var C = {
    id: ID, mode: 'third', ground: '#3a2a55', playerColor: '#f4c95d', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: true, camDist: 6.0,
    fogStart: 30, fogEnd: 92,
    goal: 16, timeLimit: 80,
    build: function (g) {
  var seed=3707; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
    for(i=0;i<8;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('cone',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#a78bfa'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('ring',x,z,{s:(0.9+rnd()*(1.0-0.9)),color:['#a3e635'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('flag',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#a78bfa'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('lamp',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#f4c95d'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<21;i++){ x=(rnd()*2-1)*13.5; z=(rnd()*2-1)*13.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('star',x,z,{value:10,color:['#a78bfa'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:'#3b2b45',speed:2.2,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集马戏星星  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被蝙蝠撞到  −6'); },
  };
  new M3D.Runner(C);
})();
