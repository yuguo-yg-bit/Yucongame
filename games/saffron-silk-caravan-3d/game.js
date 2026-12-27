(function () {
  'use strict';
  var ID = "saffron-silk-caravan-3d";
  var M = M3D.models;
  function shape(list){ return function(r,o){ for(var i=0;i<list.length;i++){var s=list[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}}; }
  M.g_item = shape([["cyl",[0,0.55,0],[0.45,1.1,0.45],"#fb923c",0,0,0,0.3],["cyl",[0,1.15,0],[0.25,0.2,0.25],"#b87333"],["cone",[0,1.55,0],[0.35,0.6,0.35],"#fb7185",0,0,0,0.45],["sphere",[0,1.95,0],[0.13,0.13,0.13],"#fde68a",0,0,0,0.6]]);
  M.g_enemy = shape([["box",[0,0.85,0],[1.4,0.7,0.8],"#d97706"],["cone",[-0.35,1.45,-0.2],[0.25,0.6,0.25],"#fb923c"],["cone",[0.35,1.45,-0.2],[0.25,0.6,0.25],"#fb923c"],["sphere",[0,1.2,-0.48],[0.1,0.1,0.06],"#fef08a",0,0,0,0.6],["box",[0,0.4,0.6],[0.5,0.3,0.6],"#92400e"]]);
  M.g_prop1 = shape([["cone",[0,1.5,0],[2.3,3.0,2.3],"#b45309"],["cone",[0,1.5,0],[2.0,2.6,2.0],"#e7c99a",0,0,0,0,0.9],["cyl",[0,3.1,0],[0.08,0.7,0.08],"#b87333"]]);
  M.g_prop2 = shape([["box",[0,0.7,0],[2.6,1.4,1.6],"#92400e"],["box",[0,1.6,0],[2.9,0.18,1.9],"#fbbf24"],["cyl",[-0.7,1.1,0.85],[0.3,0.6,0.3],"#fb7185"],["cyl",[0.7,1.1,0.85],[0.3,0.6,0.3],"#fb7185"]]);
  M.g_prop3 = shape([["cyl",[0,0.7,0],[1.2,1.4,1.2],"#a16207"],["torus",[0,1.4,0],[1.3,0.5,0.5],"#f59e0b"],["sphere",[0,1.3,0],[0.35,0.35,0.35],"#fb7185",0,0,0,0.4]]);
  var C = {"id":"saffron-silk-caravan-3d","mode":"first","ground":"#514430","playerColor":"#fb7185","playerModel":"character","size":20,"start":[0,13],"startYaw":0,"speed":5.4,"jump":true,"goal":16,"timeLimit":130,"camDist":0,"camHeight":0,"fov":66,"fogStart":26,"fogEnd":84};
  Object.assign(C, {
    build: function (g) {
      var seed = 82013;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ['g_prop2', 'tree', 'lamp', 'crate'];
      var DECOC = ["#fb7185","#f59e0b","#fde68a"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_prop1', -13, -10, {s:1.2, color:"#fb7185", solid:true, sw:1.2, sd:1.2});
      g.prop('g_prop2', 13, -9, {s:1.2, color:"#f59e0b", solid:true, sw:1.2, sd:1.2});
      g.prop('g_prop1', -12, 6, {s:1.3, color:"#fb7185", solid:true, sw:1.2, sd:1.2});
      g.prop('g_prop2', 12, 6, {s:1.3, color:"#f59e0b", solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 16 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_item', x, z, { value: 10, color: "#fde68a" });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_item', x, z, { value: 10, color: "#fb7185" });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_enemy', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: "#f59e0b" });
      }
      g.prop('g_prop3', -9, 9, {s:1.2, interact:true, radius:2.9, color:"#fb7185", name:"驼队货台"});
      g.prop('g_prop3', 9, 8, {s:1.2, interact:true, radius:2.9, color:"#f59e0b", name:"香料账棚"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集藏红花香料瓶  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      var pw = 1;
      if (g._combo > 0 && g._combo % 5 === 4) {
        if (pw === 0) { g._double = now + 7000; g.showMsg('✨ 双倍得分 7 秒！'); }
        else if (pw === 1) { g._boost = now + 7000; g.showMsg('✨ 疾行加速 7 秒！'); }
        else if (pw === 2) {
          for (var f=0;f<g.enemies.length;f++) g.enemies[f].frozen = true;
          g._freeze = now + 5000; g.showMsg('✨ 定住游荡敌人 5 秒！');
        } else {
          for (var k=0;k<g.enemies.length;k++){ var e=g.enemies[k]; if(Math.hypot(e.x-g.player.x,e.z-g.player.z)<8){ var a=Math.atan2(e.z-g.player.z,e.x-g.player.x); e.x+=Math.cos(a)*4; e.z+=Math.sin(a)*4; } }
          g.showMsg('✨ 震退周围敌人！');
        }
      } else g.showMsg(msg);
    },
    update: function (g, dt) {
      var now = performance.now();
      g.C.speed = (now < (g._boost || 0)) ? 8.2 : 5.4;
      if (g._freeze && now >= g._freeze) {
        for (var f=0;f<g.enemies.length;f++) g.enemies[f].frozen = false;
        g._freeze = 0;
      }
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被沙丘狐影撞到  −6'); },
    onInteract: function (g, n) { g.addScore(10); g.showMsg(n.name + ' 完成  +10'); }
  });
  var game = new M3D.Runner(C);
  function holdKey(id, k) {
    var el = document.getElementById(id); if (!el) return;
    el.addEventListener('pointerdown', function (e) { game.keys[k] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      el.addEventListener(ev, function () { game.keys[k] = false; });
    });
  }
  window.__YG_GAME = game;
  holdKey('mTurnL', 'q'); holdKey('mTurnR', 'r');
})();
