(function () {
  'use strict';
  var ID = "zongzi-leaf-courtyard-3d";
  var PW = 3;
  var BASE_SPEED = 5.4;
  var M = M3D.models;
  function shape(list){ return function(r,o){ for(var i=0;i<list.length;i++){var s=list[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}}; }
  M.g_item = shape([["cone",[0,0.62,0],[0.72,0.9,0.72],"#2f7d4a"],["box",[0,0.55,0],[0.5,0.1,0.5],"#d6b98c"],["box",[0,0.86,0],[0.12,0.24,0.12],"#f4c95d",0.6],["sphere",[0,0.98,0],[0.14,0.14,0.14],"#a3e635",0,0,0,0.4]]);
  M.g_enemy = shape([["sphere",[0,0.7,0],[0.92,0.88,0.92],"#f8fafc"],["sphere",[-0.2,0.76,-0.34],[0.1,0.1,0.06],"#1f2937"],["sphere",[0.2,0.76,-0.34],[0.1,0.1,0.06],"#1f2937"],["sphere",[0,0.5,-0.38],[0.1,0.08,0.06],"#f472b6"],["sphere",[0,1.16,0],[0.26,0.22,0.26],"#22c55e"]]);
  M.g_prop1 = shape([["box",[0,0.5,0],[2.6,1,1.8],"#5b6f64"],["cyl",[0,1.15,0],[2,0.3,2],"#1f2937"],["cyl",[0,1.42,0],[1.8,0.24,1.8],"#d6b98c"],["cyl",[0,1.68,0],[1.7,0.24,1.7],"#c9a878"],["cyl",[0,1.94,0],[1.6,0.24,1.6],"#d6b98c"],["cone",[0,2.2,0],[1.5,0.3,1.5],"#a87850"],["sphere",[0,2.5,0],[0.6,0.5,0.6],"#e2e8f0",0,0,0,0.1,0.45]]);
  M.g_prop2 = shape([["box",[0,0.85,0],[2.6,0.14,1.3],"#9a6b40"],["box",[-1,0.42,0],[0.14,0.85,1],"#5b3a26"],["box",[1,0.42,0],[0.14,0.85,1],"#5b3a26"],["sphere",[-0.7,1.16,0],[0.5,0.44,0.5],"#22c55e"],["sphere",[0.1,1.16,0.1],[0.44,0.4,0.44],"#16a34a"],["cyl",[0.72,1.02,0],[0.1,0.34,0.1],"#d6b98c",0,0,0.6],["box",[0.72,1.34,0.16],[0.3,0.32,0.4],"#2f7d4a"]]);
  M.g_prop3 = shape([["cyl",[0,0.75,0],[1.9,1.5,1.9],"#7a9e3a"],["torus",[0,1.52,0],[0.9,0.2,0.9],"#d6b98c"],["cone",[0,1.6,0],[1.2,0.4,1.2],"#22c55e",0,0,0,0.15],["box",[0,0.78,-0.96],[0.4,0.34,0.06],"#f4c95d",0,0,0,0.25]]);
  M.g_deco = shape([["cyl",[0,0.7,0],[0.5,1.4,0.5],"#d6b98c"],["cyl",[0.5,0.55,0.2],[0.42,1.1,0.42],"#c9a878"],["cyl",[-0.5,0.55,-0.2],[0.42,1.1,0.42],"#d6b98c"],["torus",[0,1.42,0],[0.3,0.1,0.3],"#f4c95d"]]);
  var C = {"id":"zongzi-leaf-courtyard-3d","mode":"third","ground":"#1c2e22","playerColor":"#a3e635","playerModel":"character","size":20,"start":[0,13],"startYaw":0,"speed":5.4,"jump":true,"goal":18,"timeLimit":136,"camDist":5.6,"camHeight":3.5,"fov":66,"fogStart":26,"fogEnd":84};
  C.id = ID;
  Object.assign(C, {
    build: function (g) {
      var seed = 25193;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ['g_deco', 'g_prop2', 'g_prop1', 'g_deco'];
      var DECOC = ["#a3e635","#1c2e22","#e2e8f0"];
      for (i = 0; i < 24; i++) {
        x = (rnd() * 2 - 1) * 18.4; z = (rnd() * 2 - 1) * 18.4;
        if (Math.hypot(x, z - 13) < 3.2) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd() * 0.6, ry: rnd() * 6.28, color: DECOC[i % DECOC.length] });
      }
      var solids = [];
      for (i = 0; i < 4; i++) {
        var ang = i * 1.5708 + 0.78;
        var px = Math.cos(ang) * (10 + (i % 2) * 3), pz = Math.sin(ang) * (9 + (i % 2) * 2);
        g.prop(i % 2 ? 'g_prop2' : 'g_prop1', px, pz, { s: 1.15 + (i % 2) * 0.15, color: "#a3e635", solid: true, sw: 1.3, sd: 1.3, ry: (i * 0.7) });
      }
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 18 && guard++ < 1200) {
        x = (rnd() * 2 - 1) * 17.2; z = (rnd() * 2 - 1) * 17.2;
        if (Math.hypot(x, z - 13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x - w.x) < w.w / 2 + 0.95 && Math.abs(z - w.z) < w.d / 2 + 0.95) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_item', x, z, { value: 10, color: "#a3e635" });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 18 && guard3++ < 600) {
        x = (rnd() * 2 - 1) * 16.5; z = (rnd() * 2 - 1) * 16.5;
        if (Math.hypot(x, z - 13) < 3.2) continue;
        g.item('g_item', x, z, { value: 10, color: "#a3e635" });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd() * 2 - 1) * 16.5; z = (rnd() * 2 - 1) * 16.5; guard2++; } while (Math.hypot(x, z - 13) < 4.8 && guard2 < 40);
        g.enemy('g_enemy', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x + 6, bz: z + 4, color: "#a3e635" });
      }
      g.prop('g_prop3', -9, 9, { s: 1.2, interact: true, radius: 2.9, color: "#a3e635", name: "蒸粽大灶" });
      g.prop('g_prop3', 9, 8, { s: 1.2, interact: true, radius: 2.9, color: "#a3e635", name: "包粽桌" });
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集粽子  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        if (PW === 0) {
          for (var f = 0; f < g.enemies.length; f++) g.enemies[f].frozen = true;
          g._freeze = now + 5000; g.showMsg('✨ 定住 抢粽麻雀 5 秒！');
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
          g.showMsg('✨ 震退四周抢粽麻雀！');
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
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被抢粽麻雀撞到  −6'); },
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
