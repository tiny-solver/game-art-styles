const L = document.documentElement.dataset.l === 'en' ? 1 : 0, W = (ko, en) => (L ? en : ko);
for (const box of document.querySelectorAll('.sorter')) {
  const rules = JSON.parse(box.querySelector('script').textContent), key = `gas.sort.${box.dataset.key}`, $ = (q) => box.querySelector(q);
  const cards = new Map([...box.querySelectorAll('[data-card]')].map((c) => [c.dataset.card, c])), bs = [...box.querySelectorAll('[data-rule]')];
  // Seeded with an example so the first tap already does something.
  let my = { groups: [W('좋아한다', 'I like it'), W('만들어 볼 만하다', 'I could make it')], of: {} }, at = rules[0].id;
  try { const o = JSON.parse(localStorage.getItem(key)); if (Array.isArray(o?.groups) && o.of) my = o; } catch {}
  const save = () => { try { localStorage.setItem(key, JSON.stringify(my)); } catch {} };
  const bin = (name, ids, i) => {
    const s = document.createElement('section'); s.className = 'bin'; s.style.setProperty('--n', ids.length);
    const h = document.createElement('h3'); h.textContent = name; const n = document.createElement('small'); n.textContent = ids.length; h.append(' ', n);
    if (i !== undefined) { const x = document.createElement('button'); x.textContent = W('지우기', 'Remove'); x.setAttribute('aria-label', `${name} ${x.textContent}`); x.onclick = () => { my.groups.splice(i, 1); for (const k in my.of) { if (my.of[k] === i) delete my.of[k]; else if (my.of[k] > i) my.of[k]--; } save(); draw(); }; h.append(x); }
    const g = document.createElement('div'); g.className = 'cards'; ids.forEach((id) => g.append(cards.get(id))); s.append(h, g); return s;
  };
  const place = () => {
    const mine = at === 'my', r = rules.find((x) => x.id === at), ids = [...cards.keys()], bins = $('.bins');
    bs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.rule === at)); $('.own').hidden = !mine;
    for (const [id, c] of cards) { c.querySelector('.to')?.remove(); if (mine) { const s = document.createElement('select'); s.className = 'to'; s.setAttribute('aria-label', W('묶음 고르기', 'Choose a group')); s.append(new Option(W('어디에 둘까?', 'Where to?'), '')); my.groups.forEach((g, i) => s.append(new Option(g, i))); s.value = my.of[id] ?? ''; s.onchange = () => { if (s.value === '') delete my.of[id]; else my.of[id] = +s.value; save(); draw(); }; c.append(s); } }
    const groups = mine ? my.groups.map((g, i) => bin(g, ids.filter((id) => my.of[id] === i), i)) : r.groups.map((g) => bin(g[0][L], g[1]));
    if (mine) { const rest = ids.filter((id) => my.of[id] === undefined); if (rest.length) groups.push(bin(W('아직 안 묶음', 'Not grouped yet'), rest)); }
    bins.replaceChildren(...groups);
    $('.ask').textContent = mine ? W('기준은 직접 정합니다. 카드마다 둘 곳을 고르세요. 이 기기에 저장됩니다.', 'You set the rule. Pick a place for each card. It is saved on this device.') : r.ask[L]; $('.think').textContent = mine ? '' : r.think[L];
  };
  const draw = () => { if (document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches) document.startViewTransition(place); else place(); };
  for (const [id, c] of cards) c.style.viewTransitionName = `${box.dataset.key}-${id}`;
  bs.forEach((b) => { b.onclick = () => { at = b.dataset.rule; draw(); }; });
  $('.own form').onsubmit = (e) => { e.preventDefault(); const f = e.target.querySelector('input'), v = f.value.trim(); if (!v || my.groups.includes(v) || my.groups.length > 9) return; my.groups.push(v); f.value = ''; save(); draw(); };
  $('.out').onclick = async () => { const name = (id) => cards.get(id).dataset.name.split('|')[L], t = my.groups.map((g, i) => `${g}: ${[...cards.keys()].filter((id) => my.of[id] === i).map(name).join(', ') || '-'}`).join('\n'); try { await navigator.clipboard.writeText(t); $('.said').textContent = W('복사했습니다', 'Copied'); } catch { $('.said').textContent = t; } };
  place(); $('.stock').remove();
}
