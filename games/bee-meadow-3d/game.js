(function () {
  'use strict';
  var ID = 'bee-meadow-3d';
  var M = M3D.models;
  M.bee=function(r,o){var c=o.color||'#facc15';r.draw('sphere',{pos:[0,0.85,0],scl:[0.5,0.46,0.62],color:c});r.draw('box',{pos:[0,0.85,-0.05],scl:[0.52,0.24,0.14],color:'#1f2937'});r.draw('box',{pos:[0,0.85,0.2],scl:[0.52,0.24,0.12],color:'#1f2937'});r.draw('sphere',{pos:[0,1.0,-0.3],scl:[0.34,0.32,0.3],color:'#fde68a'});r.draw('sphere',{pos:[-0.11,1.06,-0.44],scl:[0.06,0.07,0.05],color:'#111827'});r.draw('sphere',{pos:[0.11,1.06,-0.44],scl:[0.06,0.07,0.05],color:'#111827'});r.draw('box',{pos:[-0.38,1.18,0.05],scl:[0.5,0.04,0.34],color:'#e0f2fe',alpha:.7,rz:.3});r.draw('box',{pos:[0.38,1.18,0.05],scl:[0.5,0.04,0.34],color:'#e0f2fe',alpha:.7,rz:-.3});r.draw('cone',{pos:[0,0.85,0.45],scl:[0.16,0.28,0.16],rx:Math.PI/2,color:'#111827'});};
M.wasp=function(r,o){var c=o.color||'#b91c1c';r.draw('sphere',{pos:[0,0.85,0],scl:[0.46,0.42,0.66],color:c});r.draw('box',{pos:[0,0.85,0],scl:[0.48,0.2,0.14],color:'#111827'});r.draw('sphere',{pos:[0,1.0,-0.32],scl:[0.34,0.32,0.3],color:'#f97316'});r.draw('sphere',{pos:[-0.12,1.06,-0.46],scl:[0.07,0.08,0.05],color:'#fef08a',emis:.4});r.draw('sphere',{pos:[0.12,1.06,-0.46],scl:[0.07,0.08,0.05],color:'#fef08a',emis:.4});r.draw('box',{pos:[-0.36,1.2,0.05],scl:[0.5,0.04,0.3],color:'#f1f5f9',alpha:.65,rz:.35});r.draw('box',{pos:[0.36,1.2,0.05],scl:[0.5,0.04,0.3],color:'#f1f5f9',alpha:.65,rz:-.35});r.draw('cone',{pos:[0,0.85,0.48],scl:[0.16,0.32,0.16],rx:Math.PI/2,color:'#111827'});};
M.honey=function(r,o){r.draw('cyl',{pos:[0,0.48,0],scl:[0.46,0.8,0.46],color:o.color||'#fbbf24',emis:.22});r.draw('cyl',{pos:[0,0.9,0],scl:[0.52,0.1,0.52],color:'#fef3c7'});r.draw('cone',{pos:[0,1.08,0],scl:[0.5,0.2,0.5],color:'#f59e0b'});};
M.hive=function(r,o){r.draw('cyl',{pos:[0,0.7,0],scl:[1.0,1.4,1.0],color:'#f59e0b'});for(var i=0;i<3;i++)r.draw('torus',{pos:[0,0.35+i*0.35,0],scl:[1.05,0.5,1.05],color:'#d97706'});r.draw('sphere',{pos:[0,1.35,0],scl:[0.8,0.5,0.8],color:'#fbbf24'});};
  var C = {
    id: ID,
    mode: 'third',
    ground: '#3d7a2e',
    playerColor: '#facc15',
    playerModel: 'bee',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.5,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 26,
    fogEnd: 84,
    build: function (g) {
      var seed = 21011;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["flower", "tree", "mushroom", "fence", "sign"];
      var DECOC = ["#f472b6", "#fde047", "#f87171", "#22c55e", "#fb923c"];
      for (i = 0; i < 28; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('tree', -13, -10, {s:1.2,color:'#1f7a43',solid:true,sw:0.6,sd:0.6});
g.prop('tree', 12, -9, {s:1.2,color:'#1f7a43',solid:true,sw:0.6,sd:0.6});
g.prop('hive', -14, 4, {s:1.0,color:'#f59e0b',solid:true,sw:1.0,sd:1.0});
g.prop('hive', 13, 4, {s:1.0,color:'#f59e0b',solid:true,sw:1.0,sd:1.0});
g.prop('crate', -9, -2, {s:1.3,color:'#8a6236',solid:true,sw:1.0,sd:1.0});
g.prop('crate', 9, -2, {s:1.3,color:'#8a6236',solid:true,sw:1.0,sd:1.0});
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
        g.item('honey', x, z, { value: 10, color: '#fbbf24' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('honey', x, z, { value: 10, color: '#fbbf24' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('wasp', x, z, {speed:1.8, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#b91c1c'});
    }
      g.prop('hive', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#d97706',name:'蜂箱'});
g.prop('hive', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#b45309',name:'蜜仓'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('采集香甜花蜜  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被大黄蜂撞到  −6'); },
    onInteract: function (g, n) {
      g.addScore(8);
      g.showMsg(n.name + ' 完成  +8');
    }
  };
  var game = new M3D.Runner(C);
  function holdKey(id, k) {
    var el = document.getElementById(id); if (!el) return;
    el.addEventListener('pointerdown', function (e) { game.keys[k] = true; e.preventDefault(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      el.addEventListener(ev, function () { game.keys[k] = false; });
    });
  }
  holdKey('mTurnL', 'q'); holdKey('mTurnR', 'r');
})();
