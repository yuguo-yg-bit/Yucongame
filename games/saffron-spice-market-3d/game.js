(function () {
  'use strict';
  var ID = "saffron-spice-market-3d";
  var M = M3D.models;
  M.saffronJar=function(r,o){r.draw('cyl',{pos:[0,0.7,0],scl:[0.55,0.95,0.55],color:'#f59e0b',alpha:0.88});r.draw('cyl',{pos:[0,1.22,0],scl:[0.42,0.18,0.42],color:'#b45309'});r.draw('cyl',{pos:[0,0.4,0],scl:[0.45,0.25,0.45],color:'#dc2626',emis:0.25});r.draw('sphere',{pos:[0,0.8,0],scl:[0.2,0.2,0.2],color:'#fb923c',emis:0.5});r.draw('box',{pos:[0,0.75,-0.3],scl:[0.36,0.42,0.04],color:'#fef3c7'});};
  M.spiceUfo=function(r,o){r.draw('sphere',{pos:[0,1.15,0],scl:[1.2,0.35,1.2],color:'#d97706'});r.draw('sphere',{pos:[0,1.38,0],scl:[0.65,0.48,0.65],color:'#fde68a',alpha:0.85,emis:0.3});r.draw('sphere',{pos:[0,1.12,-0.4],scl:[0.14,0.1,0.1],color:'#dc2626',emis:0.65});r.draw('sphere',{pos:[0,1.12,0.4],scl:[0.14,0.1,0.1],color:'#dc2626',emis:0.65});r.draw('cone',{pos:[0,0.75,0],scl:[0.32,0.4,0.32],color:'#b45309'});};
  M.spiceStall=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.8,1.1,1.0],color:'#7c4a1e'});r.draw('box',{pos:[0,1.14,0],scl:[2.0,0.12,1.2],color:'#d8b98a'});r.draw('box',{pos:[0,2.0,0],scl:[2.1,0.14,1.3],color:'#b91c1c'});r.draw('cyl',{pos:[-0.7,1.4,0],scl:[0.28,0.4,0.28],color:'#d97706'});r.draw('cyl',{pos:[0,1.4,0],scl:[0.28,0.4,0.28],color:'#dc2626'});r.draw('cyl',{pos:[0.7,1.4,0],scl:[0.28,0.4,0.28],color:'#facc15'});};
  M.spiceScale=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.7,1.1,1.0],color:'#7c4a1e'});r.draw('box',{pos:[0,1.14,0],scl:[1.9,0.12,1.15],color:'#d8b98a'});r.draw('cyl',{pos:[0,1.55,0],scl:[0.08,0.8,0.08],color:'#cbd5e1'});r.draw('box',{pos:[0,1.95,0],scl:[1.3,0.08,0.12],color:'#e2e8f0'});r.draw('cyl',{pos:[-0.5,1.65,0],scl:[0.3,0.22,0.3],color:'#f59e0b'});r.draw('cyl',{pos:[0.5,1.65,0],scl:[0.3,0.22,0.3],color:'#dc2626'});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#4c3424",
    playerColor: "#fbbf24",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 18,
    timeLimit: 138,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41018;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["spiceStall", "crate", "lamp", "sign"];
      var DECOC = ["#d97706", "#8a6236", "#f4c95d", "#b45309"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('spiceStall', -12, -10, {s:1.2, color:'#d97706', solid:true, sw:1.2, sd:1.2});
      g.prop('spiceStall', 12, -9, {s:1.2, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('crate', -12, 6, {s:1.3, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      g.prop('crate', 12, 6, {s:1.3, color:'#b45309', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 18 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('saffronJar', x, z, { value: 10, color: '#d97706' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 18 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('saffronJar', x, z, { value: 10, color: '#d97706' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('spiceUfo', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#8a6236' });
      }
      g.prop('spiceScale', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#d97706', name:'香料称量台'});
      g.prop('spiceScale', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:'藏红花罐装台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集藏红花瓶  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g._double = now + 7500; g.showMsg('✨ 双倍得分 7.5 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被香料市飞碟撞到  −6'); },
    onInteract: function (g, n) { g.addScore(10); g.showMsg(n.name + ' 完成  +10'); }
  };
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
