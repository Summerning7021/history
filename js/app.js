{
  const app = document.getElementById('app'), NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
  let save = {}; try { save = JSON.parse(localStorage.getItem('lskt') || '{}'); } catch (e) {}
  const keep = () => { try { localStorage.setItem('lskt', JSON.stringify(save)); } catch (e) {} };
  const kindIcon = { s: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5L19 12L7 19.5Z"/></svg>', m: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5L15 9L22.5 12L15 15L12 22.5L9 15L1.5 12L9 9Z"/></svg>' };
  const list = GRADES.flatMap(G => G.units.map((u, i) => ({ id: `y${G.g}-${i + 1}`, G, i, title: u[0], page: u[1], k: u[2], plot: u[3], secs: u[4] })));
  const TINT = ['#1d4a33', '#7a2c1d', '#56743a', '#b98a3c', '#2f5a5e', '#6b3f22'];
  let stage, wall, at = 4;
  const foot = '<footer><b>QQ.Tan</b><span>历史课堂 · 华小四年级至六年级</span><small class="lic">本网站免费分享，禁止商用或进行售卖。</small></footer>';
  const heroArt = () => `<svg viewBox="0 0 760 560" role="img" aria-label="宁夏、阿冰和小鼠鹿禾禾站在一本绿色古书前面">${DEFS}
    <g transform="translate(44 14) rotate(-3) scale(.72)">${torn([40, 20, 44, 24, 40], 'url(#t-news)', 7, { b: 640 })}</g>
    <g transform="translate(120 50) rotate(4)"><rect x="-6" y="-6" width="592" height="372" fill="${CREAM}"/><svg x="0" y="0" width="580" height="360" viewBox="90 0 830 515">${BG.seamap()}</svg></g>
    <g transform="translate(395 300) rotate(-5)"><path d="M-150 -232H140Q152 -232 152 -220V214H-150Q-162 214 -162 202V-220Q-162 -232 -150 -232Z" fill="${CREAM}" stroke="${CREAM}" stroke-width="12"/><path d="M-150 -232H140Q152 -232 152 -220V214H-150Q-162 214 -162 202V-220Q-162 -232 -150 -232Z" fill="url(#t-deep)" stroke="${INK}" stroke-width="3"/><path d="M-128 -232V214" stroke="${GOLD}" stroke-width="4"/>
      <g fill="none" stroke="${GOLD}" stroke-width="3"><rect x="-108" y="-212" width="240" height="406"/><rect x="-98" y="-202" width="220" height="386" stroke-width="1.5"/>${[[-98, -202, 1, 1], [122, -202, -1, 1], [-98, 184, 1, -1], [122, 184, -1, -1]].map(([x, y, a, b]) => `<g transform="translate(${x} ${y}) scale(${a} ${b})"><path d="M0 74C10 50 26 56 22 38C40 44 48 26 36 18C56 24 54 8 78 0M8 8C22 12 26 26 20 40M8 8C14 22 28 26 40 18"/><circle cx="10" cy="10" r="5" fill="${GOLD}"/></g>`).join('')}<g transform="translate(12 -70)"><circle r="54"/><circle r="46" stroke-width="1.5"/></g></g><g transform="translate(12 -70) scale(.86)">${KIND.compass()}</g></g>
    <g transform="translate(640 20) scale(1.02)">${leafspray(12, 4)}</g><g transform="translate(70 -8) scale(-.9 .9)">${leafspray(9, 15)}</g>
    <g class="bobs">${P('crewship', 610, 250, .62)}</g>
    ${`<g transform="translate(-1000 0)">${torn([516, 500, 512, 498, 516, 504, 512, 500, 514, 502, 516, 500, 510], 'url(#t-green)', 19, { b: 600, w: 2800 })}</g>`}
    ${P('ningxia', 210, 540, 1.32)}${P('abing', 560, 540, 1.32, -1)}${P('hehe', 382, 544, 1.24)}</svg>`;

  const bookHTML = u => `<a class="bk ${READY.has(u.id) ? '' : 'soon'} ${u.title.length > 10 ? 'lg' : ''}" href="#${u.id}" style="--c:${TINT[(u.i * 5 + u.G.g) % 6]};--h:${[0, 14, 5, 20, 9][u.i % 5]}px"><span class="no">${NUM[u.i]}</span><span class="tt">${u.title}</span>${kindIcon[u.k]}${save[u.id] ? '<b class="rib">完成</b>' : ''}${READY.has(u.id) ? '' : '<em>制作中</em>'}</a>`;
  function home(g) {
    app.innerHTML = `<header class="hero"><div class="ht"><h1>历史课堂</h1><small class="free">免费分享，禁止商用</small><p>打开一本古书，跟着宁夏、阿冰和小鼠鹿禾禾，走进课本里的故事。</p><p class="go"><a class="b main" href="#y4-9">看故事动画</a><a class="b" href="#y4-1">做探索任务</a></p></div><div class="ha">${heroArt()}</div></header>
    <main class="wall"><div class="route"><p class="key"><span>${kindIcon.s}故事动画</span><span>${kindIcon.m}主题任务</span></p><nav aria-label="选择年级">${GRADES.map(G => `<button type="button" data-g="${G.g}">${G.name}</button>`).join('<i aria-hidden="true"></i>')}</nav></div>
    <div class="cam"><div class="rock"><div class="summit"></div>${GRADES.slice().reverse().map(G => `<section class="lv" id="grade-${G.g}" data-g="${G.g}"><div class="lane"></div><div class="ledge"><h2>${G.name}<small>${G.sub}</small></h2></div><div class="case"><div class="shelf" style="--n:${G.units.length}">${list.filter(u => u.G === G).map(bookHTML).join('')}</div></div></section>`).join('')}<div class="ground"></div><svg class="team" aria-hidden="true"></svg></div></div></main>${foot}`;
    wall = new Wall(app.querySelector('.wall'), g || at); wall.on = g => at = g;
  }
  function soon(u) { return `<div class="soonbox"><div class="scene"><svg viewBox="0 122 960 420">${DEFS}${BG.library()}${P('ningxia', 330, 512, 1)}${P('abing', 630, 512, 1, -1)}${P('hehe', 480, 516, .95)}</svg></div><p class="lead">${u.k === 's' ? '故事动画' : '主题任务'}：${u.plot}</p><p>这个单元还在制作。下面是课本里的小标题，每一个都会做成一段。</p><ol class="secs">${u.secs.map(([t, p]) => `<li><span>${t}</span><small>第 ${p} 页</small></li>`).join('')}</ol></div>`; }
  const sndText = () => Snd.on ? '音效：开' : '音效：关';
  // 单元剧本用到时才下载
  const load = (u, then) => { if (UNITS[u.id] || !READY.has(u.id)) return then(); const x = document.createElement('script'); x.src = `units/${u.id}.js`; x.onload = then; x.onerror = then; document.head.append(x); };
  function show1(u) {
    const D = UNITS[u.id]; if (D) D.title = u.title;
    app.innerHTML = `<header class="top"><a class="b" href="#shelf">回书架</a><div><small>${u.G.name} · 单元${NUM[u.i]} · 课本第 ${u.page} 页</small><h1>${u.title}</h1></div><span class="tg"><button class="b sq vo" type="button" aria-pressed="${Voice.on}">朗读</button><button class="b sq so" type="button" aria-pressed="${Snd.on}">${sndText()}</button></span></header>
    ${D ? `<nav class="tabs" role="tablist"><button role="tab" type="button" data-t="play">${u.k === 's' ? '故事动画' : '探索任务'}</button><button role="tab" type="button" data-t="key">课本重点</button><button role="tab" type="button" data-t="quiz">小测验</button></nav><main class="view"></main>` : `<main>${soon(u)}</main>`}${foot}`;
    app.querySelector('.so').onclick = e => { e.target.setAttribute('aria-pressed', Snd.toggle()); e.target.textContent = sndText(); };
    app.querySelector('.vo').onclick = e => { e.target.setAttribute('aria-pressed', Voice.toggle()); const p = app.querySelector('.say p'); if (Voice.on && p) Voice.say(p.textContent); };
    if (!D) return;
    const view = app.querySelector('.view'), tabs = [...app.querySelectorAll('.tabs button')];
    const show = t => { if (stage) stage.stop(); stage = null; tabs.forEach(b => b.setAttribute('aria-selected', b.dataset.t === t)); if (t === 'play') stage = window.STAGE = new Stage(view, D, () => { Snd.play('page'); show('key'); scrollTo({ top: 0 }); }); else if (t === 'key') points(view, D, () => { show('quiz'); scrollTo({ top: 0 }); }); else quiz(view, D, u); };
    tabs.forEach(b => b.onclick = () => { Snd.play('page'); show(b.dataset.t); }); show('play');
  }
  function points(v, D, next) { v.innerHTML = `<div class="pts">${D.points.map(([t, p, L]) => `<article><h3>${t}</h3><ul>${L.map(x => `<li>${rich(x)}</li>`).join('')}</ul><small>课本第 ${p} 页</small></article>`).join('')}</div><p class="mid"><button class="b main" type="button">去做小测验</button></p>`; v.querySelector('button').onclick = next; }
  function quiz(v, D, u) {
    let i = 0, ok = 0; const Q = D.quiz;
    const step = () => { const [q, o, a, why, p] = Q[i]; let tried = false; v.innerHTML = `<div class="qz"><p class="cnt">第 ${i + 1} 题，共 ${Q.length} 题</p><h3>${rich(q)}</h3><div class="os"></div><p class="fb" role="status"></p><button class="b main" type="button" hidden>${i + 1 < Q.length ? '下一题' : '看结果'}</button><div class="help">${bust(i % 2 ? 'abing' : 'ningxia')}</div></div>`; const os = v.querySelector('.os'), fb = v.querySelector('.fb'), nx = v.querySelector('.main');
      shuffle(o.map((t, j) => [t, j]), i * 3 + 4).forEach(([t, j]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'o'; b.innerHTML = rich(t); os.append(b); b.onclick = () => { if (!nx.hidden) return; if (j === a) { b.classList.add('yes'); Snd.play('good'); if (!tried) ok++; fb.innerHTML = `答对了！${rich(why)}（课本第 ${p} 页）`; nx.hidden = false; nx.focus({ preventScroll: true }); } else { tried = true; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); b.disabled = true; Snd.play('bad'); fb.textContent = '不是这个，再想一想。'; } }; });
      nx.onclick = () => { Snd.play('page'); ++i < Q.length ? step() : end(); }; };
    const end = () => { save[u.id] = Math.max(save[u.id] || 0, ok) || 1; keep(); Snd.play('stamp'); v.innerHTML = `<div class="qz fin"><div class="stamp" aria-hidden="true"><b>历史课堂</b><span>通过</span><i>单元${NUM[u.i]}</i></div><h3>一次就答对 ${ok} 题，共 ${Q.length} 题</h3><p>${ok === Q.length ? '全对！你是小小历史学家。' : '再看一次课本重点，下次可以全对。'}</p><p class="mid"><button class="b" type="button">再做一次</button><a class="b main" href="#shelf">回书架</a></p></div>`; v.querySelector('button').onclick = () => { i = ok = 0; step(); }; };
    step();
  }
  function route() { if (stage) stage.stop(); stage = null; const h = location.hash.slice(1), u = list.find(x => x.id === h); document.title = u ? `${u.title} · 历史课堂` : '历史课堂'; if (wall) wall.stop(); wall = null; const gr = +(h.match(/^grade-([456])$/) || [])[1]; if (u) { at = u.G.g; load(u, () => { if (location.hash.slice(1) === u.id) show1(u); }); } else home(gr); if (gr || (h === 'shelf')) app.querySelector('.wall').scrollIntoView(); else scrollTo(0, 0); }
  addEventListener('hashchange', route); route();
  document.addEventListener('keydown', e => { if (!stage || document.getElementById('dlg').open || /BUTTON|A/.test(document.activeElement.tagName) && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; if (e.key === 'ArrowRight' && !stage.next.disabled) stage.next.click(); if (e.key === 'ArrowLeft') stage.prev.click(); });
}
