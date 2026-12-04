(function () {
  const cv = document.getElementById('gameCanvas');
  const ctx = cv.getContext('2d');
  const SIZE = 20, CELL = 22, W = SIZE * CELL, H = SIZE * CELL;
  const scoreEl = document.getElementById('score'), bestEl = document.getElementById('best'), lenEl = document.getElementById('len');
  const overlay = document.getElementById('overlay'), ovTitle = document.getElementById('ovTitle'), ovText = document.getElementById('ovText');
  const startBtn = document.getElementById('startBtn'), pauseBtn = document.getElementById('pauseBtn');

  let snake, dir, queue, food, score, eaten, state, acc, last, specialTimer;

  function reset() {
    snake = [{ x: 9, y: 10 }, { x: 8, y: 10 }, { x: 7, y: 10 }];
    dir = { x: 1, y: 0 }; queue = []; score = 0; eaten = 0; acc = 0; specialTimer = 0;
    state = 'ready'; placeFood(); updateHud(); draw();
  }

  function placeFood(forceNormal) {
    let p;
    do { p = { x: YG.randInt(SIZE), y: YG.randInt(SIZE) }; }
    while (snake.some(s => s.x === p.x && s.y === p.y));
    food = { x: p.x, y: p.y, special: !forceNormal && eaten > 0 && eaten % 5 === 0 };
    specialTimer = food.special ? 7 : 0;
  }

  function updateHud() {
    scoreEl.textContent = score; lenEl.textContent = snake.length; bestEl.textContent = YG.best('snake');
  }

  function interval() { return Math.max(65, 155 - Math.floor(eaten) * 3.5); }

  function turn(d) {
    if (state !== 'playing') return;
    const lastDir = queue.length ? queue[queue.length - 1] : dir;
    if (d.x === -lastDir.x && d.y === -lastDir.y) return;
    if (queue.length < 3) queue.push(d);
  }

  function step() {
    if (queue.length) dir = queue.shift();
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (head.x < 0 || head.x >= SIZE || head.y < 0 || head.y >= SIZE) return die();
    if (snake.some((s, i) => i < snake.length - (food && head.x === food.x && head.y === food.y ? 0 : 1) && s.x === head.x && s.y === head.y)) return die();

    snake.unshift(head);
    if (food && head.x === food.x && head.y === food.y) {
      score += food.special ? 50 : 10; eaten++;
      YG.note(food.special ? 7 : eaten % 8);
      if (food.special) specialTimer = 0;
      placeFood();
    } else snake.pop();
    updateHud();
  }

  function die() {
    state = 'over'; YG.bad();
    const record = YG.best('snake', score);
    ovTitle.textContent = '游戏结束';
    ovText.textContent = '得分 ' + score + '，长度 ' + snake.length + (record ? ' 🎉 新纪录！' : '') + '。再来一局？';
    startBtn.textContent = '再玩一次';
    overlay.classList.remove('hidden'); updateHud();
  }

  function draw() {
    ctx.fillStyle = '#080a07'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(244,201,93,.055)'; ctx.lineWidth = 1;
    for (let i = 1; i < SIZE; i++) {
      ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(W, i * CELL); ctx.stroke();
    }
    if (food) {
      const fx = food.x * CELL + CELL / 2, fy = food.y * CELL + CELL / 2;
      if (food.special) {
        const pulse = .75 + .25 * Math.sin(Date.now() / 130);
        ctx.fillStyle = 'rgba(244,201,93,' + (.18 * pulse) + ')';
        ctx.beginPath(); ctx.arc(fx, fy, CELL * .9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f4c95d';
        ctx.beginPath(); ctx.arc(fx, fy, CELL * .42, 0, Math.PI * 2); ctx.fill();
        if (specialTimer < 2) { ctx.fillStyle = '#e2392e'; ctx.beginPath(); ctx.arc(fx, fy, CELL * .5, 0, Math.PI * 2); ctx.fill(); }
      } else {
        ctx.fillStyle = '#e2392e'; ctx.beginPath(); ctx.arc(fx, fy, CELL * .38, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ff9d7e'; ctx.beginPath(); ctx.arc(fx - 3, fy - 3, CELL * .12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#4ade80';
        ctx.beginPath(); ctx.ellipse(fx + 6, fy - 9, 5, 2.5, -.7, 0, Math.PI * 2); ctx.fill();
      }
    }
    snake.forEach((s, i) => {
      const x = s.x * CELL, y = s.y * CELL;
      const g = ctx.createLinearGradient(x, y, x + CELL, y + CELL);
      if (i === 0) { g.addColorStop(0, '#fff3bd'); g.addColorStop(1, '#d4a017'); }
      else { g.addColorStop(0, '#f4c95d'); g.addColorStop(1, '#8a6512'); }
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.roundRect(x + 1.5, y + 1.5, CELL - 3, CELL - 3, 5); ctx.fill();
      if (i === 0) {
        ctx.fillStyle = '#201704';
        const ox = dir.x !== 0 ? (dir.x > 0 ? 3 : -3) : 0;
        const oy = dir.y !== 0 ? (dir.y > 0 ? 3 : -3) : 0;
        ctx.beginPath(); ctx.arc(x + CELL / 2 + ox + (dir.x !== 0 ? 0 : -5), y + CELL / 2 + oy + (dir.y !== 0 ? 0 : -5), 1.7, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(x + CELL / 2 + ox + (dir.x !== 0 ? 0 : 5), y + CELL / 2 + oy + (dir.y !== 0 ? 0 : 5), 1.7, 0, 7); ctx.fill();
      }
    });
  }

  function loop(ts) {
    requestAnimationFrame(loop);
    if (state !== 'playing') { last = ts; return; }
    const dt = Math.min(.1, (ts - last) / 1000 || 0); last = ts;
    acc += dt * 1000;
    if (specialTimer > 0) {
      specialTimer -= dt;
      if (specialTimer <= 0 && food && food.special) placeFood(true);
    }
    while (acc >= interval()) { acc -= interval(); step(); if (state !== 'playing') break; }
    draw();
  }

  function start() {
    reset(); state = 'playing'; last = performance.now();
    overlay.classList.add('hidden'); startBtn.textContent = '开始游戏';
  }

  startBtn.addEventListener('click', start);
  document.getElementById('newBtn').addEventListener('click', start);
  pauseBtn.addEventListener('click', () => {
    if (state === 'playing') { state = 'paused'; pauseBtn.textContent = '▶ 继续'; ovTitle.textContent = '已暂停'; ovText.textContent = '点击继续回到游戏。'; startBtn.textContent = '继续游戏'; overlay.classList.remove('hidden'); }
    else if (state === 'paused') { state = 'playing'; last = performance.now(); pauseBtn.textContent = '⏸ 暂停'; overlay.classList.add('hidden'); }
  });
  document.getElementById('soundBtn').addEventListener('click', function () {
    const on = YG.toggleSound(); this.textContent = on ? '🔊 音效' : '🔇 静音';
  });

  const keys = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' };
  const dirs = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
  document.addEventListener('keydown', e => {
    const k = keys[e.key] || keys[e.key.toLowerCase()];
    if (k) { e.preventDefault(); turn(dirs[k]); }
    if (e.key === ' ' && (state === 'ready' || state === 'over')) { e.preventDefault(); start(); }
  });
  document.querySelectorAll('.dpad').forEach(b => b.addEventListener('click', () => turn(dirs[b.dataset.dir])));
  let sx = 0, sy = 0;
  cv.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  cv.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    turn(Math.abs(dx) > Math.abs(dy) ? dirs[dx > 0 ? 'right' : 'left'] : dirs[dy > 0 ? 'down' : 'up']);
  }, { passive: true });

  reset(); requestAnimationFrame(loop);
})();
