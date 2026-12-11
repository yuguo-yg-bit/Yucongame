(function () {
  'use strict';
  var ID = 'mars-colony-3d';
  var C = {

    id: ID, mode: 'first', ground: '#8a3a28', playerColor: '#f87171', playerModel: 'character',
    size: 20, start: [0, 14], speed: 5, jump: true, camDist: 5.8,
    goal: 17, timeLimit: 95,
    build: function (g) {
      var seed = 5096; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 14;
      var dm = ['rock'], dc = ['#7a3a2a', '#9a4a34'];
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:0.9+rnd()*(1.4-0.9),color:dc[i%dc.length]}); }
      var dm = ['machine'], dc = ['#5a6b7a'];
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.6){continue;} g.prop(dm[0],x,z,{s:1+rnd()*(1-1),color:dc[i%dc.length]}); }
      for(i=0;i<21;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<3.2){i--;continue;} g.item('crystal',x,z,{value:12,color:'#7dd3fc'}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:'#c084fc',speed:1.8,r:0.85,kind:'chase',bx:x+5,bz:z+3}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('采集一块水冰晶  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('被探测机器人撞到  −' + 6); },
  };
  new M3D.Runner(C);
})();
