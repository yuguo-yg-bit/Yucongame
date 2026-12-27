(function () {
  'use strict';
  var ID = 'night-safari-3d';
  var M = M3D.models;
  M.owl=function(r,o){var c=o.color||'#a16207';r.draw('sphere',{pos:[0,0.95,0],scl:[0.78,0.95,0.72],color:c});r.draw('sphere',{pos:[0,1.2,0],scl:[0.66,0.6,0.62],color:'#d6d3d1'});r.draw('sphere',{pos:[-0.2,1.24,-0.28],scl:[0.24,0.24,0.12],color:'#fde68a',emis:.55});r.draw('sphere',{pos:[0.2,1.24,-0.28],scl:[0.24,0.24,0.12],color:'#fde68a',emis:.55});r.draw('cone',{pos:[0,1.12,-0.36],scl:[0.12,0.2,0.12],rx:-Math.PI/2,color:'#f97316'});r.draw('box',{pos:[-0.42,1.0,0],scl:[0.5,0.14,0.5],color:'#78350f'});r.draw('box',{pos:[0.42,1.0,0],scl:[0.5,0.14,0.5],color:'#78350f'});};
M.hangLantern=function(r,o){r.draw('cyl',{pos:[0,0.28,0],scl:[0.36,0.16,0.36],color:'#f59e0b'});r.draw('sphere',{pos:[0,0.7,0],scl:[0.56,0.68,0.56],color:o.color||'#fde68a',emis:.55});r.draw('cyl',{pos:[0,1.12,0],scl:[0.3,0.1,0.3],color:'#b45309'});};
  var C = {
    id: ID,
    mode: 'first',
    ground: '#12261c',
    playerColor: '#fde68a',
    playerModel: 'character',
    size: 20,
    start: [0, 13],
    startYaw: 0,
    speed: 5.1,
    jump: true,
    goal: 16,
    timeLimit: 165,
    camDist: 5.6,
    camHeight: 3.5,
    fov: 66,
    fogStart: 20,
    fogEnd: 74,
    build: function (g) {
      var seed = 21020;
      function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
      var i, x, z;
      var DECO = ["tree", "pine", "crate", "lamp", "rock"];
      var DECOC = ["#166534", "#14532d", "#5c4028", "#fbbf24", "#475569"];
      for (i = 0; i < 26; i++) {
        x = (rnd()*2-1)*18.5; z = (rnd()*2-1)*18.5;
        if (Math.hypot(x, z-13) < 3.4) continue;
        g.prop(DECO[i % DECO.length], x, z, { s: 0.8 + rnd()*0.6, color: DECOC[i % DECOC.length] });
      }
      for (var fi=0; fi<4; fi++) { var fx2 = [-15, 15, -15, 15][fi]; var fz2 = [-9, -9, 4, 4][fi]; for (var fj=0; fj<4; fj++) { g.prop('fence', fx2, fz2 + fj*2.2, {s:1.2, color:'#3f6212', solid:true, sw:2.1, sd:0.3}); } }
g.prop('crate', -9, -2, {s:1.4,color:'#5c4028',solid:true,sw:1.0,sd:1.0});
g.prop('crate', 9, -2, {s:1.4,color:'#5c4028',solid:true,sw:1.0,sd:1.0});
g.prop('rock', -13, -14, {s:1.5,color:'#475569',solid:true,sw:1.1,sd:1.0});
g.prop('rock', 13, -14, {s:1.5,color:'#475569',solid:true,sw:1.1,sd:1.0});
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
        g.item('hangLantern', x, z, { value: 10, color: '#fde68a' });
        cnt++;
      }
      var guard3 = 0;
      while (cnt < 16 && guard3++ < 300) {
        x = (rnd()*2-1)*16.5; z = (rnd()*2-1)*16.5;
        if (Math.hypot(x, z-13) < 3) continue;
        g.item('hangLantern', x, z, { value: 10, color: '#fde68a' });
        cnt++;
      }
      for (i=0;i<6;i++){
      var guard2=0; do { x=(rnd()*2-1)*16.5; z=(rnd()*2-1)*16.5; guard2++; } while (Math.hypot(x,z-13)<4.8 && guard2<40);
      g.enemy('owl', x, z, {speed:1.55, r:0.72, kind: i%2?'chase':'patrol', bx:x+6, bz:z+4, color:'#a16207'});
    }
      g.prop('sign', -8, 9, {s:1.1,interact:true,radius:2.9,color:'#15803d',name:'夜游导览牌'});
g.prop('crate', 8, 9, {s:1.1,interact:true,radius:2.9,color:'#a16207',name:'饲料箱'});
    },
    onPickup: function (g, it) {
      var now = performance.now();
      if (g._lastPick && now - g._lastPick < 6000) g._combo = (g._combo || 0) + 1; else g._combo = 0;
      g._lastPick = now;
      var bonus = Math.min(5, g._combo) * 2;
      g.addScore(it.value + bonus);
      g.showMsg('点亮夜巡提灯  +' + (it.value + bonus) + (bonus ? '　连击 x' + (g._combo + 1) : ''));
    },
    onHit: function (g, e) { g.addScore(-6); g.showMsg('被夜枭撞到  −6'); },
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
