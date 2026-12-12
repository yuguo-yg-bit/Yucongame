(function () {
  'use strict';
  var ID = 'cloud-castle-3d';
  var C = {
    id: ID, mode: 'first', ground: '#8aabc4', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 14], speed: 5.2, jump: false, camDist: 5.8,
    fogStart: 30, fogEnd: 92,
    goal: 14, timeLimit: 85,
    build: function (g) {
  var seed=3909; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
    for(i=0;i<12;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('cloud',x,z,{s:(0.9+rnd()*(1.2-0.9)),color:['#dbe8e0'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('building',x,z,{s:(2.5+rnd()*(4.0-2.5)),color:['#a8bdd0'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<6;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('flag',x,z,{s:(0.9+rnd()*(1.1-0.9)),color:['#7dd3fc'][i%1],ry:rnd()*6.28}); }
    for(i=0;i<19;i++){ x=(rnd()*2-1)*14.5; z=(rnd()*2-1)*14.5; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:12,color:['#f4c95d'][i%1]}); }
    for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('ufo',x,z,{color:'#8a9fb0',speed:2.0,r:0.9,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集云端宝石  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上巡逻飞碟  −6'); },
  };
  new M3D.Runner(C);
})();
