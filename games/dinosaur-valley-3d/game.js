(function () {
  'use strict';
  var ID = 'dinosaur-valley-3d';
  var C = {
    id: ID, mode: 'third', ground: '#3f5a34', playerColor: '#f4c95d', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.4, jump: true, camDist: 6.2,
    fogStart: 30, fogEnd: 92,
    goal: 16, timeLimit: 90,
    build: function (g) {
  var seed=3202; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
    for(i=0;i<10;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(0.9+rnd()*(1.4-0.9)),color:['#259254'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('pine',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#1d8450'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<10;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*(1.4-0.9)),color:['#728178'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<21;i++){ x=(rnd()*2-1)*15.5; z=(rnd()*2-1)*15.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:12,color:['#e0a86a'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:'#7a6a3a',speed:2.0,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集远古化石  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被迅猛龙撞到  −6'); },
  };
  new M3D.Runner(C);
})();
