(function () {
  'use strict';
  var ID = 'train-conductor-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#2b3540',
    playerColor: '#38bdf8',
    size: 20,
    start: [0, 13],
    speed: 5.4,
    jump: false,
    goal: 18,
    timeLimit: 140,
    camDist: 5.4,
    
    build: function (g) {
      var seed = 1470; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      for(i=0;i<14;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("chair",x,z,{"color": "#2f6a4a"}); }
      for(i=0;i<8;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("table",x,z,{}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("counter",x,z,{"color": "#2f6a4a"}); }
      for(i=0;i<4;i++){ x=(rnd()*2-1)*18.5; z=(rnd()*2-1)*18.5; if(Math.hypot(x,z-13)<3.4){continue;} g.prop("sign",x,z,{}); }
      for(i=0;i<18;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<2.6){i--;continue;} g.item("star",x,z,{value:10,color:["#f4c95d", "#a3e635"]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17.5; z=(rnd()*2-1)*17.5; if(Math.hypot(x,z-13)<4.00){i--;continue;} g.enemy("character",x,z,{speed:1.5,r:.7,kind:'patrol',bx:x+6,bz:z+4,color:'#a3e635'}); }
    },
    onPickup: function (g, it) { g.addScore(it.value); g.showMsg('检票成功  +' + it.value); },
    onHit: function (g) { g.addScore(-5); g.showMsg('撞到乘客  −5'); },

  };
  new M3D.Runner(C);
})();
