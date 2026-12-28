(function () {
  'use strict';
  var ID = "winter-mulberry-orchard-3d";
  var PW = 2;
  var BASE_SPEED = 5.4;
  var M = M3D.models;
  M.g_item = function(r,o){var a=[["box",[0, 0.42, 0],[0.86, 0.5, 0.68],"#a16207",0,0,0,0],["torus",[0, 0.72, 0],[0.72, 0.08, 0.56],"#d6a465",0,0,0,0],["sphere",[-0.2, 0.82, 0],[0.24, 0.36, 0.24],(o.color||"#a78bfa"),0,0,0,0.3],["sphere",[0.16, 0.88, 0.08],[0.22, 0.34, 0.22],"#7c3aed",0,0,0,0.3],["sphere",[0.02, 0.96, -0.12],[0.2, 0.3, 0.2],"#4c1d95",0,0,0,0.3]];for(var i=0;i<a.length;i++){var s=a[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}};
  M.g_enemy = function(r,o){var a=[["sphere",[0, 0.82, 0],[0.82, 0.9, 0.82],"#2b3340",0,0,0,0],["sphere",[0, 1.52, 0],[0.58, 0.56, 0.58],"#334155",0,0,0,0],["sphere",[-0.4, 1.62, 0],[0.24, 0.24, 0.24],"#334155",0,0,0,0],["sphere",[0.4, 1.62, 0],[0.24, 0.24, 0.24],"#334155",0,0,0,0],["sphere",[-0.18, 1.56, -0.28],[0.1, 0.1, 0.06],"#f4c95d",0,0,0,0.75],["sphere",[0.18, 1.56, -0.28],[0.1, 0.1, 0.06],"#f4c95d",0,0,0,0.75]];for(var i=0;i<a.length;i++){var s=a[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}};
  M.g_prop1 = function(r,o){var a=[["cyl",[-1.4, 1.5, 0],[0.24, 3, 0.24],"#7a5636",0,0,0,0],["cyl",[1.4, 1.5, 0],[0.24, 3, 0.24],"#7a5636",0,0,0,0],["box",[0, 3.1, 0],[3.4, 0.3, 0.9],"#5b3a26",0,0,0,0],["box",[0, 3.46, 0],[2.6, 0.26, 0.5],"#a78bfa",0,0,0,0.3],["cyl",[-0.6, 2.6, 0],[0.1, 0.9, 0.1],"#e2e8f0",0,0,0,0],["cyl",[0.6, 2.6, 0],[0.1, 0.9, 0.1],"#f4c95d",0,0,0,0]];for(var i=0;i<a.length;i++){var s=a[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}};
  M.g_prop2 = function(r,o){var a=[["box",[0, 0.85, 0],[2.4, 0.14, 1.1],"#8b5a2b",0,0,0,0],["box",[-0.9, 0.42, 0],[0.14, 0.85, 0.9],"#5b3a26",0,0,0,0],["box",[0.9, 0.42, 0],[0.14, 0.85, 0.9],"#5b3a26",0,0,0,0],["cyl",[0, 1.32, 0],[0.5, 0.9, 0.5],"#a78bfa",0,0,0,0.28],["torus",[0, 1.8, 0],[0.42, 0.1, 0.42],"#f4c95d",0,0,0,0.35]];for(var i=0;i<a.length;i++){var s=a[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}};
  M.g_prop3 = function(r,o){var a=[["cyl",[0, 0.55, 0],[1.5, 1.1, 1.5],"#334155",0,0,0,0],["cyl",[0, 1.17, 0],[1.24, 0.16, 1.24],"#0f172a",0,0,0,0],["torus",[0, 1.2, 0],[0.66, 0.1, 0.66],"#a78bfa",0,0,0,0.5],["sphere",[0, 1.38, 0],[0.36, 0.28, 0.36],"#7dd3fc",0,0,0,0.45]];for(var i=0;i<a.length;i++){var s=a[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}};
  M.g_deco = function(r,o){var a=[["cyl",[0, 0.6, 0],[0.7, 1.2, 0.7],"#5b3a26",0,0,0,0],["cyl",[-0.16, 1.4, 0],[0.07, 0.75, 0.07],"#e2e8f0",0,0,0,0],["cyl",[0.06, 1.46, 0.08],[0.07, 0.9, 0.07],"#f4c95d",0,0,0,0],["cyl",[0.2, 1.38, -0.1],[0.07, 0.7, 0.07],"#a78bfa",0,0,0,0]];for(var i=0;i<a.length;i++){var s=a[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}};
  function repel(g) {
    for (var k2 = 0; k2 < g.enemies.length; k2++) {
      var e = g.enemies[k2];
      if (Math.hypot(e.x - g.player.x, e.z - g.player.z) < 8) {
        var a = Math.atan2(e.z - g.player.z, e.x - g.player.x);
        e.x = Math.max(-15, Math.min(15, e.x + Math.cos(a) * 4.5));
        e.z = Math.max(-15, Math.min(15, e.z + Math.sin(a) * 4.5));
      }
    }
    g.showMsg('✨ 震退四周啄果雀灵！');
  }
  var C = {"id":ID,"mode":"first","ground":"#232c24","playerColor":"#a78bfa","playerModel":"character","size":20,
    "start":[0,13],"startYaw":0,"speed":BASE_SPEED,"jump":true,"goal":17,"timeLimit":136,
    "camDist":0,"camHeight":0,"fov":66,"fogStart":26,"fogEnd":84};
  Object.assign(C, {
    build: function (g) {
      var seed = 61015;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ['g_deco', 'g_prop2', 'g_prop1', 'g_deco'];
      var DECOC = ["#a78bfa","#232c24","#e2e8f0"];
      for (i = 0; i < 24; i++) {
        x = (rnd() * 2 - 1) * 18.4; z = (rnd() * 2 - 1) * 18.4;
        if (Math.hypot(x, z - 13) < 3.2) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd() * 0.6, ry: rnd() * 6.28, color: DECOC[i % DECOC.length] });
      }
      var solids = [];
      for (i = 0; i < 4; i++) {
        var ang = i * 1.5708 + 0.78;
        var px = Math.cos(ang) * (10 + (i % 2) * 3), pz = Math.sin(ang) * (9 + (i % 2) * 2);
        g.prop(i % 2 ? 'g_prop2' : 'g_prop1', px, pz, { s: 1.15 + (i % 2) * 0.15, color: "#a78bfa", solid: true, sw: 1.3, sd: 1.3, ry: (i * 0.7) });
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
        g.item('g_item', x, z, { value: 10, color: "#a78bfa" });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 600) {
        x = (rnd() * 2 - 1) * 16.5; z = (rnd() * 2 - 1) * 16.5;
        if (Math.hypot(x, z - 13) < 3.2) continue;
        g.item('g_item', x, z, { value: 10, color: "#a78bfa" });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd() * 2 - 1) * 16.5; z = (rnd() * 2 - 1) * 16.5; guard2++; } while (Math.hypot(x, z - 13) < 4.8 && guard2 < 40);
        g.enemy('g_enemy', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x + 6, bz: z + 4, color: "#334155" });
      }
      g.prop('g_prop3', -9, 9, { s: 1.2, interact: true, radius: 2.9, color: "#a78bfa", name: "采桑梯" });
      g.prop('g_prop3', 9, 8, { s: 1.2, interact: true, radius: 2.9, color: "#a78bfa", name: "果篮过秤台" });
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集桑葚篮  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        if (PW === 0) {
          for (var f = 0; f < g.enemies.length; f++) g.enemies[f].frozen = true;
          g._freeze = now + 5000; g.showMsg('✨ 定住 啄果雀灵 5 秒！');
        } else if (PW === 1) { g._boost = now + 7000; g.showMsg('✨ 疾行加速 7 秒！'); }
        else if (PW === 2) { g._double = now + 7000; g.showMsg('✨ 双倍得分 7 秒！'); }
        else { repel(g); }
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
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被啄果雀灵撞到  −6'); },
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
