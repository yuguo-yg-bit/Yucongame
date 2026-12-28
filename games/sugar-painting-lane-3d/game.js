(function () {
  'use strict';
  var ID = "sugar-painting-lane-3d";
  var PW = 1;
  var BASE_SPEED = 5.4;
  var M = M3D.models;
  function shape(list){ return function(r,o){ for(var i=0;i<list.length;i++){var s=list[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}}; }
  M.g_item = shape([["cyl",[0,0.5,0],[0.08,1,0.08],"#d6b98c",0,0,0.35],["torus",[0,1.1,0],[0.46,0.1,0.46],"#fbbf24",0,0,0,0.45,0.95],["torus",[0,1.1,0],[0.24,0.08,0.24],"#fde68a",0,0,0,0.55,0.95],["octa",[0,1.1,0],[0.4,0.4,0.1],"#f59e0b",0,0,0,0.5,0.9]]);
  M.g_enemy = shape([["sphere",[0,0.55,0.9],[0.5,0.5,0.5],"#f59e0b",0,0,0,0.35],["sphere",[0.3,0.8,0.55],[0.46,0.46,0.46],"#fbbf24",0,0,0,0.35],["sphere",[-0.1,1.15,0.2],[0.46,0.46,0.46],"#f59e0b",0,0,0,0.35],["sphere",[-0.55,1.45,0],[0.5,0.5,0.5],"#fbbf24",0,0,0,0.35],["sphere",[-0.7,1.8,-0.2],[0.38,0.38,0.38],"#fde68a",0,0,0,0.4],["sphere",[-0.72,1.86,0.12],[0.1,0.1,0.06],"#1f2937"]]);
  M.g_prop1 = shape([["box",[0,0.55,0],[2.6,1.1,1.5],"#5b3a26"],["box",[0,1.14,0],[2.8,0.12,1.7],"#d6b98c"],["box",[-0.5,0.5,-0.78],[0.8,0.9,0.06],"#f4c95d",0,0,0,0.15],["cyl",[0.8,1.4,0],[0.7,0.4,0.7],"#a16207"],["sphere",[0.8,1.66,0],[0.5,0.22,0.5],"#fbbf24",0,0,0,0.5,0.9]]);
  M.g_prop2 = shape([["box",[0,1.1,0],[3,2.2,0.2],"#5b3a26"],["box",[-1,1.4,-0.14],[0.7,0.7,0.06],"#fbbf24",0,0,0,0.3,0.9],["torus",[0,1.5,-0.14],[0.4,0.1,0.4],"#f59e0b",0,0,0,0.35,0.9],["box",[1,1.3,-0.14],[0.7,0.8,0.06],"#fde68a",0,0,0,0.3,0.9],["octa",[0,0.6,-0.14],[0.5,0.6,0.08],"#fbbf24",0,0,0,0.35,0.9],["box",[0,0.14,0],[3.4,0.28,1],"#6b4a2a"]]);
  M.g_prop3 = shape([["box",[0,0.5,0],[1.6,1,1.4],"#5b6f64"],["cyl",[0,1.35,0],[1.4,0.7,1.4],"#a16207"],["cyl",[0,1.72,0],[1.56,0.14,1.56],"#f4c95d",0,0,0,0.25],["sphere",[0,1.8,0],[0.56,0.26,0.56],"#fbbf24",0,0,0,0.55,0.9]]);
  M.g_deco = shape([["box",[0,0.4,0],[1.6,0.8,1.2],"#6b4a2a"],["box",[0,0.86,0],[1.7,0.1,1.3],"#d6b98c"],["torus",[0,1.08,0],[0.38,0.09,0.38],"#fbbf24",0,0,0,0.4,0.9],["box",[0.5,1.05,0.3],[0.4,0.06,0.3],"#f59e0b",0.4,0,0,0.35,0.9]]);
  var C = {"id":"sugar-painting-lane-3d","mode":"third","ground":"#2b2418","playerColor":"#f4c95d","playerModel":"character","size":20,"start":[0,13],"startYaw":0,"speed":5.4,"jump":true,"goal":16,"timeLimit":132,"camDist":5.6,"camHeight":3.5,"fov":66,"fogStart":26,"fogEnd":84};
  C.id = ID;
  Object.assign(C, {
    build: function (g) {
      var seed = 33222;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ['g_deco', 'g_prop2', 'g_prop1', 'g_deco'];
      var DECOC = ["#f4c95d","#2b2418","#e2e8f0"];
      for (i = 0; i < 24; i++) {
        x = (rnd() * 2 - 1) * 18.4; z = (rnd() * 2 - 1) * 18.4;
        if (Math.hypot(x, z - 13) < 3.2) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd() * 0.6, ry: rnd() * 6.28, color: DECOC[i % DECOC.length] });
      }
      var solids = [];
      for (i = 0; i < 4; i++) {
        var ang = i * 1.5708 + 0.78;
        var px = Math.cos(ang) * (10 + (i % 2) * 3), pz = Math.sin(ang) * (9 + (i % 2) * 2);
        g.prop(i % 2 ? 'g_prop2' : 'g_prop1', px, pz, { s: 1.15 + (i % 2) * 0.15, color: "#f4c95d", solid: true, sw: 1.3, sd: 1.3, ry: (i * 0.7) });
      }
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 16 && guard++ < 1200) {
        x = (rnd() * 2 - 1) * 17.2; z = (rnd() * 2 - 1) * 17.2;
        if (Math.hypot(x, z - 13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x - w.x) < w.w / 2 + 0.95 && Math.abs(z - w.z) < w.d / 2 + 0.95) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_item', x, z, { value: 10, color: "#f4c95d" });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 600) {
        x = (rnd() * 2 - 1) * 16.5; z = (rnd() * 2 - 1) * 16.5;
        if (Math.hypot(x, z - 13) < 3.2) continue;
        g.item('g_item', x, z, { value: 10, color: "#f4c95d" });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd() * 2 - 1) * 16.5; z = (rnd() * 2 - 1) * 16.5; guard2++; } while (Math.hypot(x, z - 13) < 4.8 && guard2 < 40);
        g.enemy('g_enemy', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x + 6, bz: z + 4, color: "#f4c95d" });
      }
      g.prop('g_prop3', -9, 9, { s: 1.2, interact: true, radius: 2.9, color: "#f4c95d", name: "熬糖铜锅" });
      g.prop('g_prop3', 9, 8, { s: 1.2, interact: true, radius: 2.9, color: "#f4c95d", name: "糖画摊" });
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集糖画  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        if (PW === 0) {
          for (var f = 0; f < g.enemies.length; f++) g.enemies[f].frozen = true;
          g._freeze = now + 5000; g.showMsg('✨ 定住 偷糖小耗 5 秒！');
        } else if (PW === 1) {
          g._boost = now + 7000; g.showMsg('✨ 疾行加速 7 秒！');
        } else if (PW === 2) {
          g._double = now + 7000; g.showMsg('✨ 双倍得分 7 秒！');
        } else {
          for (var k2 = 0; k2 < g.enemies.length; k2++) {
            var e = g.enemies[k2];
            if (Math.hypot(e.x - g.player.x, e.z - g.player.z) < 8) {
              var a = Math.atan2(e.z - g.player.z, e.x - g.player.x);
              e.x = Math.max(-15, Math.min(15, e.x + Math.cos(a) * 4.5));
              e.z = Math.max(-15, Math.min(15, e.z + Math.sin(a) * 4.5));
            }
          }
          g.showMsg('✨ 震退四周偷糖小耗！');
        }
      } else g.showMsg(msg);
    },
    update: function (g, dt) {
      var now = performance.now();
      g.C.speed = (now < (g._boost || 0)) ? 8.2 : BASE_SPEED;
      if (g._freeze && now >= g._freeze) {
        for (var f = 0; f < g.enemies.length; f++) g.enemies[f].frozen = false;
        g._freeze = 0;
      }
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被偷糖小耗撞到  −6'); },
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
