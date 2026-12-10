(function () {
  'use strict';
  var ID = 'kite-fly-3d';
  var C = {
    id: ID,
    mode: 'first',
    ground: '#2e4030',
    playerColor: '#a3e635',
    size: 19.0,
    start: [0.0, 13.0],
    speed: 5.40,
    jump: false,
    goal: 16,
    timeLimit: 90,
    camDist: 5.6,
    build: function (g) {
      var seed = 181;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      g.item('ring', 0.0, 11.1, { color:'#a3e635', value:10 });
      for(i=0;i<19;i++){
        x=(rnd()*2-1)*16.0; z=(rnd()*2-1)*16.0;
        if(Math.hypot(x-(0.0),z-(13.0))<2.2){i--;continue;}
        g.item('ring',x,z,{color:'#a3e635',value:10});
      }
      for(var q=0;q<8;q++)g.prop('cloud',-14+q*4, -12+(q%2)*3, {s:.9});

    },

  };
  new M3D.Runner(C);
})();
