(function () {
  'use strict';
  var ID = 'space-station-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#1a2233',
    playerColor: '#7dd3fc',
    size: 20.0,
    start: [0.0, 13.0],
    speed: 5.4,
    jump: true,
    goal: 20,
    timeLimit: 150,
    camDist: 5.6,
    build: function (g) {
      var seed = 223;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('building',x,z,{"color": "#2b3a5a", "h": 4.2}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('lamp',x,z,{"color": "#7dd3fc"}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('machine',x,z,{"color": "#3a4a6a"}); }
      for(i=0;i<3;i++){ x=(rnd()*2-1)*18.0; z=(rnd()*2-1)*18.0; if(Math.hypot(x-0.0,z-13.0)<3.2){continue;} g.prop('ufo',x,z,{}); }
      for(i=0;i<24;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<2.8){i--;continue;} g.item('crystal',x,z,{color:["#7dd3fc", "#a3e635", "#c084fc"][i%3],value:10}); }
      for(i=0;i<5;i++){ x=(rnd()*2-1)*17.0; z=(rnd()*2-1)*17.0; if(Math.hypot(x-0.0,z-13.0)<4.2){i--;continue;} g.enemy('robot',x,z,{color:["#8a9fb0", "#7d8f95"][i%2],speed:2.00,r:0.80,kind:'patrol',bx:x+(rnd()*2-1)*9,bz:z+(rnd()*2-1)*9}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('回收能量晶体  +' + it.value); },
    onHit: function (g) { g.addScore(-6); g.showMsg('撞上巡逻机器人  −6'); },

  };
  new M3D.Runner(C);
})();
