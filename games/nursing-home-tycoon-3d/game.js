(function () {
  'use strict';
  var ID = "nursing-home-tycoon-3d";
  var C = {
    id: ID, mode: 'third', ground: "#2f4a3a", playerColor: "#86efac", playerModel: 'character',
    size: 20, start: [0, 15], speed: 5.0, jump: true, camDist: 6.4,
    fogStart: 30, fogEnd: 92,
    sim: { days: 12, dayLength: 55, cash: 2400, rent: 220, rep: 50 },
    build: function (g) {
  var seed=7101; function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
  var i,x,z, sx=0, sz=15;
      g.prop("sign",-8,-6,{"interact": true, "radius": 3.0, "s": 1.15, "name": "接待登记", "color": "#2f6a4a"});
      g.prop("machine",-4,-9,{"interact": true, "radius": 3.0, "s": 1.15, "name": "健康咨询", "color": "#427a5c"});
      g.prop("bed",0,-10,{"interact": true, "radius": 3.0, "s": 1.15, "name": "康复理疗", "color": "#4a6b58"});
      g.prop("oven",4,-9,{"interact": true, "radius": 3.0, "s": 1.15, "name": "营养餐厅", "color": "#5b6f64"});
      g.prop("ring",8,-6,{"interact": true, "radius": 3.0, "s": 1.15, "name": "文娱活动", "color": "#a3e635"});
      g.prop("cashier",0,-3,{"interact": true, "radius": 3.0, "s": 1.15, "name": "护理巡查", "color": "#2f6a4a"});
      g.prop("tree",-10,6,{});
      g.prop("tree",10,7,{});
      g.prop("lamp",-10,-2,{"color":"#86efac"});
      g.prop("lamp",10,0,{"color":"#86efac"});
      g.prop("fence",-9,9,{});
      g.prop("fence",9,9,{});
  for(i=0;i<10;i++){ x=(rnd()*2-1)*18; z=(rnd()*2-1)*18; if(Math.hypot(x-sx,z-sz)<4.2){continue;} g.prop("star",x,z,{s:(0.9+rnd()*0.6),color:"#f4c95d",ry:rnd()*6.28}); }
  for(i=0;i<3;i++){ x=(rnd()*2-1)*16; z=(rnd()*2-1)*16; if(Math.hypot(x-sx,z-sz)<6.5){i--;continue;} g.enemy("jelly",x,z,{color:"#c084fc",speed:1.3,r:0.85,kind:"patrol",bx:x+6,bz:z}); }
    },
    onInteract: function (g, o) {
      var gain = GAINS[o.name] || 8;
      g.cash += gain; g.addScore(Math.round(gain / 5));
      g.showMsg(o.name + ' 完成  营收 +¥' + gain);
      if (o.name.indexOf('康复理疗') >= 0 || o.name.indexOf('护理巡查') >= 0 || o.name.indexOf('健康咨询') >= 0) g.rep = Math.min(100, g.rep + 3);
    },
    onDayEnd: function (g) {
      var extra = 20 + (g.rep / 4 | 0);
      g.cash += extra; g.addScore(4);
      g.showMsg('第 ' + g.day + ' 天结算：营收 +¥' + extra);
    },
  };
  var GAINS = {"接待登记": 70,"健康咨询": 80,"康复理疗": 90,"营养餐厅": 65,"文娱活动": 60,"护理巡查": 55};
  new M3D.Runner(C);
})();
