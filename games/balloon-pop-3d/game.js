(function () {
  'use strict';
  var ID = 'balloon-pop-3d';
  var C = {
    id: ID,
    mode: 'third',
    ground: '#233c31',
    playerColor: '#a3e635',
    size: 18.0,
    start: [0.0, 13.0],
    speed: 5.40,
    jump: true,
    goal: 32,
    timeLimit: 60,
    camDist: 5.6,
    build: function (g) {
      var seed = 113;
      function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z;
      g.item('balloon', 0.0, 11.1, { color:'#f472b6', value:8 });
      for(i=0;i<37;i++){
        x=(rnd()*2-1)*15.0; z=(rnd()*2-1)*15.0;
        if(Math.hypot(x-(0.0),z-(13.0))<2.2){i--;continue;}
        g.item('balloon',x,z,{color:['#f472b6','#7dd3fc','#f4c95d'][i%3],value:8});
      }

    },

  };
  new M3D.Runner(C);
})();
