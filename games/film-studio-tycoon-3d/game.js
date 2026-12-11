(function () {
  'use strict';
  var ID = 'film-studio-tycoon-3d';
  var C = {

    id: ID, mode: 'third', ground: '#4a3a46', playerColor: '#f472b6', playerModel: 'character',
    size: 22, start: [0, 14], speed: 5, jump: true, camDist: 6.4,
    build: function (g) {
      var seed = 6222; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
      var i,x,z, sx = 0, sz = 14;
      function st(model,x,z,name,color){ var o=g.prop(model,x,z,{interact:true,radius:2.9,s:1.15,name:name,color:color}); o.cool=0; return o; }
      st('building',-8,-6,'搭景布光','#8a5ac0');
      st('character',-4,-9,'演员试镜','#f472b6');
      st('machine',0,-10,'开机拍摄','#e05a5a');
      st('shelf',4,-9,'后期剪辑','#3b82f6');
      st('sign',8,-6,'宣发造势','#f4c95d');
      st('counter',0,-2,'院线发行','#2f6a4a');
      for(i=0;i<12;i++){ x=(rnd()*2-1)*19; z=(rnd()*2-1)*19; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('crate',x,z,{s:0.9+rnd()*(1.2-0.9),color:['#8a6236', '#c69a5c'][i%2]}); }
      for(i=0;i<10;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<3.8){continue;} g.prop('cone',x,z,{s:1+rnd()*(1-1),color:['#ff8c42', '#f4c95d'][i%2]}); }
      for(i=0;i<6;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<6){i--;continue;} g.enemy('robot',x,z,{color:['#c084fc', '#9fb0b6'][i%2],speed:1.2,r:0.7,kind:'patrol',bx:Math.min(22,x+5),bz:z+3}); }
    },
    sim: { days: 12, dayLength: 60, cash: 1700, rent: 140, rep: 50 },
    extraText: function (g) { return '¥' + g.cash; },
    update: function (g, dt) { g.props.forEach(function(o){ if(o.cool>0) o.cool-=dt; }); },
    onInteract: function (g, o) {
      var map = {
        '搭景布光':[46,9,3,'场景搭建完成'],
        '演员试镜':[42,8,3,'试镜完成'],
        '开机拍摄':[70,12,4,'拍摄完成'],
        '后期剪辑':[58,10,4,'后期剪辑完成'],
        '宣发造势':[66,12,4,'宣发启动'],
        '院线发行':[90,15,5,'院线上映完成']
      };
      var d = map[o.name]; if (!d) { g.showMsg('这里暂时无法操作'); return; }
      if (o.cool > 0) { g.showMsg(o.name + '冷却中 ' + Math.ceil(o.cool) + 's'); return; }
      o.cool = d[2];
      g.cash += d[0]; g.addScore(d[1]); g.rep = Math.min(100, g.rep + 1);
      g.showMsg(d[3] + '  +¥' + d[0] + '  +' + d[1] + '分');
      if (window.YG) YG.good();
    },
    onHit: function (g) { g.showMsg('注意来往人员，小心碰撞'); },
    onDayEnd: function (g) { var b=Math.round(g.cash*0.03+g.rep*0.6); g.addScore(b); g.showMsg('今日结算 +'+b+'分'); },
    onNewDay: function (g) { g.props.forEach(function(o){ o.cool=0; }); },
  };
  new M3D.Runner(C);
})();
