(function () {
  'use strict';
  var ID = 'goblin-mine-3d';
  var C = {
    id: ID, mode: 'first', ground: '#3a3630', playerColor: '#86efac', playerModel: 'character',
    size: 17, start: [0, 14], speed: 5.2, jump: false, camDist: 5.8,
    fogStart: 30, fogEnd: 92,
    goal: 15, timeLimit: 85,
    build: function (g) {
  var seed=4818; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
    for(i=0;i<14;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('rock',x,z,{s:(0.9+rnd()*(1.6-0.9)),color:['#5a5048'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('crystal',x,z,{s:(0.9+rnd()*(1.2-0.9)),color:['#a78bfa'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<8;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('barrel',x,z,{s:(0.9+rnd()*(1.3-0.9)),color:['#6a5238'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('lamp',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#f4c95d'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<20;i++){ x=(rnd()*2-1)*14.5; z=(rnd()*2-1)*14.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:12,color:['#a78bfa','#f4c95d'][i%2]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:'#7d8f95',speed:1.9,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('开采闪亮宝石  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上矿工机器人  −6'); },
  };
  new M3D.Runner(C);
})();
