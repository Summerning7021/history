// 主页岩壁：四、五、六年级三个书架，由下往上。主角沿着右边的岩道爬上去
class Wall {
  constructor(root, g) {
    this.root = root; this.g = g; this.cam = root.querySelector('.cam'); this.rock = root.querySelector('.rock'); this.team = root.querySelector('.team'); this.btns = [...root.querySelectorAll('.route button')];
    this.team.innerHTML = DEFS + `<path class="line" fill="none" stroke="#e9dcb8" stroke-width="4"/>` + ['abing', 'ningxia', 'hehe'].map(k => `<g class="mb"><g class="in stand">${draw(k)}</g><g class="in clm" style="display:none">${draw(k === 'hehe' ? 'basket' : k + 'C')}</g></g>`).join('');
    this.line = this.team.querySelector('.line'); this.mb = [...this.team.querySelectorAll('.mb')];
    this.btns.forEach(b => b.onclick = () => this.climb(+b.dataset.g));
    this.ro = new ResizeObserver(() => { if (!this.busy) this.layout(); }); this.ro.observe(root); this.layout();
    if (document.fonts) document.fonts.ready.then(() => { if (!this.busy && !this.dead) this.layout(); });
  }
  stop() { this.dead = 1; this.ro.disconnect(); }
  lv(g) { return this.root.querySelector(`#grade-${g}`); }
  // 量尺寸，摆好岩点和主角
  layout() {
    const W = this.W = this.rock.clientWidth; if (!W) return; const small = W <= 760; this.s = small ? .56 : W <= 1000 ? .74 : .86; this.lane = this.root.querySelector('.lane').offsetWidth; this.peek = small ? 74 : 104;
    this.root.querySelectorAll('.lane').forEach((l, n) => { const h = l.offsetHeight, r = rng(n * 77 + 9), c = ['#a83a26', '#c9a04a', '#5f8a3c', '#3f6f78', '#d98a3a'], w = this.lane, q = w / 150; let s = `<path d="M${w / 2} 0V${h}" stroke="#e9dcb8" stroke-width="3" stroke-dasharray="9 4"/>`; for (let y = 22, i = 0; y < h - 10; y += 52 * Math.max(.72, q), i++) { const x = w / 2 + (i % 2 ? 1 : -1) * w * (.2 + r() * .1), k = Math.max(.62, q) * (.85 + r() * .4); s += `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(r() * 360)}) scale(${N(k * 10) / 10})"><path d="M-17 3C-20 -10 -6 -18 6 -14C20 -12 22 6 12 13C2 20 -14 16 -17 3Z" fill="${c[Math.floor(r() * 5)]}" ${ink(2.6)}/><circle cx="1" cy="0" r="3.4" fill="${INK}"/></g>`; } l.innerHTML = `<svg>${s}</svg>`; });
    const sm = this.root.querySelector('.summit'); sm.innerHTML = `<svg>${DEFS}<g transform="scale(${N(W / 960 * 100) / 100} 1)">${torn([112, 84, 116, 70, 100, 82, 112], 'url(#t-sage)', 8, { b: 170 })}${torn([138, 128, 142, 130, 140, 126, 136], 'url(#t-rock)', 15, { b: 170 })}</g><g transform="translate(${small ? 40 : 90} 52) scale(.5)">${sun(0, 40)}</g><g transform="translate(${W - this.lane / 2} 150) scale(${small ? .8 : 1.05})">${sticker(KIND.flag())}</g></svg>`;
    this.place(this.view(this.g)); this.mb.forEach((m, i) => this.set(i, ...this.rest(i, this.g), 0)); this.line.setAttribute('d', ''); this.mark();
  }
  view(g) { const l = this.lv(g); const p = g === 6 ? 150 : this.peek; return [l.offsetTop - p, p + l.offsetHeight + (g === 4 ? 46 : 0)]; }
  place([y, h]) { this.rock.style.transform = `translate3d(0,${-y.toFixed(1)}px,0)`; this.cam.style.height = h.toFixed(1) + 'px'; }
  mark() { this.btns.forEach(b => b.setAttribute('aria-pressed', +b.dataset.g === this.g)); this.root.querySelectorAll('.lv').forEach(l => l.inert = +l.dataset.g !== this.g); }
  rest(i, g) { const y = this.lv(g).offsetTop + this.lv(g).querySelector('.ledge').offsetHeight - 2, x = this.W - this.lane - [48, 176, 292][i] * this.s * (this.W <= 760 ? .92 : 1.08); return [x, y]; }
  set(i, x, y, clm) { const m = this.mb[i], s = this.s * (clm ? Math.min(1, this.lane / 150 / this.s * 1.06) : 1); m.setAttribute('transform', `translate(${N(x)} ${N(y)}) scale(${(clm || i === 2 ? s : -s).toFixed(3)} ${s.toFixed(3)})`); if (m.clm !== clm) { m.clm = clm; m.children[0].style.display = clm ? 'none' : ''; m.children[1].style.display = clm ? '' : 'none'; } m.at = [x, y, s]; }
  climb(to) {
    if (this.busy || to === this.g) return; const from = this.g, up = to > from; this.g = to; this.mark(); if (this.on) this.on(to); Snd.play('tap');
    if (calm) { this.layout(); return; }
    const r = this.root.getBoundingClientRect(); if (Math.abs(r.top) > 60) scrollBy({ top: r.top, behavior: 'smooth' });
    this.busy = true; const A = this.view(from), B = this.view(to), X = this.W - this.lane / 2, D = Math.abs(this.rest(0, to)[1] - this.rest(0, from)[1]), T = Math.max(2100, Math.min(4600, D * 3.6)), walk = 420, gap = Math.max(360, T * 165 * this.s / D * 1.25), ord = up ? [0, 1, 2] : [2, 1, 0], end = 2 * gap + 2 * walk + T, t0 = performance.now(); let beat = 0;
    const ez = k => k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
    const f = now => {
      if (this.dead) return; const t = Math.max(0, now - t0);
      ord.forEach((i, n) => { const u = t - n * gap, a = this.rest(i, from), b = this.rest(i, to), m = this.mb[i]; const k1 = Math.min(1, Math.max(0, u / walk)), k2 = Math.min(1, Math.max(0, (u - walk) / T)), k3 = Math.min(1, Math.max(0, (u - walk - T) / walk)); m.classList.toggle('walk', (k1 > 0 && k1 < 1) || (k3 > 0 && k3 < 1)); m.classList.toggle('climbing', k2 > 0 && k2 < 1); if (k2 <= 0) this.set(i, a[0] + (X - a[0]) * k1, a[1], 0); else if (k2 < 1) this.set(i, X + Math.sin(u / 170) * 3, a[1] + (b[1] - a[1]) * k2, 1); else this.set(i, X + (b[0] - X) * k3, b[1], 0); });
      const [n1, h1] = [this.mb[1], this.mb[2]]; this.line.setAttribute('d', n1.clm && h1.clm ? `M${N(n1.at[0])} ${N(n1.at[1] - 30 * n1.at[2])}L${N(h1.at[0])} ${N(h1.at[1] - 110 * h1.at[2])}` : '');
      const c = ez(Math.min(1, Math.max(0, (t - walk) / (T + gap)))); this.place([A[0] + (B[0] - A[0]) * c, A[1] + (B[1] - A[1]) * c]);
      if (t > walk && t < end - walk && t > beat) { Snd.play('climb'); beat = t + 330; }
      if (t < end) return requestAnimationFrame(f);
      this.busy = false; this.mb.forEach(m => m.classList.remove('walk', 'climbing')); this.layout(); Snd.play('good'); this.mb.forEach(m => { m.classList.remove('hop'); void m.getBoundingClientRect(); m.classList.add('hop'); });
    };
    requestAnimationFrame(f);
  }
}
