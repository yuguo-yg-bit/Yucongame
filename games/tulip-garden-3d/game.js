(function () {
  'use strict';
  var ID = 'tulip-garden-3d';
  var C = {
    id: ID, mode: 'first', ground: '#4a7a52', playerColor: '#f472b6', playerModel: 'character',
    size: 18, start: [0, 15], speed: 5.600000, jump: true, camDist: 5.8,
    goal: 16, timeLimit: 90,
    build: function (g) {
  var seed=3101; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  for(i=0;i<9;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('tree',x,z,{s:(1.00+rnd()*0.4),color:'#2f8f5f',ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('fence',x,z,{s:(1.00+rnd()*0.4),color:'#7fbf8f',ry:rnd()*6.28}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('flag',x,z,{s:(1.00+rnd()*0.4),color:'#f472b6',ry:rnd()*6.28}); }
  for(i=0;i<22;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:10+(i%3)*2,color:['#f472b6','#fb7185','#f9a8d4'][i%3]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('bat',x,z,{color:'#5a3f66',speed:2.4,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('收集花晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('碰到障碍  −6'); },
  };
  new M3D.Runner(C);
})();
