(function () {
  'use strict';
  var ID = 'wizard-tower-3d';
  var M = M3D.models;
  M.wizard=function(r,o){var c=o.color||'#7c3aed';r.draw('box',{pos:[-0.18,0.34,0],scl:[0.22,0.68,0.24],color:'#1e1b4b'});r.draw('box',{pos:[0.18,0.34,0],scl:[0.22,0.68,0.24],color:'#1e1b4b'});r.draw('box',{pos:[0,0.98,0],scl:[0.68,0.76,0.46],color:c});r.draw('box',{pos:[-0.45,0.98,0],scl:[0.18,0.6,0.2],color:c});r.draw('box',{pos:[0.45,0.98,0],scl:[0.18,0.6,0.2],color:c});r.draw('sphere',{pos:[0,1.52,0],scl:[0.44,0.46,0.44],color:'#ffd9a8'});r.draw('cone',{pos:[0,1.98,0],scl:[0.62,0.68,0.62],color:'#4c1d95'});r.draw('sphere',{pos:[0,1.56,-0.16],scl:[0.16,0.1,0.1],color:'#e9d5ff'});r.draw('cyl',{pos:[0.55,0.72,-0.1],scl:[0.07,1.5,0.07],color:'#a16207',rz:.12});r.draw('sphere',{pos:[0.62,1.46,-0.1],scl:[0.18,0.18,0.18],color:'#a3e635',emis:.65});};
M.spellbook=function(r,o){r.draw('box',{pos:[0,0.55,0],scl:[0.55,0.72,0.16],color:o.color||'#8b5cf6',emis:.18});r.draw('box',{pos:[0.04,0.55,0],scl:[0.46,0.62,0.14],color:'#f8fafc'});r.draw('box',{pos:[0,0.55,-0.1],scl:[0.12,0.4,0.04],color:'#fde68a',emis:.4});};
  var C = {
    id: ID,
    mode: 'third',
    ground: '#241a3d',
    playerColor: '#7c3aed',
    playerModel: 'wizard',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.2,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.8,
    camHeight: 3.5,
    fov: 66,
    fogStart: 24,
    fogEnd: 80,
    build: function (g) {
      var seed = 21013;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["crystal", "lamp", "portal", "shelf", "table"];
      var DECOC = ["#a78bfa", "#f4c95d", "#7dd3fc", "#5b21b6", "#4338ca"];
      for (i = 0; i < 22; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      g.prop('shelf', -13, -10, {s:1.2,color:'#4c1d95',solid:true,sw:1.8,sd:0.55});
g.prop('shelf', 12, -9, {s:1.2,color:'#4c1d95',solid:true,sw:1.8,sd:0.55});
g.prop('table', -14, 4, {s:1.3,color:'#5b21b6',solid:true,sw:1.8,sd:1.1});
g.prop('table', 13, 4, {s:1.3,color:'#5b21b6',solid:true,sw:1.8,sd:1.1});
g.prop('crate', -9, -2, {s:1.4,color:'#312e81',solid:true,sw:1.0,sd:1.0});
g.prop('crate', 9, -2, {s:1.4,color:'#312e81',solid:true,sw:1.0,sd:1.0});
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
        g.item('spellbook', x, z, { value: 10, color: '#8b5cf6' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('spellbook', x, z, { value: 10, color: '#8b5cf6' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('bat', x, z, {speed:1.75, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#4c1d95'});
    }
      g.prop('portal', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#a78bfa',name:'魔法阵'});
g.prop('table', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#6d28d9',name:'炼金台'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('拾取咒语书  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被魔法蝙蝠撞到  −6'); },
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
