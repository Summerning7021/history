// 音效：全部用浏览器即时合成，不需要音频文件
const Snd = (() => {
  let c, out, dest, on = true; try { on = localStorage.getItem('lskt-sound') !== 'off'; } catch (e) {}
  const ac = () => {
    try {
      if (!c) {
        c = new (window.AudioContext || window.webkitAudioContext)();
        if (navigator.audioSession) navigator.audioSession.type = 'playback'; // iPhone 静音键也能听到
        const k = c.createDynamicsCompressor(); k.threshold.value = -16; k.knee.value = 6; k.ratio.value = 12; k.attack.value = .003; k.release.value = .15;
        out = c.createGain(); out.gain.value = 2.1; const m = c.createGain(); m.gain.value = 1.6; out.connect(k).connect(m).connect(c.destination); api.out = m;
      }
      if (c.state !== 'running') c.resume();
    } catch (e) {}
    return c;
  };
  const tone = (f, t, d, v = .16, type = 'sine', f2, to) => { const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), n = a.currentTime + t + .01; o.type = type; o.frequency.setValueAtTime(f, n); if (f2) o.frequency.exponentialRampToValueAtTime(f2, n + d); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .008); g.gain.exponentialRampToValueAtTime(.0006, n + d); o.connect(g).connect(to || dest || out); o.start(n); o.stop(n + d + .05); };
  let nb; const noise = a => { if (!nb) { nb = a.createBuffer(1, a.sampleRate * 3, a.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } return nb; };
  const hiss = (t, d, v, f, f2, q = .8, to) => { const a = ac(); if (!a) return; const n = a.currentTime + t + .01, s = a.createBufferSource(), l = a.createBiquadFilter(), g = a.createGain(); s.buffer = noise(a); s.loop = true; l.type = 'bandpass'; l.Q.value = q; l.frequency.setValueAtTime(f, n); l.frequency.exponentialRampToValueAtTime(f2, n + d); g.gain.setValueAtTime(.0006, n); g.gain.linearRampToValueAtTime(v, n + d * .25); g.gain.exponentialRampToValueAtTime(.0006, n + d); s.connect(l).connect(g).connect(to || dest || out); s.start(n, Math.random() * 2); s.stop(n + d + .05); };
  const S = {
    page: () => { hiss(0, .3, .5, 900, 3600); hiss(.16, .16, .3, 3000, 1500); }, tap: () => tone(620, 0, .1, .2, 'triangle', 330),
    good: () => [523, 659, 784].forEach((f, i) => tone(f, i * .09, .5, .18, 'triangle')), bad: () => { tone(220, 0, .16, .22, 'triangle', 170); tone(180, .15, .24, .22, 'triangle', 130); },
    card: () => { hiss(0, .2, .3, 1600, 4200); tone(784, .1, .4, .15, 'triangle'); tone(1175, .2, .6, .15, 'triangle'); }, tick: () => { tone(1500, 0, .04, .1, 'square'); tone(1000, .3, .04, .09, 'square'); tone(1500, .6, .04, .1, 'square'); tone(1000, .9, .04, .09, 'square'); },
    splash: () => { hiss(0, .7, .6, 2400, 400); tone(300, .02, .25, .16, 'sine', 90); }, sail: () => hiss(0, 1.8, .5, 300, 900, .5), drum: () => [0, .28, .42].forEach(t => { tone(150, t, .3, .4, 'sine', 60); hiss(t, .06, .3, 500, 200); }),
    dig: () => [0, .16].forEach(t => hiss(t, .13, .55, 700, 300)), stamp: () => { tone(150, 0, .2, .4, 'sine', 60); hiss(0, .1, .5, 500, 200); [523, 659, 784, 1046].forEach((f, i) => tone(f, .28 + i * .1, .7, .16, 'triangle')); },
    kick: () => { tone(700, 0, .12, .25, 'triangle', 180); hiss(.02, .1, .4, 1200, 500); }, climb: () => { tone(230, 0, .08, .2, 'triangle', 140); hiss(.02, .07, .25, 900, 500); }, whirl: () => { tone(220, 0, 1.1, .13, 'triangle', 900); tone(330, .1, 1.1, .08, 'triangle', 1350); S.tick(); },
    // 动作自带的声音
    hop: () => tone(300, 0, .16, .17, 'sine', 640), pop: () => tone(420, 0, .09, .2, 'sine', 900), whoosh: () => hiss(0, .5, .45, 500, 2400, .7), shine: () => [1568, 2093, 2637].forEach((f, i) => tone(f, i * .07, .5, .09)),
    cheer: () => [660, 880, 1100].forEach((f, i) => tone(f, i * .08, .2, .13, 'triangle', f * 1.12)), rattle: () => [0, .07, .14, .21, .28].forEach(t => hiss(t, .06, .4, 1300, 700)), low: () => { tone(98, 0, 1.2, .3, 'triangle', 73); hiss(0, 1.1, .3, 220, 110); },
    step: ms => { for (let t = 0; t < Math.min(ms, 2600) / 1000; t += .24) hiss(t, .07, .32, t / .24 % 2 < 1 ? 420 : 340, 200); }
  };
  // 每种声音的音量，用测量结果拉平，听起来差不多大声
  const VOL = {page: 0.158, tap: 0.275, good: 0.184, bad: .55, card: 0.191, tick: 0.403, splash: 0.111, sail: 0.16, drum: 0.32, dig: 0.364, stamp: 0.171, kick: 0.239, climb: 0.502, whirl: 0.332, hop: 0.335, pop: 0.272, whoosh: 0.165, shine: 0.14, cheer: 0.237, rattle: 0.295, low: 0.25, step: 0.716, talk: 0.42, '~sea': 0.106, '~storm': 0.133, '~crowd': 0.16, '~bird': 0.19, '~night': 0.28};
  let busy = 0;
  // 几种声音同时响，后面的自动小一点
  const group = (v, f) => { const a = ac(); if (!a) return; const now = a.currentTime, g = a.createGain(); g.gain.value = v * (now - busy < .35 ? .55 : 1); busy = now; g.connect(out); dest = g; try { f(); } finally { dest = null; } setTimeout(() => g.disconnect(), 4000); };
  // 说话声：只响一个短音，每个角色音高不同
  const PITCH = { ningxia: 430, abing: 350, hehe: 620, granny: 300, narr: 0 };
  const talk = k => { if (!on || PITCH[k] === 0) return; let p = PITCH[k]; if (!p) { let h = 0; for (const x of k) h = (h * 31 + x.charCodeAt(0)) % 97; p = 170 + h * 1.9; } group(VOL.talk || 1, () => tone(p, .1, .13, p < 300 ? .19 : .13, 'triangle', p * 1.06)); };
  // 环境声：海浪、鸟叫、虫鸣、人群
  const AMB = {}; const amb = (n, l) => l.split(' ').forEach(b => { AMB[b] = n; });
  amb('sea', 'sea seamap harbour port beachland map undersea village attack temasik cave'); amb('storm', 'storm iceage'); amb('bird', 'forest garden estate bigtree oldyard kinabalu plots folk pavilion longhousebg schoolyard warm thaw neovillage muar sening town oldschool mosquebg dig mine tinpond palembang'); amb('night', 'nightsea camp cavehome'); amb('crowd', 'stadium track padang padangnight arena assembly open');
  let cur, bus, tm, src;
  const quiet = () => { clearInterval(tm); if (bus && c) { const b = bus, s = src; b.gain.cancelScheduledValues(c.currentTime); b.gain.setTargetAtTime(0, c.currentTime, .25); setTimeout(() => { try { s && s.stop(); } catch (e) {} b.disconnect(); }, 1200); } bus = src = null; };
  const bed = (f, v, q, wob, rate) => { const l = c.createBiquadFilter(), g = c.createGain(), o = c.createOscillator(), w = c.createGain(); src = c.createBufferSource(); src.buffer = noise(c); src.loop = true; l.type = 'bandpass'; l.frequency.value = f; l.Q.value = q; g.gain.value = v; o.frequency.value = rate; w.gain.value = wob; o.connect(w).connect(g.gain); src.connect(l).connect(g).connect(bus); o.start(); src.start(); const s = src, st = s.stop.bind(s); s.stop = () => { st(); o.stop(); }; };
  const start = () => {
    quiet(); if (!on || !cur || !c || c.state !== 'running' || document.hidden) return;
    bus = c.createGain(); bus.gain.value = 0; bus.gain.setTargetAtTime(VOL['~' + cur] || 1, c.currentTime, 1.2); bus.connect(out); const b = bus, every = (ms, f) => { f(); tm = setInterval(() => { if (bus === b) f(); }, ms); };
    if (cur === 'sea') bed(520, .11, .5, .075, .13);
    if (cur === 'storm') bed(380, .16, .6, .1, .22);
    if (cur === 'crowd') bed(760, .075, .6, .025, .7);
    if (cur === 'bird') { bed(900, .012, .4, .006, .1); every(3400, () => { const p = 2300 + Math.random() * 1100, k = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < k; i++) tone(p, .4 + i * .17, .12, .045, 'sine', p * (i % 2 ? .8 : 1.25), b); }); }
    if (cur === 'night') { bed(300, .02, .5, .01, .1); every(1500, () => { for (let i = 0; i < 6; i++) tone(4100, i * .055, .04, .028, 'sine', 0, b); }); }
  };
  const last = {};
  const api = {
    play(n, x) { if (!on || !S[n]) return; const t = performance.now(); if (t - (last[n] || 0) < 90) return; last[n] = t; group(VOL[n] || 1, () => S[n](x)); }, talk, VOL, names: () => Object.keys(S),
    scene(bg) { const n = AMB[bg]; if (n === cur && bus) return; cur = n; start(); }, hush() { cur = null; quiet(); },
    get on() { return on; }, toggle() { on = !on; try { localStorage.setItem('lskt-sound', on ? 'on' : 'off'); } catch (e) {} on ? (ac(), start(), api.play('good')) : quiet(); return on; },
    get state() { return c && c.state; }
  };
  // 浏览器规定：第一次点击以后才可以出声
  const wake = () => { if (!on || c && c.state === 'running') return; const a = ac(); if (a && cur && !bus) a.resume().then(() => { if (!bus) start(); }).catch(() => {}); };
  ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach(e => addEventListener(e, wake, true));
  document.addEventListener('visibilitychange', () => document.hidden ? quiet() : start());
  return api;
})();
// 朗读：用装置自带的华语声音，没有就不显示按钮
const Voice = (() => {
  let on = false, v; const sy = window.speechSynthesis;
  const find = () => { v = sy && sy.getVoices().find(x => /^zh[-_](CN|SG|Hans)/i.test(x.lang)) || (sy && sy.getVoices().find(x => /^zh/i.test(x.lang))); document.documentElement.classList.toggle('has-voice', !!v); };
  if (sy) { find(); sy.addEventListener && sy.addEventListener('voiceschanged', find); }
  return { say(t, kid) { if (!on || !v) return; sy.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/\([A-Za-z' ]+\)/g, '')); u.voice = v; u.lang = v.lang; u.rate = .9; u.pitch = kid ? 1.3 : 1; sy.speak(u); }, stop() { sy && sy.cancel(); }, toggle() { on = !on; if (!on) this.stop(); return on; }, get on() { return on; } };
})();
