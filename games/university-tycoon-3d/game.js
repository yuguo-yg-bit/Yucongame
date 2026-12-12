(function () {
  'use strict';
  var ID = 'university-tycoon-3d';
  var C = {
    id: ID, mode: 'third', ground: '#3a4a5a', playerColor: '#a3e635', playerModel: 'character',
    size: 20, start: [0, 15], speed: 5.0, jump: true, camDist: 6.4,
    fogStart: 30, fogEnd: 92,
    sim: { days: 12, dayLength: 55, cash: 2000, rent: 180, rep: 50 },
    build: function (g) {
  var seed=4121; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  { var o=g.prop('building',-8,-6,{interact:true,radius:3.0,s:1.15,name:'教学楼建设',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('sign',-4,-9,{interact:true,radius:3.0,s:1.15,name:'师资招聘',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('flag',0,-10,{interact:true,radius:3.0,s:1.15,name:'招生宣传',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('machine',4,-9,{interact:true,radius:3.0,s:1.15,name:'科研实验',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('counter',8,-6,{interact:true,radius:3.0,s:1.15,name:'食堂运营',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('bed',0,-3,{interact:true,radius:3.0,s:1.15,name:'宿舍管理',color:'#2f6a4a'}); o.cool=0; }
  for(i=0;i<10;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('building',x,z,{s:(1.0+rnd()*0.45),color:['#3a5a78','#426a88'],ry:rnd()*6.28}); }
  for(i=0;i<10;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.6){continue;} g.prop('tree',x,z,{s:(1.0+rnd()*0.45),color:['#1f7a43','#259254'],ry:rnd()*6.28}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('robot',x,z,{color:'#b8c8cc',speed:1.4,r:0.85,kind:'patrol',bx:Math.max(-18,Math.min(18,x+5))}); }
    },
    onInteract: function (g, o) {
      var gain = GAIN_UNIVERSITY_TYCOON_3D[o.name] || 8;
      g.cash += gain; g.addScore(Math.round(gain / 5)); g.showMsg(o.name + ' 完成  营收 +¥' + gain);
      if (o.name.indexOf('师资') >= 0 || o.name.indexOf('科研') >= 0) g.rep = Math.min(100, g.rep + 3);
    },
    onDayEnd: function (g) {
      var extra = 20 + (g.rep / 4 | 0);
      g.cash += extra; g.addScore(4);
      g.showMsg('第 ' + g.day + ' 天结算：营收 +¥' + extra);
    },
  };
  var GAIN_UNIVERSITY_TYCOON_3D = {'教学楼建设':70, '师资招聘':60, '招生宣传':55, '科研实验':80, '食堂运营':45, '宿舍管理':50};
  new M3D.Runner(C);
})();
