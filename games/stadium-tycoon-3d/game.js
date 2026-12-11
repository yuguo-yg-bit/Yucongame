(function () {
  'use strict';
  var ID = 'stadium-tycoon-3d';
  var C = {
    id: ID, mode: 'third', ground: '#4a6a4a', playerColor: '#a3e635', playerModel: 'character',
    size: 20, start: [0, 15], speed: 5.0, jump: true, camDist: 6.4,
    fogStart: 30, fogEnd: 92,
    sim: { days: 12, dayLength: 55, cash: 2000, rent: 180, rep: 50 },
    build: function (g) {
  var seed=1301; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  { var o=g.prop('cashier',-8,-6,{interact:true,radius:3.0,s:1.15,name:'售票窗口',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('shelf',-4,-9,{interact:true,radius:3.0,s:1.15,name:'设施维护',color:'#8a5a3c'}); o.cool=0; }
  { var o=g.prop('machine',0,-10,{interact:true,radius:3.0,s:1.15,name:'赛事举办',color:'#427a5c'}); o.cool=0; }
  { var o=g.prop('counter',4,-9,{interact:true,radius:3.0,s:1.15,name:'餐饮售卖',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('sign',8,-6,{interact:true,radius:3.0,s:1.15,name:'安保巡逻',color:'#1f6b45'}); o.cool=0; }
  { var o=g.prop('flag',0,-3,{interact:true,radius:3.0,s:1.15,name:'球迷互动',color:'#a3e635'}); o.cool=0; }
  for(i=0;i<12;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('chair',x,z,{s:1.0,color:['#3f8a5c','#2f6a4a'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<4.6){continue;} g.prop('building',x,z,{s:(1.0+rnd()*0.5),color:['#3a5a78'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<2;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<5.0){continue;} g.prop('wheel',x,z,{s:1.0,color:['#a3e635'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*17; z=(rnd()*2-1)*17; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc','#9fb0b6'][i%2],speed:1.4,r:0.85,kind:'patrol',bx:Math.max(-17,Math.min(17,x+5))}); }
    },
    onInteract: function (g, o) {
      var gain = GAIN_STADIUM_TYCOON_3D[o.name] || 8;
      g.cash += gain; g.addScore(Math.round(gain / 5)); g.showMsg(o.name + ' 完成  营收 +¥' + gain);
      if (o.name.indexOf('赛事') >= 0 || o.name.indexOf('互动') >= 0 || o.name.indexOf('安保') >= 0) g.rep = Math.min(100, g.rep + 3);
    },
    onDayEnd: function (g) {
      var extra = 20 + (g.rep / 4 | 0);
      g.cash += extra; g.addScore(4);
      g.showMsg('第 ' + g.day + ' 天结算：营收 +¥' + extra);
    },
  };
  var GAIN_STADIUM_TYCOON_3D = {'售票窗口':60, '设施维护':45, '赛事举办':80, '餐饮售卖':55, '安保巡逻':40, '球迷互动':50};
  new M3D.Runner(C);
})();
