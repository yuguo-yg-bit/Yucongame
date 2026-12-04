/* 玉国游戏 · 通用工具：本地最高分 / 合成音效 / 随机数 */
window.YG = (function () {
  let ctx = null;
  let soundOn = true;

  function audio() {
    if (!soundOn) return null;
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch (e) { return null; }
  }

  return {
    get sound() { return soundOn; },
    toggleSound() { soundOn = !soundOn; return soundOn; },
    /** 合成单音：freq 频率, dur 秒, type 波形, vol 音量 */
    tone(freq, dur, type, vol) {
      const ac = audio();
      if (!ac) return;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(vol == null ? .08 : vol, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + (dur || .12));
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + (dur || .12) + .02);
    },
    good() { this.tone(660, .1, 'sine', .06); setTimeout(() => this.tone(880, .14, 'sine', .05), 70); },
    bad() { this.tone(180, .3, 'sawtooth', .07); },
    click() { this.tone(420, .06, 'triangle', .04); },
    note(i) {
      const scale = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25];
      this.tone(scale[i % scale.length], .28, 'sine', .1);
    },
    best(key, value) {
      const k = 'yuconfin_' + key;
      if (value === undefined) {
        try { return Number(localStorage.getItem(k)) || 0; } catch (e) { return 0; }
      }
      if (value > this.best(key)) { try { localStorage.setItem(k, String(value)); } catch (e) {} return true; }
      return false;
    },
    randInt(n) { return Math.floor(Math.random() * n); },
    shuffle(a) {
      for (let i = a.length - 1; i > 0; i--) { const j = this.randInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    },
    fmtTime(sec) {
      const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
      return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }
  };
})();
