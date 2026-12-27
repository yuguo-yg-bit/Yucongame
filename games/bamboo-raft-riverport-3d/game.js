(function () {
  'use strict';
  var ID = "bamboo-raft-riverport-3d";
  var M = M3D.models;
  function shape(list){ return function(r,o){ for(var i=0;i<list.length;i++){var s=list[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}}; }
  M.g_item = shape([["cyl",[0,0.35,0],[0.7,0.7,0.7],"#65a30d"],["box",[0,0.85,0],[1.1,0.28,0.9],"#b87333"],["box",[0,1.15,0],[0.8,0.3,0.7],"#86efac"],["sphere",[0,1.45,0],[0.14,0.14,0.14],"#f4c95d",0,0,0,0.6]]);
  M.g_enemy = shape([["sphere",[0,0.55,0],[1.15,0.55,0.95],"#f97316"],["cyl",[-0.8,0.75,-0.35],[0.12,0.5,0.12],"#ea580c",0,0,0.5],["cyl",[0.8,0.75,-0.35],[0.12,0.5,0.12],"#ea580c",0,0,-0.5],["sphere",[-0.25,0.8,-0.7],[0.1,0.1,0.07],"#fef08a",0,0,0,0.6],["sphere",[0.25,0.8,-0.7],[0.1,0.1,0.07],"#fef08a",0,0,0,0.6]]);
  M.g_prop1 = shape([["cyl",[-0.9,0.2,0],[0.25,3.2,0.25],"#65a30d",0,0,1.57],["cyl",[0,0.2,0],[0.25,3.2,0.25],"#65a30d",0,0,1.57],["cyl",[0.9,0.2,0],[0.25,3.2,0.25],"#65a30d",0,0,1.57],["box",[0,0.32,0],[2.4,0.14,1.6],"#b87333"]]);
  M.g_prop2 = shape([["box",[0,0.2,0],[3.0,0.4,1.6],"#7a4f30"],["cyl",[-1.2,1.1,0],[0.18,2.0,0.18],"#65a30d"],["cyl",[1.2,1.1,0],[0.18,2.0,0.18],"#65a30d"],["box",[0,2.0,0],[2.6,0.15,0.9],"#86efac"]]);
  M.g_prop3 = shape([["cone",[0,1.3,0],[1.5,2.2,1.5],"#4d7c0f"],["cyl",[0,2.5,0],[0.08,0.8,0.08],"#b87333"],["box",[0,0.4,0],[1.6,0.8,1.2],"#8a6236"]]);
  var C = {"id":"bamboo-raft-riverport-3d","mode":"second","ground":"#244a3c","playerColor":"#86efac","playerModel":"character","size":20,"start":[0,13],"startYaw":0,"speed":5.4,"jump":true,"goal":16,"timeLimit":132,"camDist":5.8,"camHeight":3.6,"fov":66,"fogStart":26,"fogEnd":84};
  Object.assign(C, {
    build: function (g) {
      var seed = 82016;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ['g_prop2', 'tree', 'lamp', 'crate'];
      var DECOC = ["#86efac","#4ade80","#f4c95d"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('g_prop1', -13, -10, {s:1.2, color:"#86efac", solid:true, sw:1.2, sd:1.2});
      g.prop('g_prop2', 13, -9, {s:1.2, color:"#4ade80", solid:true, sw:1.2, sd:1.2});
      g.prop('g_prop1', -12, 6, {s:1.3, color:"#86efac", solid:true, sw:1.2, sd:1.2});
      g.prop('g_prop2', 12, 6, {s:1.3, color:"#4ade80", solid:true, sw:1.2, sd:1.2});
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
        g.item('g_item', x, z, { value: 10, color: "#f4c95d" });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('g_item', x, z, { value: 10, color: "#86efac" });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('g_enemy', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: "#4ade80" });
      }
      g.prop('g_prop3', -9, 9, {s:1.2, interact:true, radius:2.9, color:"#86efac", name:"竹筏码头"});
      g.prop('g_prop3', 9, 8, {s:1.2, interact:true, radius:2.9, color:"#4ade80", name:"撑篙栈桥"});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集竹编钱匣  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      var pw = 0;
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
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被渡口蟹影撞到  −6'); },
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
