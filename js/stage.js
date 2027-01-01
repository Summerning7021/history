// 舞台：一格一格演出单元脚本
const CAST = {
  ningxia: '宁夏', abing: '阿冰', hehe: '禾禾', parames: '拜里米苏拉', follower: '随从', follower2: '随从', temagi: '德马基', siamking: '暹罗国王', chief: '斯宁乌绒代表',
  villager: '村民', arab: '阿拉伯商人', india: '印度商人', pires: '多默·皮列士', grandpa: '爷爷'
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rich = s => esc(s).replace(/\*(.+?)\*/g, '<b>$1</b>').replace(/\(([A-Za-z][A-Za-z' ]+)\)/g, '<i lang="ms">$1</i>');
const bust = k => { if (typeof VB !== 'undefined' && VB[k]) return `<svg viewBox="${VB[k]}" aria-hidden="true">${draw(k)}</svg>`; const t = /hehe|white/.test(k) ? 0 : TALLMAP[k] ?? TALL; return `<svg viewBox="${/hehe|white/.test(k) ? '-32 -132 104 92' : `-78 ${-216 - t} 156 144`}" aria-hidden="true">${draw(k)}</svg>`; };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const NS = 'http://www.w3.org/2000/svg';
const shuffle = (a, s = 5) => { const r = rng(s), b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[b[i], b[j]] = [b[j], b[i]]; } return b; };

class Stage {
  constructor(root, unit, done) {
    this.u = unit; this.done = done; this.i = -1; this.gen = 0; this.live = new Set(); this.jobs = new Set(); this.got = new Set();
    root.innerHTML = `<div class="stage"><svg viewBox="0 0 960 540" role="img" aria-label="${esc(unit.title)}的动画画面">${DEFS}<g class="world"><g class="bg"></g><g class="act"></g><g class="fx"></g></g></svg><div class="veil"></div><div class="where"></div></div>
      <div class="panel" aria-live="polite"></div>
      <div class="ctl"><button class="b prev" type="button">上一格</button><div class="bar"><i></i></div><button class="b next main" type="button">下一格</button></div>
      <div class="tray" aria-label="线索卡"></div>`;
    const q = s => root.querySelector(s);
    Object.assign(this, { root, world: q('.world'), bgE: q('.bg'), actE: q('.act'), fxE: q('.fx'), panel: q('.panel'), veil: q('.veil'), where: q('.where'), prev: q('.prev'), next: q('.next'), fill: q('.bar i'), tray: q('.tray') });
    this.prev.onclick = () => { Snd.play('tap'); this.go(this.i - 1); };
    this.next.onclick = () => { if (this.i + 1 >= unit.beats.length) return this.done(); this.go(this.i + 1); };
    this.drawTray(); this.go(0);
  }
  stop() { this.gen++; Voice.stop(); Snd.hush(); }
  // ---- 演员 ----
  put(id, k, x, y, s = 1, f = 1) { this.rm(id); const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'actor'); g.innerHTML = `<g class="in">${draw(k)}</g>`; this.actE.append(g); this.A[id] = { g, k, x, y, s, f }; this.at(this.A[id]); return g; }
  at(a) { a.g.setAttribute('transform', `translate(${N(a.x)} ${N(a.y)}) rotate(${N(a.r || 0)}) scale(${a.f * a.s} ${a.s})`); }
  rm(id) { if (this.A[id]) { this.A[id].g.remove(); delete this.A[id]; } }
  tween(ms, fn, inst) { const gen = this.gen; if (!inst && !calm) { const g = fn; this.live.add(g); return this.tw(ms, g, gen).then(() => this.live.delete(g)); } if (inst || calm) { fn(1); return Promise.resolve(); } }
  tw(ms, fn, gen) { return new Promise(r => { const t0 = performance.now(); const f = t => { if (gen !== this.gen) return r(); const k = Math.min(1, Math.max(0, (t - t0) / ms)); fn(k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2, k); k < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }); }
  // 提早按“下一格”时，把还没演完的动作一次做完
  flush() { this.gen++; const t = [...this.live], j = [...this.jobs]; this.live.clear(); this.jobs.clear(); t.forEach(f => f(1)); j.forEach(r => this.run(r, true)); }
  // 动作自带的声音
  noise(c, id, v, a) { const p = c === 'hop' ? 'hop' : c === 'put' ? 'pop' : c === 'arc' ? 'whoosh' : c === 'fx' ? (id === 'splash' ? 'splash' : 'shine') : c === 'pose' && v[0] === 'cheer' ? 'cheer' : c === 'cls' && v[0] === 'shake' && v[1] !== 0 ? 'rattle' : c === 'dark' && id > .15 ? 'low' : c === 'move' && a ? (PEOPLE.has(a.k) ? 'step' : 'whoosh') : ''; if (p) Snd.play(p, v[2] || 1200); }
  async run(ops, inst) {
    const gen = this.gen, rest = (ops || []).slice(); if (!inst) this.jobs.add(rest);
    while (rest.length) {
      if (gen !== this.gen) return;
      const o = rest.shift();
      const [c, id, ...v] = o, a = this.A[id]; if (!inst) this.noise(c, id, v, a);
      if (c === 'wait') { if (!inst) await new Promise(r => setTimeout(r, calm ? 0 : id)); }
      else if (c === 'put') this.put(id, ...v);
      else if (c === 'rm') this.rm(id);
      else if (c === 'pose') { a.g.classList.remove(...[...a.g.classList].filter(x => x.startsWith('p-'))); if (v[0]) a.g.classList.add('p-' + v[0]); }
      else if (c === 'flip') { a.f = v[0]; this.at(a); }
      else if (c === 'snd') { if (!inst) Snd.play(id); }
      else if (c === 'dark') this.veil.style.opacity = id;
      else if (c === 'hop') { if (!inst) { a.g.classList.remove('hop'); a.g.getBoundingClientRect(); a.g.classList.add('hop'); } }
      else if (c === 'cam') { const [x0, y0, z, ms] = [id, ...v], x = Math.max(480 / z, Math.min(960 - 480 / z, x0)), y = Math.max(270 / z, Math.min(540 - 270 / z, y0)), p = this.cam || [480, 270, 1]; this.cam = [x, y, z]; this.tween(ms || 900, k => { const m = p.map((b, i) => b + (this.cam[i] - b) * k); this.world.setAttribute('transform', `translate(480 270) scale(${m[2].toFixed(3)}) translate(${N(-m[0])} ${N(-m[1])})`); }, inst); }
      else if (c === 'move') { const [x, y, ms = 1200, how] = v, x0 = a.x, y0 = a.y; if (PEOPLE.has(a.k) && !STILL.has(a.k) && !inst && how !== 'still') a.g.classList.add('walk'); if (how !== 'keep' && how !== 'still' && PEOPLE.has(a.k) && Math.abs(x - x0) > 8) a.f = x > x0 ? 1 : -1; this.tween(ms, (e, k) => { a.x = x0 + (x - x0) * (k ?? e); a.y = y0 + (y - y0) * (k ?? e); this.at(a); }, inst).then(() => a.g.classList.remove('walk')); }
      else if (c === 'arc') { const [x, y, h, ms = 800, spin = 0] = v, x0 = a.x, y0 = a.y; this.tween(ms, (e, k = 1) => { a.x = x0 + (x - x0) * k; a.y = y0 + (y - y0) * k - h * 4 * k * (1 - k); a.r = spin * k; this.at(a); }, inst); }
      else if (c === 'size') { const s0 = a.s; this.tween(v[1] || 800, k => { a.s = s0 + (v[0] - s0) * k; this.at(a); }, inst); }
      else if (c === 'fx') { if (!inst) { const g = document.createElementNS(NS, 'g'); g.setAttribute('transform', `translate(${v[0]} ${v[1]}) scale(${v[2] || 1})`); g.innerHTML = draw(id); g.setAttribute('class', 'burst'); this.fxE.append(g); setTimeout(() => g.remove(), 1100); } }
      else if (c === 'cls') a.g.classList.toggle(v[0], v[1] !== 0);
      else if (c === 'svg') { const g = document.createElementNS(NS, 'g'); g.innerHTML = id; g.setAttribute('class', inst ? '' : 'fadein'); this.fxE.append(g); }
    }
    this.jobs.delete(rest);
  }
  scene(b) { this.A = {}; this.actE.innerHTML = this.fxE.innerHTML = ''; this.cam = null; this.world.removeAttribute('transform'); this.veil.style.opacity = 0; this.bgE.innerHTML = BG[b.bg](); this.where.textContent = b.where || ''; this.where.hidden = !b.where; for (const id in b.on || {}) { const v = b.on[id]; typeof v[0] === 'string' ? this.put(id, ...v) : this.put(id, id, ...v); } for (const id in b.cls || {}) this.A[id].g.classList.add(b.cls[id]); }
  // ---- 换格 ----
  go(n) {
    const B = this.u.beats; if (n < 0 || n >= B.length) return;
    const back = n !== this.i + 1, b = B[n]; if (back) { this.gen++; this.live.clear(); this.jobs.clear(); } else this.flush();
    if (back) { let s = n; while (!B[s].bg) s--; for (let j = s; j < n; j++) { if (B[j].bg) this.scene(B[j]); this.run(B[j].do, true); this.run(B[j].after, true); } }
    for (const k in this.A || {}) this.A[k].g.classList.remove('talk', 'hop', 'walk');
    if (b.bg) { if (!back && n) Snd.play('page'); this.scene(b); if (!back && !calm) { this.root.firstElementChild.classList.remove('turn'); void this.root.offsetWidth; this.root.firstElementChild.classList.add('turn'); } }
    if (!b.bg && !back && !(b.who && b.t)) Snd.play('tap'); { let s = n; while (!B[s].bg) s--; Snd.scene(B[s].bg); }
    this.i = n; this.run(b.do, false);
    if (b.who && this.A[b.who]) this.A[b.who].g.classList.add('talk');
    clearTimeout(this.tk); this.tk = setTimeout(() => { for (const k in this.A) this.A[k].g.classList.remove('talk'); }, 500 + (b.t || '').length * 130);
    this.prev.disabled = n === 0; this.next.textContent = n === B.length - 1 ? '看课本重点' : '下一格'; this.fill.style.width = (n + 1) / B.length * 100 + '%';
    const wk = b.who && !CAST[b.who] && this.A[b.who] ? this.A[b.who].k : b.who; const say = b.t ? `<div class="say ${b.who ? 'w-' + b.who : 'narr'}">${b.who ? `<span class="face">${bust(wk)}</span>` : ''}<div>${b.who ? `<strong>${CAST[wk]}</strong>` : ''}<p>${rich(b.t)}</p></div></div>` : '';
    this.panel.innerHTML = say; if (b.who && b.t && !Voice.on) Snd.talk(wk); Voice.say((b.t || '').replace(/\*/g, ''), /ningxia|abing|hehe/.test(b.who));
    this.next.disabled = false;
    if (b.act) { this.next.disabled = !this.ok(n); const d = document.createElement('div'); d.className = 'task'; this.panel.append(d); ACTS[b.act.type](this, d, b.act, () => this.win(n, d)); this.see(); }
    if (b.card) this.give(b.card);
    if (window.onBeat) window.onBeat(n);
  }
  see() { requestAnimationFrame(() => { const r = this.next.parentElement.getBoundingClientRect(); if (r.bottom > innerHeight) scrollBy({ top: r.bottom - innerHeight + 10, behavior: calm ? 'auto' : 'smooth' }); }); }
  ok(n) { return this.passed && this.passed.has(n); }
  win(n, d) { if (n !== this.i) return; (this.passed = this.passed || new Set()).add(n); const b = this.u.beats[n]; Snd.play('good'); this.next.disabled = false; this.next.focus({ preventScroll: true }); if (b.act.end) { const p = document.createElement('p'); p.className = 'end'; p.innerHTML = rich(b.act.end); d.append(p); } this.run(b.after); this.see(); if (b.act.card) this.give(b.act.card); }
  give(id) { if (this.got.has(id)) return; this.got.add(id); Snd.play('card'); this.drawTray(id); }
  drawTray(fresh) {
    this.tray.innerHTML = `<span class="tl">线索卡 ${this.got.size}/${Object.keys(this.u.cards).length}</span>` + Object.entries(this.u.cards).map(([k, c]) => this.got.has(k) ? `<button type="button" class="clue ${k === fresh ? 'new' : ''}" data-k="${k}">${esc(c.n)}</button>` : `<span class="clue off">？</span>`).join('');
    this.tray.querySelectorAll('button').forEach(e => e.onclick = () => { Snd.play('page'); showCard(this.u.cards[e.dataset.k]); });
  }
}
function showCard(c) {
  const d = document.getElementById('dlg'); d.innerHTML = `<div class="note"><svg viewBox="-70 -110 140 124" aria-hidden="true">${DEFS}${draw(c.k)}</svg><h3>${esc(c.n)}</h3>${c.t.map(x => `<p>${rich(x)}</p>`).join('')}<small>课本第 ${c.p} 页</small><button class="b main" type="button">收好</button><small class="lic">免费分享，禁止商用</small></div>`;
  d.querySelector('button').onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); }; d.showModal();
}

/* ---------- 任务 ---------- */
const btn = (t, c = '') => { const b = document.createElement('button'); b.type = 'button'; b.className = 'o ' + c; b.innerHTML = rich(t); return b; };
const ask = (d, q) => { d.innerHTML = `<h4>${rich(q)}</h4><div class="os"></div><p class="fb" role="status"></p>`; return [d.querySelector('.os'), d.querySelector('.fb')]; };
const nope = (b, fb, t) => { Snd.play('bad'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); fb.innerHTML = rich(t || '再想一想。'); };
const ACTS = {
  pick(S, d, a, win) { const [os, fb] = ask(d, a.q); let left = a.opts.filter(o => o[1]).length; shuffle(a.opts, a.q.length).forEach(([t, ok, why]) => { const b = btn(t); os.append(b); b.onclick = () => { if (b.classList.contains('yes') || !left) return; if (!ok) return nope(b, fb, why); b.classList.add('yes'); Snd.play('tap'); fb.innerHTML = rich(why || ''); if (!--left) win(); }; }); },
  order(S, d, a, win) { const [os, fb] = ask(d, a.q); d.classList.add('ord'); let n = 0; const ol = document.createElement('ol'); ol.innerHTML = a.items.map((_, i) => `<li>${a.slots ? a.slots[i] : i + 1}</li>`).join(''); d.insertBefore(ol, os); shuffle(a.items.map((t, i) => [t, i]), a.items.length + a.q.length).forEach(([t, i]) => { const b = btn(t); os.append(b); b.onclick = () => { if (i !== n) return nope(b, fb, a.no || '还没轮到它。想想哪一个比它早？'); Snd.play('tap'); const li = ol.children[n++]; li.classList.add('in'); li.innerHTML = `<em>${a.slots ? a.slots[i] : i + 1}</em>${rich(t)}`; b.remove(); fb.textContent = ''; if (n === a.items.length) win(); }; }); },
  match(S, d, a, win) { const [os, fb] = ask(d, a.q); os.classList.add('mt'); const L = document.createElement('div'), R = document.createElement('div'); os.append(L, R); let cur, left = a.pairs.length; a.pairs.forEach(([l], i) => { const b = btn(l); L.append(b); b.onclick = () => { if (b.classList.contains('yes')) return; L.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); cur = [b, i]; Snd.play('tap'); }; }); shuffle(a.pairs.map((p, i) => [p[1], i]), 7).forEach(([t, i]) => { const b = btn(t); R.append(b); b.onclick = () => { if (b.classList.contains('yes')) return; if (!cur) { fb.textContent = '先点左边，再点右边。'; return; } if (cur[1] !== i) return nope(b, fb, '这两个配不上，再试一次。'); cur[0].classList.remove('on'); cur[0].classList.add('yes'); b.classList.add('yes'); cur[0].dataset.n = b.dataset.n = a.pairs.length - left + 1; cur = null; fb.textContent = ''; Snd.play('tap'); if (!--left) win(); }; }); L.firstChild.click(); },
  sort(S, d, a, win) { let n = 0; const items = shuffle(a.items, 13); d.innerHTML = `<h4>${rich(a.q)}</h4><div class="srt"><button type="button" class="bin"></button><div class="it"></div><button type="button" class="bin"></button></div><p class="fb" role="status"></p>`; const [l, r] = d.querySelectorAll('.bin'), it = d.querySelector('.it'), fb = d.querySelector('.fb'), got = [[], []]; const draw1 = () => { [l, r].forEach((b, i) => b.innerHTML = `<strong>${a.bins[i]}</strong><span>${got[i].join('、') || '点这里放进去'}</span>`); it.innerHTML = n < items.length ? `<svg viewBox="-60 -84 120 100" aria-hidden="true">${draw(items[n][0])}</svg><b>${items[n][1]}</b><small>${n + 1}/${items.length}</small>` : '<b>全部放好了</b>'; }; const hit = i => { if (n >= items.length) return; const x = items[n]; if (x[2] !== i) return nope([l, r][i], fb, x[3]); got[i].push(x[1]); fb.innerHTML = rich(x[3]); n++; Snd.play('tap'); draw1(); if (n === items.length) win(); }; l.onclick = () => hit(0); r.onclick = () => hit(1); draw1(); },
  // 点舞台上的东西
  tap(S, d, a, win) { d.innerHTML = `<h4>${rich(a.q)}</h4><p class="fb" role="status"></p>`; const fb = d.querySelector('.fb'); let left = a.ids.length; a.ids.forEach((id, i) => { const A = S.A[id]; if (!A) return; const g = A.g; g.classList.add('hot'); g.setAttribute('tabindex', 0); g.setAttribute('role', 'button'); g.setAttribute('aria-label', a.names ? a.names[i] : a.name || '点一点'); const hit = () => { if (!g.classList.contains('hot')) return; g.classList.remove('hot'); g.removeAttribute('tabindex'); if (a.each) S.run(a.each(id, i)); if (a.says) fb.innerHTML = rich(a.says[i]); else fb.textContent = left > 1 ? `还有 ${left - 1} 个。` : ''; if (!--left) win(); }; g.onclick = hit; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(); } }; }); },
  // 地图上按次序走
  route(S, d, a, win) { d.innerHTML = `<h4>${rich(a.q)}</h4><p class="fb" role="status"></p>`; const fb = d.querySelector('.fb'); let n = 0; const lay = document.createElementNS(NS, 'g'); S.fxE.append(lay); lay.innerHTML = `<path class="trail" d="" fill="none" stroke="#a83a26" stroke-width="5" stroke-dasharray="3 10" stroke-linecap="round"/>` + a.stops.map(s => `<path d="M${s.x} ${s.y}L${s.lx} ${s.ly}" stroke="${INK}" stroke-width="2.4"/><circle cx="${s.x}" cy="${s.y}" r="8" fill="#a83a26" stroke="${CREAM}" stroke-width="3"/>`).join(''); const tr = lay.firstChild; S.put('boat', 'ship', a.stops[0].x, a.stops[0].y, .26);
    a.stops.forEach((s, i) => { const g = document.createElementNS(NS, 'g'), w = s.n.length * 25 + 30; g.setAttribute('transform', `translate(${s.lx} ${s.ly})`); g.setAttribute('class', 'tag'); g.setAttribute('tabindex', 0); g.setAttribute('role', 'button'); g.setAttribute('aria-label', s.n); g.innerHTML = `<rect x="${-w / 2}" y="-25" width="${w}" height="50" rx="4" fill="${CREAM}" stroke="${INK}" stroke-width="2.6"/><text y="9" text-anchor="middle" font-size="25">${s.n}</text>`; lay.append(g); const hit = () => { if (g.classList.contains('yes')) return; if (i !== n) { Snd.play('bad'); fb.textContent = '还没到那里。想想故事的次序。'; return; } g.classList.add('yes'); if (n) { const p = a.stops[n - 1]; tr.setAttribute('d', tr.getAttribute('d') + `M${p.x} ${p.y}L${s.x} ${s.y}`); S.run([['move', 'boat', s.x, s.y, 900]]); Snd.play('sail'); } else Snd.play('tap'); fb.innerHTML = rich(s.t); if (++n === a.stops.length) win(); }; g.onclick = hit; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(); } }; }); },
  // 时间尺
  scale(S, d, a, win) { d.innerHTML = `<h4>${rich(a.q)}</h4><div class="sc">${a.rows.map(([n, y, t], i) => `<button type="button" class="o" data-i="${i}">${n}</button><span class="tk"><i style="--w-n:${t / 100}"></i><b>${y} 年</b></span>`).join('')}</div><p class="fb" role="status"></p>`; const s = new Set(); d.querySelectorAll('button').forEach(b => b.onclick = () => { b.classList.add('yes'); b.nextElementSibling.classList.add('run'); Snd.play('tap'); s.add(b.dataset.i); if (s.size === a.rows.length && !b.fin) { b.fin = 1; win(); s.add('x'); } }); }
};
