(function () {
  'use strict';
  var ID = 'pharmacy-helper-3d';
  var C = {

    id: ID, mode: 'first', ground: '#33483f', playerColor: '#a3e635', playerModel: 'character',
    size: 15, start: [0, 12], speed: 5, jump: false, camDist: 5.8,
    goal: 15, timeLimit: 75,
    build: function (g) {
      var seed = 4888; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 12;
      for(i=0;i<9;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('shelf',x,z,{s:1+rnd()*(1.1-1),color:['#7a5a3c'][i%1]}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*10; z=(rnd()*2-1)*10; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('counter',x,z,{s:1+rnd()*(1-1),color:['#2f6a4a'][i%1]}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('gem',x,z,{value:9,color:['#f472b6', '#7dd3fc', '#a3e635'][i%3]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*11; z=(rnd()*2-1)*11; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc'][i%1],speed:1.6,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('配好一剂药  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到配药机器人  −6'); },
  };
  new M3D.Runner(C);
})();
