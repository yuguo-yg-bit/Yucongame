(function () {
  'use strict';
  var ID = 'music-festival-tycoon-3d';
  var C = {
    id: ID, mode: 'third', ground: '#4a3a5a', playerColor: '#a3e635', playerModel: 'character',
    size: 20, start: [0, 15], speed: 5.0, jump: true, camDist: 6.4,
    fogStart: 30, fogEnd: 92,
    sim: { days: 12, dayLength: 55, cash: 2000, rent: 180, rep: 50 },
    build: function (g) {
  var seed=2131; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
  { var o=g.prop('machine',-8,-6,{interact:true,radius:3.0,s:1.15,name:'舞台搭建',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('sign',-4,-9,{interact:true,radius:3.0,s:1.15,name:'艺人签约',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('cashier',0,-10,{interact:true,radius:3.0,s:1.15,name:'票务销售',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('counter',4,-9,{interact:true,radius:3.0,s:1.15,name:'餐饮摊位',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('robot',8,-6,{interact:true,radius:3.0,s:1.15,name:'安保疏导',color:'#2f6a4a'}); o.cool=0; }
  { var o=g.prop('shelf',0,-3,{interact:true,radius:3.0,s:1.15,name:'周边售卖',color:'#2f6a4a'}); o.cool=0; }
  for(i=0;i<12;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop('flag',x,z,{s:(1.0+rnd()*0.45),color:['#a3e635','#7dd3fc'][i%2],ry:rnd()*6.28}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.8){continue;} g.prop('ring',x,z,{s:(1.0+rnd()*0.45),color:['#a3e635'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<5;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.6){continue;} g.prop('building',x,z,{s:(1.0+rnd()*0.45),color:['#5a4a78'][i%1],ry:rnd()*6.28}); }
  for(i=0;i<4;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy('robot',x,z,{color:['#b8c8cc'][i%1],speed:1.4,r:0.85,kind:'patrol',bx:Math.max(-18,Math.min(18,x+5))}); }
    },
    onInteract: function (g, o) {
      var gain = GAIN_MUSIC_FESTIVAL_TYCOON_3D[o.name] || 8;
      g.cash += gain; g.addScore(Math.round(gain / 5)); g.showMsg(o.name + ' 完成  营收 +¥' + gain);
      if (o.name.indexOf('艺人') >= 0 || o.name.indexOf('宣传') >= 0 || o.name.indexOf('安保') >= 0) g.rep = Math.min(100, g.rep + 3);
    },
    onDayEnd: function (g) {
      var extra = 20 + (g.rep / 4 | 0);
      g.cash += extra; g.addScore(4);
      g.showMsg('第 ' + g.day + ' 天结算：营收 +¥' + extra);
    },
  };
  var GAIN_MUSIC_FESTIVAL_TYCOON_3D = {'舞台搭建':70, '艺人签约':80, '票务销售':65, '餐饮摊位':55, '安保疏导':40, '周边售卖':50};
  new M3D.Runner(C);
})();
