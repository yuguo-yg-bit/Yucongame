(function () {
  'use strict';
  var ID = "vermilion-seal-workshop-3d";
  var M = M3D.models;
  M.vermilionSeal=function(r,o){r.draw('box',{pos:[0,0.45,0],scl:[0.62,0.85,0.62],color:'#b91c1c',emis:0.18});r.draw('box',{pos:[0,0.08,0],scl:[0.68,0.14,0.68],color:'#fca5a5'});r.draw('box',{pos:[0,0.92,0],scl:[0.52,0.14,0.52],color:'#f4c95d'});r.draw('sphere',{pos:[0,1.18,0],scl:[0.2,0.26,0.2],color:'#f87171',emis:0.45});r.draw('box',{pos:[0,0.48,-0.33],scl:[0.3,0.44,0.04],color:'#fecaca'});};
  M.inkstoneWisp=function(r,o){r.draw('box',{pos:[0,0.45,0],scl:[0.95,0.35,0.75],color:'#1e293b'});r.draw('sphere',{pos:[0,0.85,0],scl:[0.55,0.7,0.55],color:'#0f172a',alpha:0.82,emis:0.15});r.draw('sphere',{pos:[-0.14,0.95,-0.26],scl:[0.08,0.08,0.05],color:'#f87171',emis:0.7});r.draw('sphere',{pos:[0.14,0.95,-0.26],scl:[0.08,0.08,0.05],color:'#f87171',emis:0.7});r.draw('torus',{pos:[0,0.3,0],scl:[0.9,0.9,0.9],color:'#475569',alpha:0.6});};
  M.sealShelf=function(r,o){r.draw('box',{pos:[0,1.1,0],scl:[1.8,2.2,0.55],color:'#7c4a1e'});r.draw('box',{pos:[0,0.5,-0.3],scl:[1.6,0.07,0.05],color:'#d8b98a'});r.draw('box',{pos:[0,1.2,-0.3],scl:[1.6,0.07,0.05],color:'#d8b98a'});r.draw('box',{pos:[0,1.9,-0.3],scl:[1.6,0.07,0.05],color:'#d8b98a'});r.draw('box',{pos:[-0.45,0.75,-0.32],scl:[0.28,0.45,0.18],color:'#b91c1c'});r.draw('box',{pos:[0.45,1.45,-0.32],scl:[0.28,0.45,0.18],color:'#f4c95d'});};
  M.sealDesk=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.8,1.1,1.0],color:'#5b3f24'});r.draw('box',{pos:[0,1.14,0],scl:[2.0,0.12,1.15],color:'#d8b98a'});r.draw('box',{pos:[-0.4,1.38,0],scl:[0.35,0.45,0.35],color:'#b91c1c'});r.draw('cyl',{pos:[0.35,1.32,0],scl:[0.45,0.25,0.35],color:'#1e293b'});r.draw('sphere',{pos:[0.35,1.5,0],scl:[0.16,0.16,0.16],color:'#ef4444',emis:0.5});};
  var C = {
    id: ID,
    mode: "third",
    ground: "#3a2324",
    playerColor: "#fb7185",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 17,
    timeLimit: 134,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41010;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["sealShelf", "table", "lamp", "rock"];
      var DECOC = ["#8a6236", "#9a6b40", "#f4c95d", "#475569"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('sealShelf', -12, -10, {s:1.3, color:'#8a6236', solid:true, sw:1.2, sd:1.2});
      g.prop('sealShelf', 12, -9, {s:1.3, color:'#9a6b40', solid:true, sw:1.2, sd:1.2});
      g.prop('table', -12, 6, {s:1.2, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      g.prop('table', 12, 6, {s:1.2, color:'#475569', solid:true, sw:1.2, sd:1.2});
      var solids = [];
      for (i = 0; i < g.walls.length; i++) solids.push(g.walls[i]);
      var cnt = 0, guard = 0;
      while (cnt < 17 && guard++ < 900) {
        x = (rnd()*2-1)*17.2; z = (rnd()*2-1)*17.2;
        if (Math.hypot(x, z-13) < 2.8) continue;
        var ok = true;
        for (i = 0; i < solids.length; i++) {
          var w = solids[i];
          if (Math.abs(x-w.x) < w.w/2 + 0.9 && Math.abs(z-w.z) < w.d/2 + 0.9) { ok = false; break; }
        }
        if (!ok) continue;
        g.item('vermilionSeal', x, z, { value: 10, color: '#8a6236' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 17 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('vermilionSeal', x, z, { value: 10, color: '#8a6236' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('inkstoneWisp', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#9a6b40' });
      }
      g.prop('sealDesk', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#8a6236', name:'篆刻案台'});
      g.prop('sealDesk', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#9a6b40', name:'印泥研磨台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集朱砂印章  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g.enemies.forEach(function(e){e.frozen=true;}); setTimeout(function(){g.enemies.forEach(function(e){e.frozen=false;});}, 5800); g.showMsg('✨ 定身全场 5.8 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被墨池砚灵撞到  −6'); },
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
