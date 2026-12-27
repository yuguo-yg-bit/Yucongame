(function () {
  'use strict';
  var ID = 'geode-grotto-3d';
  var M = M3D.models;
  M.miner=function(r,o){var c=o.color||'#f59e0b';r.draw('box',{pos:[-0.18,0.34,0],scl:[0.22,0.68,0.24],color:'#334155'});r.draw('box',{pos:[0.18,0.34,0],scl:[0.22,0.68,0.24],color:'#334155'});r.draw('box',{pos:[0,0.98,0],scl:[0.68,0.74,0.46],color:c});r.draw('box',{pos:[-0.45,0.98,0],scl:[0.18,0.58,0.2],color:c});r.draw('box',{pos:[0.45,0.98,0],scl:[0.18,0.58,0.2],color:c});r.draw('sphere',{pos:[0,1.52,0],scl:[0.44,0.46,0.44],color:'#ffd9a8'});r.draw('sphere',{pos:[0,1.72,0],scl:[0.56,0.3,0.56],color:'#facc15'});r.draw('sphere',{pos:[0,1.66,-0.25],scl:[0.16,0.16,0.12],color:'#fef9c3',emis:.7});};
M.golem=function(r,o){var c=o.color||'#64748b';r.draw('box',{pos:[-0.28,0.36,0],scl:[0.3,0.72,0.36],color:c});r.draw('box',{pos:[0.28,0.36,0],scl:[0.3,0.72,0.36],color:c});r.draw('box',{pos:[0,1.05,0],scl:[0.96,0.86,0.66],color:c});r.draw('box',{pos:[-0.68,1.0,0],scl:[0.28,0.72,0.32],color:c});r.draw('box',{pos:[0.68,1.0,0],scl:[0.28,0.72,0.32],color:c});r.draw('box',{pos:[0,1.62,0],scl:[0.62,0.5,0.56],color:'#475569'});r.draw('box',{pos:[-0.14,1.64,-0.29],scl:[0.12,0.1,0.04],color:'#fbbf24',emis:.55});r.draw('box',{pos:[0.14,1.64,-0.29],scl:[0.12,0.1,0.04],color:'#fbbf24',emis:.55});};
  var C = {
    id: ID,
    mode: 'third',
    ground: '#1f2937',
    playerColor: '#f59e0b',
    playerModel: 'miner',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.3,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.8,
    camHeight: 3.5,
    fov: 66,
    fogStart: 22,
    fogEnd: 78,
    build: function (g) {
      var seed = 21015;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["crystal", "rock", "lamp", "crate", "machine"];
      var DECOC = ["#7dd3fc", "#5f6f66", "#f4c95d", "#8a6236", "#64748b"];
      for (i = 0; i < 26; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('rock', -13, -10, {s:1.8,color:'#6b7280',solid:true,sw:1.2,sd:1.0});
g.prop('rock', 12, -9, {s:1.8,color:'#6b7280',solid:true,sw:1.2,sd:1.0});
g.prop('crystal', -14, 4, {s:1.7,color:'#38bdf8',solid:true,sw:0.5,sd:0.5});
g.prop('crystal', 13, 4, {s:1.7,color:'#38bdf8',solid:true,sw:0.5,sd:0.5});
g.prop('machine', -9, -2, {s:1.2,color:'#475569',solid:true,sw:1.3,sd:1.0});
g.prop('machine', 9, -2, {s:1.2,color:'#475569',solid:true,sw:1.3,sd:1.0});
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
        g.item('crystal', x, z, { value: 10, color: '#7dd3fc' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('crystal', x, z, { value: 10, color: '#7dd3fc' });
        cnt++;
      }
      for (i=0;i<5;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('golem', x, z, {speed:1.55, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#64748b'});
    }
      g.prop('machine', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#0e7490',name:'水晶矿机'});
g.prop('chest', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#b45309',name:'矿车宝箱'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('采到洞窟水晶  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被岩石魔像撞到  −6'); },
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
