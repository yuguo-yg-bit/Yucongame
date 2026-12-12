(function () {
  'use strict';
  var ID = 'bamboo-grove-3d';
  var C = {
    id: ID, mode: 'first', ground: '#2b5038', playerColor: '#a3e635', playerModel: 'character',
    size: 16, start: [0, 13], speed: 5.6, jump: false, camDist: 5.8,
    goal: 16, timeLimit: 90,
    build: function (g) {
  var seed=4108; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=13;
  for(i=0;i<10;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.5){continue;} g.prop('pine',x,z,{s:(1.0+rnd()*0.45),color:['#3a8f4a','#4aa85c'],ry:rnd()*6.28}); }
  for(i=0;i<8;i++){ x=(rnd()*2-1)*14; z=(rnd()*2-1)*14; if(Math.hypot(x-sx,z-sz)<4.6){continue;} g.prop('rock',x,z,{s:(1.0+rnd()*0.45),color:['#7a8a7f','#90998f'],ry:rnd()*6.28}); }
  for(i=0;i<20;i++){ x=(rnd()*2-1)*13; z=(rnd()*2-1)*13; if(Math.hypot(x-sx,z-sz)<3.0){i--;continue;} g.item('chest',x,z,{value:12,color:['#8a5a34','#b98349']}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*12; z=(rnd()*2-1)*12; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('bat',x,z,{color:'#4a3352',speed:1.8,r:0.85,kind:'patrol',bx:Math.max(-14,Math.min(14,x+5))}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('拾取宝箱  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上蝙蝠  −6'); },
  };
  new M3D.Runner(C);
})();
