const root = document.getElementById('tree'), [svg, over] = root.querySelectorAll(':scope > svg'), panel = document.getElementById('kin');
const L = document.documentElement.dataset.l === 'en' ? 1 : 0, wide = matchMedia('(min-width:1100px)');
const buttons = [...root.querySelectorAll('[data-leaf]')], branches = [...root.querySelectorAll('.branch')], NS = 'http://www.w3.org/2000/svg';
const byId = (id) => branches.find((b) => b.dataset.id === id), name = (el) => el.dataset.name.split('|')[L];
const arts = [...root.querySelectorAll('[data-art]')], fedBy = (b, id) => b.dataset.fed.split(' ').includes(id);
let picked = ['hd-2d'], art = null;
// Trunk to twig, for one leaf.
const line = (b) => { const up = []; for (let e = b.closest('.branch'); e; e = e.parentElement.closest('.branch')) up.unshift(e); return up; };
const box = (el) => { const a = el.getBoundingClientRect(), o = root.getBoundingClientRect(); return { l: a.left - o.left, r: a.right - o.left, t: a.top - o.top, b: a.bottom - o.top, x: (a.left + a.right) / 2 - o.left, y: (a.top + a.bottom) / 2 - o.top }; };
function path(d, w, cls, on = svg) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('stroke-width', w); if (cls) p.setAttribute('class', cls); on.append(p); }
function draw() {
  const W = wide.matches, chosen = picked.map((id) => buttons.find((b) => b.dataset.leaf === id)), lit = new Set(chosen.flatMap(line)), roots = new Set(art ? [art] : chosen.flatMap((b) => b.dataset.fed.split(' ')));
  for (const s of [svg, over]) { s.replaceChildren(); s.setAttribute('viewBox', `0 0 ${root.offsetWidth} ${root.offsetHeight}`); }
  const trunk = box(branches[0].querySelector('.knot'));
  arts.map((r) => [roots.has(r.dataset.art), r]).sort((a, b) => a[0] - b[0]).forEach(([on, r]) => { const c = box(r); r.classList.toggle('on', on); r.setAttribute('aria-pressed', art === r.dataset.art); path(W ? `M${trunk.x} ${trunk.y}C${trunk.x} ${trunk.b + 40} ${c.x} ${trunk.b} ${c.x} ${c.t - 2}` : `M${c.x} ${c.b}C${c.x} ${c.b + 26} ${trunk.l + 7} ${trunk.t - 34} ${trunk.l + 7} ${trunk.y}`, 4, on ? 'on' : ''); });
  const jobs = branches.map((b) => {
    const up = b.parentElement.closest('.branch'), c = box(b.querySelector('.knot')), w = 2 + Math.sqrt(+b.dataset.n) * 2.2, on = lit.has(b);
    if (!up) return null; const p = box(up.querySelector('.knot'));
    return [on, W ? `M${p.x} ${p.y}C${p.x} ${c.y + (p.y - c.y) * 0.35} ${c.x} ${p.y - (p.y - c.y) * 0.25} ${c.x} ${c.y}` : `M${p.l + 7} ${p.y}V${c.y - 16}Q${p.l + 7} ${c.y} ${c.l + 10} ${c.y}`, w];
  }).filter(Boolean);
  if (W) root.querySelectorAll('.twig').forEach((t) => { const k = box(t.querySelector('.knot')), top = box(t.querySelector('.leaf')); jobs.push([false, `M${k.x} ${k.y}V${top.y}`, 3]); });
  jobs.sort((a, b) => a[0] - b[0]).forEach(([on, d, w]) => path(d, w, on ? 'on' : ''));
  // Borrowed traits cross between branches, so they get their own dashed line.
  chosen.forEach((b) => { if (!b.dataset.mix) return; const a = box(b), k = box(byId(b.dataset.mix).querySelector('.knot'));
    path(W ? `M${k.x} ${k.t}C${k.x} ${k.t - 70} ${a.x} ${a.b + 90} ${a.x} ${a.b}` : `M${k.r} ${k.y}C${root.offsetWidth + 4} ${k.y} ${root.offsetWidth + 4} ${a.y} ${a.r} ${a.y}`, 4, 'mix', over); });
  branches.forEach((b) => b.classList.toggle('on', lit.has(b)));
  root.classList.toggle('showing', !!art); buttons.forEach((b) => { b.setAttribute('aria-pressed', picked.includes(b.dataset.leaf)); b.classList.toggle('fed', !!art && fedBy(b, art)); });
  tell(chosen);
}
const el = (tag, text, props = {}) => Object.assign(document.createElement(tag), { textContent: text }, props);
function tell(c) {
  panel.replaceChildren();
  if (art) { const a = arts.find((x) => x.dataset.art === art), n = buttons.filter((b) => fedBy(b, art)).length; panel.append(el('b', L ? `${name(a)} runs through ${n} styles` : `‘${name(a)}’에서 배운 화풍 ${n}가지`), el('p', L ? `What games took: ${a.dataset.gave.split('|')[1]}` : `게임이 배운 것: ${a.dataset.gave.split('|')[0]}`)); return; } 
  let head;
  if (c.length === 2) {
    const a = line(c[0]), b = line(c[1]), same = a.filter((x) => b.includes(x)), at = same.at(-1), close = at === a.at(-1) && at === b.at(-1);
    head = close ? (L ? `Close kin: both grow on “${name(at)}”` : `가까운 친척입니다. 둘 다 ‘${name(at)}’ 가지에 있습니다`) : (L ? `They split at “${name(at)}”` : `‘${name(at)}’에서 갈라졌습니다`);
  } else head = c.length ? (L ? 'Press one more style to compare' : '하나 더 누르면 갈라진 곳이 보입니다') : L ? 'Press any style' : '아무 화풍이나 눌러 보세요';
  panel.append(el('b', head));
  c.forEach((b) => { const p = el('p', ''); p.append(el('a', name(b), { href: `${root.dataset.base}${b.dataset.leaf}/` }), el('span', line(b).map(name).join(' › ')));
    if (b.dataset.mix) p.append(el('em', L ? `Also borrows ${b.dataset.gives.split('|')[1]} from “${name(byId(b.dataset.mix))}”` : `‘${name(byId(b.dataset.mix))}’ 가지에서 빌린 것: ${b.dataset.gives.split('|')[0]}`)); const from = arts.filter((r) => fedBy(b, r.dataset.art)).map(name).join(', '); p.append(el('em', from ? (L ? `Fed by: ${from}` : `스민 예술: ${from}`) : L ? 'Born inside the machine' : '게임 기계 안에서 태어난 화풍')); panel.append(p); });
}
buttons.forEach((b) => { b.onclick = () => { const id = b.dataset.leaf; art = null; picked = picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id].slice(-2); draw(); }; });
arts.forEach((r) => { r.onclick = () => { art = art === r.dataset.art ? null : r.dataset.art; picked = []; draw(); }; });
new ResizeObserver(draw).observe(root); document.fonts?.ready.then(draw);
