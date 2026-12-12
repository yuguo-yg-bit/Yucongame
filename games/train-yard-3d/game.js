(function () {
  'use strict';
  var ID = 'train-yard-3d';
  var C = {
    id: ID, mode: 'third', ground: '#3c4147', playerColor: '#f4c95d', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.6, jump: true, camDist: 6.2,
    fogStart: 30, fogEnd: 92,
    goal: 16, timeLimit: 88,
    build: function (g) {
  var seed=4111; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
    for(i=0;i<14;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crate',x,z,{s:(0.9+rnd()*(1.4-0.9)),color:['#c69a5c'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<10;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('barrel',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#5f9a7a'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('car',x,z,{s:(0.9+rnd()*(1.0-0.9)),color:['#3f7fa0'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<21;i++){ x=(rnd()*2-1)*15.5; z=(rnd()*2-1)*15.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('crate',x,z,{value:11,color:['#a07840'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:'#7d8f95',speed:1.9,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('搬运货箱  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上搬运机器人  −6'); },
  };
  new M3D.Runner(C);
})();
