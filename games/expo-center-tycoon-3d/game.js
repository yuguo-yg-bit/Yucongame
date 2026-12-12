(function () {
  'use strict';
  var ID = 'expo-center-tycoon-3d';
  var C = {
    id: ID, mode: 'third', ground: '#4a5a6a', playerColor: '#a3e635', playerModel: 'character',
    size: 20, start: [0, 15], speed: 5.0, jump: true, camDist: 6.4,
    fogStart: 30, fogEnd: 92,
    sim: { days: 12, dayLength: 55, cash: 2000, rent: 180, rep: 50 },
    build: function (g) {
  var seed=2130; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  { var o=g.prop('sign',-8,-6,{interact:true,radius:3.0,s:1.15,name:'展位招商',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('crate',-4,-9,{interact:true,radius:3.0,s:1.15,name:'现场布置',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('robot',0,-10,{interact:true,radius:3.0,s:1.15,name:'安保巡逻',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('counter',4,-9,{interact:true,radius:3.0,s:1.15,name:'餐饮供应',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('cashier',8,-6,{interact:true,radius:3.0,s:1.15,name:'贵宾接待',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('flag',0,-3,{interact:true,radius:3.0,s:1.15,name:'宣传推广',color:'#2f6a4a'}); o.cool=0; }
  for(i=0;i<12;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('chair',x,z,{s:(1.0+rnd()*0.45),color:['#3f8a5c','#2f6a4a'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<6;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.6){continue;} g.prop('building',x,z,{s:(1.0+rnd()*0.45),color:['#3a5a78'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<2;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<5.0){continue;} g.prop('wheel',x,z,{s:(1.0+rnd()*0.45),color:['#a3e635'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc'][i%1],speed:1.4,r:0.85,kind:'patrol',bx:Math.max(-18,Math.min(18,x+5))}); }
    },
    onInteract: function (g, o) {
      var gain = GAIN_EXPO_CENTER_TYCOON_3D[o.name] || 8;
      g.cash += gain; g.addScore(Math.round(gain / 5)); g.showMsg(o.name + ' 完成  营收 +¥' + gain);
      if (o.name.indexOf('贵宾') >= 0 || o.name.indexOf('宣传') >= 0) g.rep = Math.min(100, g.rep + 3);
    },
    onDayEnd: function (g) {
      var extra = 20 + (g.rep / 4 | 0);
      g.cash += extra; g.addScore(4);
      g.showMsg('第 ' + g.day + ' 天结算：营收 +¥' + extra);
    },
  };
  var GAIN_EXPO_CENTER_TYCOON_3D = {'展位招商':60, '现场布置':45, '安保巡逻':40, '餐饮供应':55, '贵宾接待':70, '宣传推广':50};
  new M3D.Runner(C);
})();
