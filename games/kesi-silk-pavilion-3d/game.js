(function () {
  'use strict';
  var ID = "kesi-silk-pavilion-3d";
  var PW = 0;
  var BASE_SPEED = 5.4;
  var M = M3D.models;
  M.g_item = function(r,o){var a=[["cyl",[0,0.85,0],[0.5,1.4,0.5],"#be185d",0,0,1.57,0,1],["cyl",[-0.72,0.85,0],[0.14,0.16,0.14],"#f4c95d",0,0,1.57,0,1],["cyl",[0.72,0.85,0],[0.14,0.16,0.14],"#f4c95d",0,0,1.57,0,1],["box",[0,1.3,0.1],[0.75,0.08,0.24],"#fbcfe8",0,0,0,0.45,1]];for(var i=0;i<a.length;i++){var s=a[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}};
  M.g_enemy = function(r,o){var a=[["sphere",[0,0.72,0],[0.95,0.95,0.9],"#9d174d",0,0,0,0,1],["sphere",[0,1.42,0],[0.66,0.62,0.62],"#f472b6",0,0,0,0,1],["sphere",[-0.22,1.48,-0.3],[0.11,0.11,0.07],"#f4c95d",0,0,0,0.8,1],["sphere",[0.22,1.48,-0.3],[0.11,0.11,0.07],"#f4c95d",0,0,0,0.8,1],["cone",[0,1.9,0],[0.3,0.45,0.3],"#f472b6",0,0,0,0,1]];for(var i=0;i<a.length;i++){var s=a[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}};
  M.g_prop1 = function(r,o){var a=[["cyl",[0,0.6,0],[1.55,1.2,1.55],"#6b4c2a",0,0,0,0,1],["cyl",[0,1.25,0],[1.3,0.16,1.3],"#be185d",0,0,0,0.25,1],["torus",[0,1.32,0],[0.68,0.1,0.68],"#f4c95d",0,1.57,0,0.45,1],["sphere",[0,1.52,0],[0.38,0.3,0.38],"#fbcfe8",0,0,0,0.5,1]];for(var i=0;i<a.length;i++){var s=a[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}};
  M.g_prop2 = function(r,o){var a=[["cyl",[-1.3,1.5,0],[0.24,3,0.24],"#6b4c2a",0,0,0,0,1],["cyl",[1.3,1.5,0],[0.24,3,0.24],"#6b4c2a",0,0,0,0,1],["box",[0,3.1,0],[3.3,0.3,0.9],"#6b4c2a",0,0,0,0,1],["box",[0,3.48,0],[2.6,0.26,0.5],"#be185d",0,0,0,0.35,1],["cyl",[-0.6,2.55,0],[0.1,0.9,0.1],"#fbcfe8",0,0,0,0,1],["cyl",[0.6,2.55,0],[0.1,0.9,0.1],"#f4c95d",0,0,0,0,1]];for(var i=0;i<a.length;i++){var s=a[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}};
  M.g_prop3 = function(r,o){var a=[["box",[0,0.85,0],[2.4,0.16,1.2],"#6b4c2a",0,0,0,0,1],["box",[-0.95,0.42,0],[0.15,0.85,0.95],"#6b4c2a",0,0,0,0,1],["box",[0.95,0.42,0],[0.15,0.85,0.95],"#6b4c2a",0,0,0,0,1],["cyl",[0,1.3,0],[0.55,0.85,0.55],"#be185d",0,0,0,0.25,1],["torus",[0,1.78,0],[0.42,0.1,0.42],"#f4c95d",0,0,0,0.4,1]];for(var i=0;i<a.length;i++){var s=a[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}};
  M.g_deco = function(r,o){var a=[["cyl",[0,0.6,0],[0.72,1.2,0.72],"#6b4c2a",0,0,0,0,1],["cyl",[-0.16,1.4,0],[0.07,0.8,0.07],"#fbcfe8",0,0,0,0.35,1],["cyl",[0.06,1.46,0.08],[0.07,0.9,0.07],"#f4c95d",0,0,0,0.35,1],["cyl",[0.2,1.38,-0.1],[0.07,0.72,0.07],"#fbcfe8",0,0,0,0.35,1]];for(var i=0;i<a.length;i++){var s=a[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}};
  function repel(g) {
    for (var k2 = 0; k2 < g.enemies.length; k2++) {
      var e = g.enemies[k2];
      if (Math.hypot(e.x - g.player.x, e.z - g.player.z) < 8) {
        var a = Math.atan2(e.z - g.player.z, e.x - g.player.x);
        e.x = Math.max(-15, Math.min(15, e.x + Math.cos(a) * 4.5));
        e.z = Math.max(-15, Math.min(15, e.z + Math.sin(a) * 4.5));
      }
    }
    g.showMsg('✨ 震退四周梭影丝灵！');
  }
  var C = {"id":ID,"mode":"first","ground":"#2b1b26","playerColor":"#fbcfe8","playerModel":"character","size":20,
    "start":[0,13],"startYaw":0,"speed":BASE_SPEED,"jump":true,"goal":17,"timeLimit":134,
    "camDist":0,"camHeight":0,"fov":66,"fogStart":26,"fogEnd":84};
  Object.assign(C, {
    build: function (g) {
      var seed = 61176;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ['g_deco', 'g_prop2', 'g_prop1', 'g_deco'];
      var DECOC = ["#be185d","#fbcfe8","#f4c95d"];
      for (i = 0; i < 24; i++) {
        x = (rnd() * 2 - 1) * 18.4; z = (rnd() * 2 - 1) * 18.4;
        if (Math.hypot(x, z - 13) < 3.2) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd() * 0.6, ry: rnd() * 6.28, color: DECOC[i % DECOC.length] });
      }
      var solids = [];
      for (i = 0; i < 4; i++) {
        var ang = i * 1.5708 + 0.78;
        var px = Math.cos(ang) * (10 + (i % 2) * 3), pz = Math.sin(ang) * (9 + (i % 2) * 2);
        g.prop(i % 2 ? 'g_prop2' : 'g_prop1', px, pz, { s: 1.15 + (i % 2) * 0.15, color: "#be185d", solid: true, sw: 1.3, sd: 1.3, ry: (i * 0.7) });
      }
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 17 && guard++ < 1200) {
        x = (rnd() * 2 - 1) * 17.2; z = (rnd() * 2 - 1) * 17.2;
        if (Math.hypot(x, z - 13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x - w.x) < w.w / 2 + 0.95 && Math.abs(z - w.z) < w.d / 2 + 0.95) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('g_item', x, z, { value: 10, color: "#be185d" });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 600) {
        x = (rnd() * 2 - 1) * 16.5; z = (rnd() * 2 - 1) * 16.5;
        if (Math.hypot(x, z - 13) < 3.2) continue;
        g.item('g_item', x, z, { value: 10, color: "#be185d" });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd() * 2 - 1) * 16.5; z = (rnd() * 2 - 1) * 16.5; guard2++; } while (Math.hypot(x, z - 13) < 4.8 && guard2 < 40);
        g.enemy('g_enemy', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x + 6, bz: z + 4, color: "#9d174d" });
      }
      g.prop('g_prop3', -9, 9, { s: 1.2, interact: true, radius: 2.9, color: "#be185d", name: "缂丝木机" });
      g.prop('g_prop3', 9, 8, { s: 1.2, interact: true, radius: 2.9, color: "#be185d", name: "络丝线架" });
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集缂丝锦卷  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        if (PW === 0) {
          for (var f = 0; f < g.enemies.length; f++) g.enemies[f].frozen = true;
          g._freeze = now + 5000; g.showMsg('✨ 定住 梭影丝灵 5 秒！');
        } else g.showMsg(msg);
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
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被梭影丝灵撞到  −6'); },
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
