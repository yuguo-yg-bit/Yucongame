(function () {
  'use strict';
  var ID = 'witch-forest-3d';
  var C = {
    id: ID, mode: 'first', ground: '#2d4438', playerColor: '#a78bfa', playerModel: 'character',
    size: 17, start: [0, 14], speed: 5.0, jump: false, camDist: 5.8,
    fogStart: 30, fogEnd: 92,
    goal: 14, timeLimit: 85,
    build: function (g) {
  var seed=4616; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
    for(i=0;i<12;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(0.9+rnd()*(1.4-0.9)),color:['#2a6b4a'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<10;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('mushroom',x,z,{s:(0.9+rnd()*(1.2-0.9)),color:['#c084fc'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#4a5a4a'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('sign',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#a78bfa'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<19;i++){ x=(rnd()*2-1)*14.5; z=(rnd()*2-1)*14.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('mushroom',x,z,{value:12,color:['#c084fc'][i%1]}); }
    for(i=0;i<5;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:'#3b2b45',speed:2.2,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集魔法草药  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被蝙蝠撞到  −6'); },
  };
  new M3D.Runner(C);
})();
