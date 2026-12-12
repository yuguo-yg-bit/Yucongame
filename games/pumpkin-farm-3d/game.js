(function () {
  'use strict';
  var ID = 'pumpkin-farm-3d';
  var C = {
    id: ID, mode: 'third', ground: '#5c4a2e', playerColor: '#f4a261', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.4, jump: true, camDist: 6.2,
    fogStart: 30, fogEnd: 92,
    goal: 15, timeLimit: 85,
    build: function (g) {
  var seed=3808; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
    for(i=0;i<12;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crate',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#c69a5c'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('fence',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#557361'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#259254'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('sign',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#a3e635'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<20;i++){ x=(rnd()*2-1)*15.5; z=(rnd()*2-1)*15.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('chest',x,z,{value:12,color:['#e07a5f'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:'#3b2b45',speed:2.0,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收获金黄南瓜  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被蝙蝠撞到  −6'); },
  };
  new M3D.Runner(C);
})();
