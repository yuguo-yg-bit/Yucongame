(function () {
  'use strict';
  var ID = "moonlit-rice-paddy-3d";
  var M = M3D.models;
  M.riceLantern=function(r,o){r.draw('cyl',{pos:[0,0.4,0],scl:[0.08,0.8,0.08],color:'#a16207'});r.draw('cone',{pos:[-0.18,0.75,0],scl:[0.22,0.55,0.2],color:'#facc15',rz:0.4});r.draw('cone',{pos:[0.18,0.75,0],scl:[0.22,0.55,0.2],color:'#eab308',rz:-0.4});r.draw('sphere',{pos:[0,1.15,0],scl:[0.45,0.5,0.45],color:'#fde68a',emis:0.6});r.draw('cyl',{pos:[0,1.48,0],scl:[0.3,0.1,0.3],color:'#8a6236'});};
  M.strawFirefly=function(r,o){r.draw('sphere',{pos:[0,1.05,0],scl:[0.55,0.55,0.55],color:'#fef08a',alpha:0.75,emis:0.55});r.draw('box',{pos:[0,0.55,0],scl:[0.65,0.55,0.65],color:'#b07d42',ry:0.4});r.draw('box',{pos:[-0.4,1.1,0],scl:[0.55,0.06,0.25],color:'#cbd5e1',alpha:0.6});r.draw('box',{pos:[0.4,1.1,0],scl:[0.55,0.06,0.25],color:'#cbd5e1',alpha:0.6});r.draw('sphere',{pos:[-0.12,1.08,-0.24],scl:[0.06,0.06,0.04],color:'#1e293b'});r.draw('sphere',{pos:[0.12,1.08,-0.24],scl:[0.06,0.06,0.04],color:'#1e293b'});};
  M.riceStalk=function(r,o){r.draw('cyl',{pos:[0,0.7,0],scl:[0.08,1.4,0.08],color:'#a16207'});r.draw('cone',{pos:[-0.28,1.25,0],scl:[0.3,0.8,0.26],color:'#eab308',rz:0.35});r.draw('cone',{pos:[0.28,1.25,0],scl:[0.3,0.8,0.26],color:'#facc15',rz:-0.35});r.draw('cone',{pos:[0,1.5,0],scl:[0.3,0.85,0.26],color:'#fde047'});r.draw('cyl',{pos:[0,0.06,0],scl:[0.9,0.1,0.9],color:'#2b8fb3',alpha:0.6});};
  M.paddyHut=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[1.6,1.1,1.2],color:'#7a5a3c'});r.draw('cone',{pos:[0,2.0,0],scl:[2.4,1.4,2.4],color:'#a16207'});r.draw('cyl',{pos:[-0.7,0.95,0],scl:[0.1,1.9,0.1],color:'#6b4a2a'});r.draw('cyl',{pos:[0.7,0.95,0],scl:[0.1,1.9,0.1],color:'#6b4a2a'});r.draw('sphere',{pos:[0,1.4,-0.6],scl:[0.35,0.4,0.35],color:'#fde68a',emis:0.55});};
  var C = {
    id: ID,
    mode: "first",
    ground: "#234028",
    playerColor: "#fde68a",
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.4,
    jump: true,
    goal: 16,
    timeLimit: 136,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 41011;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["riceStalk", "lamp", "tree", "water"];
      var DECOC = ["#eab308", "#f4c95d", "#1f7a43", "#2b8fb3"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('riceStalk', -13, -10, {s:1.4, color:'#eab308', solid:true, sw:1.2, sd:1.2});
      g.prop('riceStalk', 13, -9, {s:1.4, color:'#f4c95d', solid:true, sw:1.2, sd:1.2});
      g.prop('water', -8, 4, {s:2.2, color:'#1f7a43', solid:true, sw:1.2, sd:1.2});
      g.prop('water', 9, 5, {s:2.2, color:'#2b8fb3', solid:true, sw:1.2, sd:1.2});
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
        g.item('riceLantern', x, z, { value: 10, color: '#eab308' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 400) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('riceLantern', x, z, { value: 10, color: '#eab308' });
        cnt++;
      }
      for (i = 0; i < 6; i++) {
        var guard2 = 0;
        do { x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x, z-13) < 4.8 && guard2 < 40);
        g.enemy('strawFirefly', x, z, { speed: 1.7, r: 0.72, kind: i % 2 ? 'chase' : 'patrol', bx: x+6, bz: z+4, color: '#f4c95d' });
      }
      g.prop('paddyHut', -9, 9, {s:1.2, interact:true, radius:2.9, color:'#eab308', name:'稻田灯棚'});
      g.prop('paddyHut', 9, 8, {s:1.2, interact:true, radius:2.9, color:'#f4c95d', name:'打谷木台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      var pts = it.value + bonus;
      if (now < (g._double || 0)) pts *= 2;
      g.addScore(pts);
      var msg = '收集稻穗灯  +' + pts + (bonus ? '　连击 x' + (g._combo + 1) : '');
      if (now < (g._double || 0)) msg += '　双倍';
      if (g._combo > 0 && g._combo % 5 === 4) {
        g._double = now + 7500; g.showMsg('✨ 双倍得分 7.5 秒！');
      } else g.showMsg(msg);
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被稻草萤影撞到  −6'); },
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
