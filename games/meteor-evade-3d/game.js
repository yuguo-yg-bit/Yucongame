(function () {
  'use strict';
  var ID = 'meteor-evade-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3b281f',
    playerColor: '#a3e635',
    size: 18.0,
    start: [0.0, 13.0],
    speed: 5.40,
    jump: true,
    goal: 0,
    timeLimit: 75,
    camDist: 5.6,
    build: function (g) {
      var seed = 31;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      g.item('gem', 0.0, 11.1, { color:'#f4a261', value:10 });
      for(i=0;i<11;i++){
        x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0;
        if(Math.hypot(x-(0.0),z-(13.0))<2.2){i--;continue;}
        g.item('gem',x,z,{color:'#f4a261',value:10});
      }
      for(i=0;i<6;i++){
        x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.0)continue;
        g.prop('rock',x,z,{s:.75+rnd()*.7,solid:true,sw:.8,sd:.8,color:'#6b5545'});
      }
      for(i=0;i<9;i++){
        x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0;
        if(Math.hypot(x-(0.0),z-(13.0))<3.5){i--;continue;}
        g.enemy('rock',x,z,{color:'#8b5b3c',speed:3.00,r:1.0,kind:'chase',bx:x+(rnd()*2-1)*8,bz:z+(rnd()*2-1)*8});
      }

    },
    update: function (g, dt) {
      g._s=(g._s||0)+dt;
      if(g._s>=1){g._s-=1;g.addScore(14);}
    },

  };
  new M3D.Runner(C);
})();
