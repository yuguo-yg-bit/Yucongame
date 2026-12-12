(function () {
  'use strict';
  var ID = 'fire-station-3d';
  var C = {
    id: ID, mode: 'third', ground: '#5a3a32', playerColor: '#a3e635', playerModel: 'character',
    size: 17, start: [0, 14], speed: 5.8, jump: true, camDist: 5.8,
    goal: 18, timeLimit: 85,
    build: function (g) {
  var seed=2103; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=14;
  for(i=0;i<7;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.8){continue;} g.prop('building',x,z,{s:(1.0+rnd()*0.45),color:['#7a3a2e'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<9;i++){ x=(rnd()*2-1)*15; z=(rnd()*2-1)*15; if(Math.hypot(x-sx,z-sz)<4.0){continue;} g.prop('barrel',x,z,{s:(1.0+rnd()*0.45),color:['#b23a2e','#d05a3a'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<22;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('gem',x,z,{value:12,color:['#ff8c42','#f4c95d'][i%2]}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.0){i--;continue;} g.enemy('robot',x,z,{color:['#c56a4a'][i%1],speed:1.9,r:0.85,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('取回消防装备  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上救援机器人  −6'); },
  };
  new M3D.Runner(C);
})();
