(function () {
  'use strict';
  var C = {"id":"sunset-dragonfly-marsh-3d","mode":"first","ground":"#2a3b27","playerColor":"#a3e635","size":20,"start":[0,15],"speed":5.5,"jump":true,"goal":16,"timeLimit":141,"camDist":5.8,"camHeight":3.6,"fogStart":28,"fogEnd":92,"ability":"double","layout":"scatter","itemModel":"balloon","itemKind":"暮光萤球","enemyModel":"jelly","enemyName":"泽中浮母","seed":91005,"colors":["#fdba74","#f9a8d4","#fde047","#c4b5fd","#86efac"],"abilityName":"双倍得分","landmarks":[["water",9.0,0.0,1.2,"#fdba74"],["mushroom",7.79,4.5,1.3199999999999998,"#f9a8d4"],["lamp",4.5,7.79,1.44,"#fde047"],["water",0.0,9.0,1.56,"#c4b5fd"],["tree",-4.5,7.79,1.2,"#86efac"],["water",-7.79,4.5,1.3199999999999998,"#fdba74"],["rock",-9.0,0.0,1.44,"#f9a8d4"],["mushroom",-7.79,-4.5,1.56,"#fde047"],["water",-4.5,-7.79,1.2,"#c4b5fd"],["flag",-0.0,-9.0,1.3199999999999998,"#86efac"],["tree",4.5,-7.79,1.44,"#fdba74"],["water",7.79,-4.5,1.56,"#f9a8d4"]]};
  var LAST = 0, COMBO = 0, FREEZE_UNTIL = 0, BASE_SPEED = C.speed;

  C.build = function (gs) {
    var seed = C.seed;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    LAST = 0; COMBO = 0; FREEZE_UNTIL = 0;
    gs.C.speed = BASE_SPEED;
    gs.doubleUntil = 0; gs.boostUntil = 0; gs.shockUntil = 0;
    var cols = C.colors, i, x, z, ang;
    C.landmarks.forEach(function (lm) {
      gs.prop(lm[0], lm[1], lm[2], { s: lm[3], color: lm[4], ry: (lm[1] * 0.13 + lm[2] * 0.07) });
    });
    var props = ["lamp", "sign", "tree", "fence", "crate", "barrel", "table", "chair", "rock", "pine", "shelf", "flag"];
    if (C.layout === 'ring') {
      for (i = 0; i < 14; i++) {
        ang = (i / 14) * Math.PI * 2;
        gs.prop(props[i % props.length], Math.cos(ang) * 17.4, Math.sin(ang) * 17.4,
          { s: 0.78 + rnd() * 0.5, color: cols[i % cols.length], ry: ang });
      }
    } else if (C.layout === 'avenue') {
      for (i = 0; i < 12; i++) {
        z = -16 + i * 3;
        for (var side = -1; side <= 1; side += 2) {
          gs.prop(props[(i + (side > 0 ? 1 : 0)) % props.length], side * (7.5 + rnd() * 2), z,
            { s: 0.75 + rnd() * 0.45, color: cols[(i + 2) % cols.length], ry: rnd() * 6.28 });
        }
      }
    } else if (C.layout === 'plaza') {
      for (i = 0; i < 16; i++) {
        ang = (i / 8) * Math.PI;
        gs.prop(props[i % props.length], Math.cos(ang) * (8 + (i % 2) * 7), Math.sin(ang) * (8 + (i % 2) * 7),
          { s: 0.7 + rnd() * 0.55, color: cols[i % cols.length], ry: ang });
      }
    } else {
      for (i = 0; i < 22; i++) {
        x = (rnd() * 2 - 1) * 17.4; z = (rnd() * 2 - 1) * 17.4;
        if (Math.hypot(x, z - 15) < 3.8 || Math.hypot(x, z) < 3.0) continue;
        gs.prop(props[i % props.length], x, z, { s: 0.68 + rnd() * 0.55, color: cols[i % cols.length], ry: rnd() * 6.28 });
      }
    }
    for (i = 0; i < 14; i++) {
      x = (rnd() * 2 - 1) * 17.5; z = (rnd() * 2 - 1) * 17.5;
      if (Math.hypot(x, z - 15) < 4.2 || Math.hypot(x, z) < 3.4 || (Math.abs(x) < 3.2 && z > 7)) continue;
      gs.prop(props[i % props.length], x, z, { s: 0.66 + rnd() * 0.55, color: cols[i % cols.length], ry: rnd() * 6.28 });
    }
    for (i = 0; i < 3; i++) {
      x = (i - 1) * 9; z = 2 + (i % 2) * 3;
      var p = gs.prop('portal', x, z, { s: 1.05, color: cols[0], interact: true, radius: 2.8, name: C.abilityName });
      p.lastT = -9999;
    }
    for (i = 0; i < C.goal; i++) {
      x = (rnd() * 2 - 1) * 17.2; z = (rnd() * 2 - 1) * 17.2;
      if (Math.hypot(x, z - 15) < 3.2 || Math.hypot(x, z) < 2.2) { i--; continue; }
      gs.item(C.itemModel, x, z, { value: 10, color: cols[0], kind: C.itemKind });
    }
    for (i = 0; i < 6; i++) {
      x = (rnd() * 2 - 1) * 16; z = (rnd() * 2 - 1) * 16;
      if (Math.hypot(x, z - 15) < 3.6 || Math.hypot(x, z) < 2.4) { i--; continue; }
      gs.item('coin', x, z, { value: 25, color: '#f4c95d', kind: '金币' });
    }
    for (i = 0; i < 7; i++) {
      x = (rnd() * 2 - 1) * 16.5; z = (rnd() * 2 - 1) * 16.5;
      if (Math.hypot(x, z - 15) < 4.8 || Math.hypot(x, z) < 3.2) { i--; continue; }
      gs.enemy(C.enemyModel, x, z, {
        speed: 1.3 + rnd() * 0.9, r: 0.74, kind: 'chase',
        bx: Math.max(-19, Math.min(19, x + (rnd() * 2 - 1) * 9)),
        bz: Math.max(-19, Math.min(19, z + (rnd() * 2 - 1) * 9)),
        color: cols[0]
      });
    }
  };

  C.onStart = function (gs) { LAST = 0; COMBO = 0; FREEZE_UNTIL = 0; gs.C.speed = BASE_SPEED; };
  C.onPickup = function (gs, it) {
    var now = performance.now();
    COMBO = (now - LAST < 3200) ? Math.min(COMBO + 1, 8) : 1;
    LAST = now;
    var mul = (gs.doubleUntil && now < gs.doubleUntil) ? 2 : 1;
    var bonus = Math.min(COMBO - 1, 5) * 3;
    var pts = (it.value + bonus) * mul;
    gs.addScore(pts);
    gs.showMsg('拾得' + (it.kind || '宝物') + ' +' + pts + (COMBO > 1 ? '（连击 x' + COMBO + '）' : ''));
  };
  C.onInteract = function (gs, o) {
    var now = performance.now();
    if (o.lastT && now - o.lastT < 8000) { gs.showMsg('能力充能中…'); return; }
    o.lastT = now;
    gs.addScore(20);
    if (C.ability === 'double') {
      gs.doubleUntil = now + 8000;
      gs.showMsg('✨ ' + o.name + ' 激活 +20，8 秒双倍得分');
    } else if (C.ability === 'boost') {
      gs.boostUntil = now + 8000; gs.C.speed = BASE_SPEED * 1.65;
      gs.showMsg('✨ ' + o.name + ' 激活 +20，8 秒疾行加速');
    } else if (C.ability === 'freeze') {
      FREEZE_UNTIL = now + 8000;
      gs.showMsg('✨ ' + o.name + ' 激活 +20，8 秒定住游荡敌人');
    } else {
      gs.shockUntil = now + 5000;
      gs.enemies.forEach(function (e) {
        var dx = e.x - gs.player.x, dz = e.z - gs.player.z, d = Math.hypot(dx, dz) || 1;
        if (d < 11) { e.x += dx / d * 5.5; e.z += dz / d * 5.5; }
      });
      gs.showMsg('✨ ' + o.name + ' 激活 +20，震退周围敌人');
    }
  };
  C.update = function (gs, dt) {
    var now = performance.now();
    if (gs.boostUntil && now > gs.boostUntil) { gs.boostUntil = 0; gs.C.speed = BASE_SPEED; }
    var frozen = !!(FREEZE_UNTIL && now < FREEZE_UNTIL);
    gs.enemies.forEach(function (e) { e.frozen = frozen; });
  };
  C.extraText = function (gs) {
    var now = performance.now();
    var tag = (gs.boostUntil && now < gs.boostUntil) ? ' · 疾行' :
      ((gs.doubleUntil && now < gs.doubleUntil) ? ' · 双倍' :
      ((FREEZE_UNTIL && now < FREEZE_UNTIL) ? ' · 定敌' :
      ((gs.shockUntil && now < gs.shockUntil) ? ' · 震荡' : '')));
    return gs.collected + '/' + C.goal + ' · 连击 x' + Math.max(1, COMBO) + tag + ' · ' + Math.max(0, Math.ceil(gs.timeLeft)) + 's';
  };
  window.__runner = new M3D.Runner(C);
})();
