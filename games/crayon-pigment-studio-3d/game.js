(function () {
  'use strict';
  var ID = "crayon-pigment-studio-3d";
  var PW = 2;
  var BASE_SPEED = 5.4;
  var M = M3D.models;
  function shape(list){ return function(r,o){ for(var i=0;i<list.length;i++){var s=list[i];r.draw(s[0],{pos:s[1],scl:s[2],color:s[3],ry:s[4]||0,rx:s[5]||0,rz:s[6]||0,emis:s[7]||0,alpha:s[8]==null?1:s[8]});}}; }
  M.g_item = shape([["cyl",[0,0.62,0],[0.22,1,0.22],"#f472b6",0,0,0.18],["cyl",[0,0.66,0],[0.24,0.34,0.24],"#fef3c7",0,0,0.18],["cone",[0,1.24,0],[0.22,0.34,0.22],"#f472b6",0,0,0.18,0.15],["sphere",[0,1.42,0],[0.1,0.1,0.1],"#fde68a",0,0,0,0.5]]);
  M.g_enemy = shape([["sphere",[0,0.8,0],[0.92,0.86,0.92],"#f472b6"],["sphere",[-0.5,1.1,0.2],[0.4,0.4,0.4],"#fbbf24"],["sphere",[0.5,1.05,0.15],[0.36,0.36,0.36],"#60a5fa"],["sphere",[0.1,1.35,-0.1],[0.34,0.34,0.34],"#4ade80"],["sphere",[-0.18,0.86,-0.38],[0.1,0.1,0.06],"#ffffff",0,0,0,0.6],["sphere",[0.18,0.86,-0.38],[0.1,0.1,0.06],"#ffffff",0,0,0,0.6]]);
  M.g_prop1 = shape([["box",[0,1.5,0],[3.6,3,0.26],"#3b2f47"],["box",[-0.9,2.2,-0.16],[0.7,0.6,0.06],"#f472b6",0,0,0,0.25],["box",[0,2.2,-0.16],[0.7,0.6,0.06],"#fbbf24",0,0,0,0.25],["box",[0.9,2.2,-0.16],[0.7,0.6,0.06],"#60a5fa",0,0,0,0.25],["box",[-0.9,1.45,-0.16],[0.7,0.6,0.06],"#4ade80",0,0,0,0.25],["box",[0,1.45,-0.16],[0.7,0.6,0.06],"#c084fc",0,0,0,0.25],["box",[0.9,1.45,-0.16],[0.7,0.6,0.06],"#fb7185",0,0,0,0.25],["box",[0,0.2,0],[3.9,0.4,0.6],"#2b2233"],["box",[0,2.95,0],[3.9,0.3,0.5],"#2b2233"]]);
  M.g_prop2 = shape([["box",[0,0.85,0],[2.6,0.14,1.3],"#8a6b4a"],["box",[-1,0.42,0],[0.14,0.85,1],"#5b3a26"],["box",[1,0.42,0],[0.14,0.85,1],"#5b3a26"],["cyl",[-0.55,0.96,0],[1,0.1,0.8],"#fef3c7"],["sphere",[-0.8,1.06,0.15],[0.28,0.16,0.28],"#f472b6",0,0,0,0.25],["sphere",[-0.35,1.06,-0.12],[0.28,0.16,0.28],"#fbbf24",0,0,0,0.25],["sphere",[-0.55,1.06,-0.3],[0.26,0.14,0.26],"#60a5fa",0,0,0,0.25],["cyl",[0.55,1.05,0],[0.2,0.4,0.2],"#4ade80"],["cyl",[0.75,1,0.15],[0.16,0.34,0.16],"#ef4444"]]);
  M.g_prop3 = shape([["box",[0,0.8,0],[2.2,1.6,1.6],"#475569"],["box",[0,1.7,0],[2.4,0.3,1.8],"#334155"],["box",[0,1.2,-0.82],[1.4,0.7,0.08],"#f472b6",0,0,0,0.2],["cyl",[-0.4,1.9,0],[0.16,0.5,0.16],"#fbbf24",0,0,0,0.15],["cyl",[0,1.92,0],[0.16,0.5,0.16],"#60a5fa",0,0,0,0.15],["cyl",[0.4,1.9,0],[0.16,0.5,0.16],"#4ade80",0,0,0,0.15]]);
  M.g_deco = shape([["cyl",[0,0.5,0],[0.8,1,0.8],"#8b5a2b"],["cyl",[0,1.02,0],[0.86,0.1,0.86],"#c69a5c"],["sphere",[0,1.1,0],[0.6,0.24,0.6],"#f472b6",0,0,0,0.25],["cyl",[0.5,0.9,0.4],[0.18,0.8,0.18],"#fbbf24",0,0,0.5]]);
  var C = {"id":"crayon-pigment-studio-3d","mode":"first","ground":"#282031","playerColor":"#fbbf24","playerModel":"character","size":20,"start":[0,13],"startYaw":0,"speed":5.4,"jump":true,"goal":17,"timeLimit":134,"camDist":0,"camHeight":0,"fov":66,"fogStart":26,"fogEnd":84};
  C.id = ID;
  Object.assign(C, {
    build: function (g) {
      var seed = 61152;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ['g_deco', 'g_prop2', 'g_prop1', 'g_deco'];
      var DECOC = ["#fbbf24","#282031","#e2e8f0"];
      for (i = 0; i < 24; i++) {
        x = (rnd() * 2 - 1) * 18.4; z = (rnd() * 2 - 1) * 18.4;
        if (Math.hypot(x, z - 13) < 3.2) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd() * 0.6, ry: rnd() * 6.28, color: DECOC[i % DECOC.length] });
      }
      var solids = [];
      for (i = 0; i < 4; i++) {
        var ang = i * 1.5708 + 0.78;
        var px = Math.cos(ang) * (10 + (i % 2) * 3), pz = Math.sin(ang) * (9 + (i % 2) * 2);
        g.prop(i % 2 ? 'g_prop2' : 'g_prop1', px, pz, { s: 1.15 + (i % 2) * 0.15, color: "#fbbf24", solid: true, sw: 1.3, sd: 1.3, ry: (i * 0.7) });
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
        g.item('g_item', x, z, { value: 10, color: "#fbbf24" });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 600) {
        x = (rnd() * 2 - 1) * 16.5; z = (rnd() * 2 - 1) * 16.5;
        if (Math.hypot(x, z - 13) < 3.2) continue;
        g.item('g_item', x, z, { value: 10, color: "#fbbf24" });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd() * 2 - 1) * 16.5; z = (rnd() * 2 - 1) * 16.5; guard2++; } while (Math.hypot(x, z - 13) < 4.8 && guard2 < 40);
        g.enemy('g_enemy', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x + 6, bz: z + 4, color: "#fbbf24" });
      }
      g.prop('g_prop3', -9, 9, { s: 1.2, interact: true, radius: 2.9, color: "#fbbf24", name: "调色台" });
      g.prop('g_prop3', 9, 8, { s: 1.2, interact: true, radius: 2.9, color: "#fbbf24", name: "灌模台" });
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集蜡笔  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        if (PW === 0) {
          for (var f = 0; f < g.enemies.length; f++) g.enemies[f].frozen = true;
          g._freeze = now + 5000; g.showMsg('✨ 定住 蹭色小妖 5 秒！');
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
          g.showMsg('✨ 震退四周蹭色小妖！');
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
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被蹭色小妖撞到  −6'); },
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
