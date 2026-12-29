// Leitner boxes: a right answer moves a card up one box, a miss sends it back to the first.
const D = JSON.parse(document.getElementById('data').textContent), L = document.documentElement.dataset.l === 'en' ? 1 : 0;
const $ = (id) => document.getElementById(id), KEY = 'gas.cards', DAY = 86400000, WAIT = [0, 1, 3, 7, 21];
const say = (ko, en) => (L ? en : ko);
let store = {}; try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} };
const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const DECK = {
  picture: D.styles.map((s) => ({ id: `picture:${s.id}`, answer: s, pool: D.styles, image: D.img.replace('ID', s.id), link: D.page.replace('ID', s.id) })),
  game: D.games.map((g) => { const s = D.styles.find((x) => x.id === g.style); return { id: `game:${g.video}`, answer: s, pool: D.styles, image: `https://i.ytimg.com/vi/${g.video}/hqdefault.jpg`, caption: g.name, link: D.page.replace('ID', s.id) }; }),
  word: D.keywords.map((k) => ({ id: `word:${k.id}`, answer: k, pool: D.keywords, text: k.line[L], link: D.words.replace('ID', k.id) })),
};
let mode, queue, done, right, missed, card, locked;
const show = (id) => ['start', 'round', 'end'].forEach((x) => { $(x).hidden = x !== id; });
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
function counts() { document.querySelectorAll('.modes button').forEach((b) => { const d = DECK[b.dataset.m], known = d.filter((c) => (store[c.id]?.box || 0) >= 2).length; b.querySelector('em').textContent = say(`${d.length}장 중 ${known}장 익힘`, `${known} of ${d.length} learned`); }); }
function begin(m) {
  mode = m; const now = Date.now();
  const due = mix(DECK[m].filter((c) => store[c.id] && store[c.id].due <= now)), fresh = mix(DECK[m].filter((c) => !store[c.id]));
  const later = DECK[m].filter((c) => store[c.id]?.due > now).sort((a, b) => store[a.id].due - store[b.id].due);
  queue = [...due, ...fresh, ...later].slice(0, 10); done = 0; right = 0; missed = []; show('round'); next();
}
function choices(c) {
  const rest = mix(c.pool.filter((x) => x.id !== c.answer.id)), near = rest.filter((x) => x.cluster === c.answer.cluster).slice(0, 2);
  return mix([c.answer, ...near, ...rest.filter((x) => !near.includes(x)).slice(0, 3 - near.length)]);
}
function next() {
  if (done === 10) return finish();
  card = queue[done]; locked = false; $('answer').hidden = true;
  $('count').textContent = `${done + 1} / 10`; $('bar').value = done;
  const f = $('face'); f.replaceChildren();
  if (card.image) { const i = el('img'); i.src = card.image; i.alt = ''; i.referrerPolicy = 'no-referrer'; f.append(i); if (card.caption) f.append(el('p', 'cap', card.caption)); } else f.append(el('p', 'meaning', card.text));
  $('choices').replaceChildren(...choices(card).map((o, n) => { const b = el('button'); b.append(el('kbd', '', n + 1), el('span', '', o.name[L])); b.dataset.id = o.id; b.onclick = () => pick(b); return b; }));
}
function pick(b) {
  if (locked) return; locked = true; const ok = b.dataset.id === card.answer.id;
  for (const x of $('choices').children) { x.disabled = true; if (x.dataset.id === card.answer.id) x.classList.add('yes'); } if (!ok) b.classList.add('no');
  const box = ok ? Math.min((store[card.id]?.box || 0) + 1, 4) : 0; store[card.id] = { box, due: Date.now() + WAIT[box] * DAY }; save();
  if (ok) right++; else missed.push(card);
  const a = $('answer'); a.replaceChildren(el('b', '', ok ? say('맞았습니다', 'Correct') : say(`정답은 ${card.answer.name[0]}`, `It is ${card.answer.name[1]}`)));
  const note = el('p', '', card.text ? card.answer.name[1 - L] : card.answer.line[L]), more = el('a', '', card.text ? say('쓰인 화풍 보기', 'See styles that use it') : say('화풍 자세히 보기', 'Look closer at this style'));
  more.href = card.link; note.append(' ', more); a.append(note); const go = el('button', 'main', done === 9 ? say('결과 보기', 'See result') : say('다음 카드', 'Next card')); go.onclick = () => { done++; next(); }; a.append(go); a.hidden = false; go.focus({ preventScroll: true }); a.scrollIntoView({ block: 'nearest' });
}
function finish() {
  show('end'); $('score').textContent = say(`10장 중 ${right}장 맞혔습니다`, `${right} of 10 correct`);
  $('advice').textContent = missed.length ? say('아래 카드를 한 번 읽고 다시 해 보세요.', 'Read these once, then try again.') : say('이 카드들은 며칠 뒤에 다시 나옵니다.', 'These cards will return in a few days.');
  $('missed').replaceChildren(...missed.map((c) => { const a = el('a'); a.href = c.link; a.append(el('b', '', c.answer.name[L]), el('span', '', c.answer.line[L])); return a; })); scrollTo(0, 0);
}
document.querySelectorAll('.modes button').forEach((b) => { b.onclick = () => begin(b.dataset.m); });
const home = () => { counts(); show('start'); }; $('quit').onclick = home; $('home').onclick = home; $('again').onclick = () => begin(mode);
addEventListener('keydown', (e) => { if ($('round').hidden || e.metaKey || e.ctrlKey || e.altKey) return; const b = $('choices').children[+e.key - 1]; if (b && !locked) pick(b); });
counts();
