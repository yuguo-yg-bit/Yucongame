(function () {
  'use strict';
  var ID = "crimson-maple-gorge-3d";
  var M = M3D.models;
  M.mapleBookmark=function(r,o){r.draw('box',{pos:[0,0.95,0],scl:[0.5,0.8,0.06],color:'#ef4444',rz:0.4,emis:0.2});r.draw('cone',{pos:[-0.22,1.25,0],scl:[0.32,0.42,0.08],color:'#f97316',rz:0.8});r.draw('cone',{pos:[0.22,1.25,0],scl:[0.32,0.42,0.08],color:'#dc2626',rz:-0.8});r.draw('cone',{pos:[0,1.42,0],scl:[0.3,0.45,0.08],color:'#fb923c'});r.draw('cyl',{pos:[0,0.6,0],scl:[0.04,0.5,0.04],color:'#7c2d12'});r.draw('box',{pos:[0,0.45,0],scl:[0.14,0.14,0.04],color:'#fde68a',emis:0.4});};
  M.gorgeBat=function(r,o){r.draw('sphere',{pos:[0,0.9,0],scl:[0.42,0.4,0.35],color:'#4c1d24'});r.draw('box',{pos:[-0.5,0.95,0],scl:[0.8,0.08,0.4],color:'#7f1d1d',rz:0.25});r.draw('box',{pos:[0.5,0.95,0],scl:[0.8,0.08,0.4],color:'#7f1d1d',rz:-0.25});r.draw('cone',{pos:[-0.12,1.15,-0.18],scl:[0.12,0.24,0.1],color:'#7f1d1d'});r.draw('cone',{pos:[0.12,1.15,-0.18],scl:[0.12,0.24,0.1],color:'#7f1d1d'});r.draw('sphere',{pos:[-0.1,0.92,-0.18],scl:[0.06,0.06,0.04],color:'#fbbf24',emis:0.7});r.draw('sphere',{pos:[0.1,0.92,-0.18],scl:[0.06,0.06,0.04],color:'#fbbf24',emis:0.7});};
  M.mapleTree=function(r,o){r.draw('cyl',{pos:[0,0.9,0],scl:[0.4,1.8,0.4],color:'#5b3f24'});r.draw('sphere',{pos:[0,2.3,0],scl:[2.2,1.4,2.2],color:'#dc2626'});r.draw('sphere',{pos:[-0.7,2.5,0.4],scl:[1.0,0.9,1.0],color:'#ef4444'});r.draw('sphere',{pos:[0.7,2.4,-0.3],scl:[1.0,0.9,1.0],color:'#f97316'});r.draw('sphere',{pos:[0,3.1,0],scl:[0.8,0.6,0.8],color:'#fb923c'});};
  M.mapleBench=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.7,1.1,1.0],color:'#7c2d12'});r.draw('box',{pos:[0,1.14,0],scl:[1.9,0.12,1.15],color:'#fca5a5'});r.draw('box',{pos:[0,1.55,-0.25],scl:[1.1,0.7,0.08],color:'#dc2626',emis:0.18});r.draw('cyl',{pos:[-0.6,1.4,0.25],scl:[0.15,0.45,0.15],color:'#fde68a',emis:0.35});r.draw('cyl',{pos:[0.6,1.4,0.25],scl:[0.15,0.45,0.15],color:'#fb923c',emis:0.3});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#4a2c22",
    playerColor: "#f97316",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 132,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41015;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["mapleTree", "rock", "lamp", "fence"];
      var DECOC = ["#dc2626", "#6b7f70", "#f4c95d", "#557361"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('mapleTree', -12, -10, {s:1.3, color:'#dc2626', solid:true, sw:1.2, sd:1.2});
      g.prop('mapleTree', 12, -9, {s:1.3, color:'#6b7f70', solid:true, sw:1.2, sd:1.2});
      g.prop('mapleTree', -13, 6, {s:1.2, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      g.prop('mapleTree', 12, 6, {s:1.2, color:'#557361', solid:true, sw:1.2, sd:1.2});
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
        g.item('mapleBookmark', x, z, { value: 10, color: '#dc2626' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('mapleBookmark', x, z, { value: 10, color: '#dc2626' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('gorgeBat', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#6b7f70' });
      }
      g.prop('mapleBench', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#dc2626', name:'红枫茶座'});
      g.prop('mapleBench', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#6b7f70', name:'书签拓印台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集枫叶书签  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g._double = now + 7500; g.showMsg('✨ 双倍得分 7.5 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被峡谷蝠影撞到  −6'); },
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
