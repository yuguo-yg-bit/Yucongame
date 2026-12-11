(function () {
  'use strict';
  var ID = 'kitchen-chef-3d';
  var C = {

    id: ID, mode: 'third', ground: '#4a4038', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.4, jump: true, camDist: 5.8,
    goal: 16, timeLimit: 75,
    build: function (g) {
      var seed = 5111; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 13;
      for(i=0;i<6;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('oven',x,z,{s:1+rnd()*(1-1),color:['#5b6f64'][i%1]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*11; z=(rnd()*2-1)*11; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('sink',x,z,{s:1+rnd()*(1-1),color:['#6d8a78'][i%1]}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*10; z=(rnd()*2-1)*10; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('counter',x,z,{s:1+rnd()*(1-1),color:['#2f6a4a'][i%1]}); }
      for(i=0;i<22;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('mushroom',x,z,{value:9,color:['#d94f4f', '#efe3c8'][i%2]}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*11; z=(rnd()*2-1)*11; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc'][i%1],speed:1.7,r:0.8,kind:'chase'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('完成一道菜  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到后厨机器人  −6'); },
  };
  new M3D.Runner(C);
})();
