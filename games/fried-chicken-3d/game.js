(function () {
  'use strict';
  var ID = 'fried-chicken-3d';
  var C = {

    id: ID, mode: 'third', ground: '#7a6a52', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 11], speed: 5.2, jump: true, camDist: 5.8,
    goal: 15, timeLimit: 75,
    build: function (g) {
      var seed = 1015; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 11;
      for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('oven',x,z,{s:1,color:['#5b6f64']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('counter',x,z,{s:1,color:['#2f6a4a']}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('table',x,z,{s:1,color:['#9a6b40']}); }
      for(i=0;i<2;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop('bin',x,z,{s:1,color:['#2c6e4f']}); }
      for(i=0;i<2;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('sign',x,z,{s:1,color:['#e8792e']}); }
      for(i=0;i<26;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('fish',x,z,{value:10,s:0.75+rnd()*(0.9-0.75),color:['#e0a040', '#d98a30']}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc'],speed:1.8,r:0.8,kind:'patrol',bx:Math.max(-14,Math.min(14,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('取出一篮炸鸡  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞到油炸机器人  −6'); },
  };
  new M3D.Runner(C);
})();
