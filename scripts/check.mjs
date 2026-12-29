// Data check: every reference resolves, every text has both languages, every style has a picture.
import { existsSync } from 'node:fs';
import { STYLES, CLUSTERS, AXES } from '../src/data/styles.js';
import { GAMES, GENRES, TOOLS } from '../src/data/games.js';
import { KEYWORDS } from '../src/data/keywords.js';
import { RULES } from '../src/data/rules.js';
import { PICKS, PICK_RULES } from '../src/data/shop.js';
import { ARTS, CROSS, FED, ERAS } from '../src/data/history.js';
import * as MINE from '../src/data/mine.js';
import { FIELDS, STEPS, APART, LEADS, SOLO } from '../src/data/process.js';
import { TREE, MIX, leaves } from '../src/data/tree.js';
const bad = []; const set = (a) => new Set(a);
const styles = set(STYLES.map((s) => s.id)), words = set(KEYWORDS.map((k) => k.id));
const clusters = set(CLUSTERS.map((c) => c[0])), axes = set(AXES.map((a) => a[0])), genres = set(GENRES.map((g) => g[0]));
const pair = (p, at) => { if (!Array.isArray(p) || p.length !== 2 || !p[0] || !p[1]) bad.push(`${at}: needs [ko, en]`); else if (/[가-힣]/.test(p[1])) bad.push(`${at}: Korean in English text`); };
if (styles.size !== STYLES.length) bad.push('duplicate style id'); if (words.size !== KEYWORDS.length) bad.push('duplicate keyword id');
for (const s of STYLES) {
  if (!clusters.has(s.cluster)) bad.push(`${s.id}: cluster ${s.cluster}`);
  pair(s.name, s.id); pair(s.line, s.id); pair(s.make, s.id);
  if (s.axes.length !== 6) bad.push(`${s.id}: six axes`); s.axes.forEach((a, i) => pair(a, `${s.id} axis ${i}`));
  for (const k of s.keywords) if (!words.has(k)) bad.push(`${s.id}: unknown keyword ${k}`);
  if (!existsSync(new URL(`../public/img/${s.id}.webp`, import.meta.url))) bad.push(`${s.id}: no picture`);
  if (!GAMES.some((g) => g.style === s.id)) bad.push(`${s.id}: no game`);
}
for (const k of KEYWORDS) { pair(k.name, k.id); pair(k.def, k.id); if (!axes.has(k.axis)) bad.push(`${k.id}: axis`); if (!STYLES.some((s) => s.keywords.includes(k.id))) bad.push(`${k.id}: no style uses it`); }
for (const g of GAMES) { if (!styles.has(g.style)) bad.push(`${g.name}: style`); if (!genres.has(g.genre)) bad.push(`${g.name}: genre`); if (!/^[\w-]{11}$/.test(g.video)) bad.push(`${g.name}: video id`); if (![0, 1, 2, 3].includes(g.frame)) bad.push(`${g.name}: frame`); }
for (const id of Object.keys(TOOLS)) if (!styles.has(id)) bad.push(`tools: ${id}`);
for (const [rules, all] of [[RULES, [...styles]], [PICK_RULES, PICKS.map((p) => p.id)]]) for (const r of rules) {
  pair(r.name, r.id); pair(r.ask, r.id); pair(r.think, r.id); r.groups.forEach((g) => pair(g[0], r.id));
  const got = r.groups.flatMap((g) => g[1]); for (const id of all) { const n = got.filter((x) => x === id).length; if (n !== 1) bad.push(`rule ${r.id}: ${id} appears ${n} times`); } for (const id of got) if (!all.includes(id)) bad.push(`rule ${r.id}: unknown ${id}`);
}
const branches = []; (function walk(t) { if (typeof t === 'string') return; branches.push(t.id); pair(t.name, `tree ${t.id}`); t.kids.forEach(walk); })(TREE);
const grown = leaves(TREE); for (const id of styles) if (grown.filter((x) => x === id).length !== 1) bad.push(`tree: ${id} must appear once`); for (const id of grown) if (!styles.has(id)) bad.push(`tree: unknown ${id}`);
for (const [id, [from, what]] of Object.entries(MIX)) { if (!styles.has(id) || !branches.includes(from)) bad.push(`tree mix: ${id}`); pair(what, `tree mix ${id}`); }
const arts = ARTS.map((a) => a.id); ARTS.forEach((a) => ['name', 'when', 'gave'].forEach((k) => pair(a[k], `art ${a.id}`))); CROSS.forEach(([a, b, why]) => { if (!arts.includes(a) || !arts.includes(b)) bad.push(`cross ${a} ${b}`); pair(why, `cross ${a}`); });
for (const id of styles) if (!FED[id] || FED[id].some((a) => !arts.includes(a))) bad.push(`history: arts of ${id}`);
const told = ERAS.flatMap((e) => { pair(e[0], 'era'); pair(e[1], 'era'); return e[2]; }); told.forEach(([y, g, , note], i) => { pair(note, g); if (i && y < told[i - 1][0]) bad.push(`history: ${g} is out of order`); }); for (const id of styles) if (told.filter((x) => x[2] === id).length !== 1) bad.push(`history: ${id} must appear once`);
for (const p of PICKS) { pair(p.name, p.id); pair(p.what, p.id); if (p.note) pair(p.note, p.id); }
for (const s of STEPS) { ['name', 'ask', 'note'].forEach((k) => pair(s[k], `step ${s.id}`)); for (const [f] of FIELDS) { const c = s[f]; pair(c.out, `step ${s.id} ${f}`); pair(c.how, `step ${s.id} ${f}`); const p = c.pic || s.pic; if (!p || !existsSync(new URL(`../public/img/${p}.webp`, import.meta.url))) bad.push(`step ${s.id} ${f}: no picture`); if (c.style && !styles.has(c.style)) bad.push(`step ${s.id}: style`); } }
[...FIELDS, ...APART, ...LEADS, ...SOLO].flat().filter(Array.isArray).forEach((p) => pair(p, 'process')); if (SOLO.some((x, i) => x[0] !== STEPS[i]?.id)) bad.push('process: solo steps');
for (const k of ['HEROES', 'MOODS', 'FACES', 'MOVES', 'MATERIALS', 'TWISTS', 'PALETTES']) { MINE[k].forEach((x) => pair(x[1], `mine ${x[0]}`)); if (set(MINE[k].map((x) => x[0])).size !== MINE[k].length) bad.push(`mine: duplicate in ${k}`); }
for (const m of MINE.MATERIALS) { pair(m[4], m[0]); if (!existsSync(new URL(`../public/img/${m[0]}.webp`, import.meta.url))) bad.push(`${m[0]}: no picture`); } for (const p of MINE.PALETTES) if (p.length !== 7 || p.slice(2).some((c) => !/^#[0-9a-f]{6}$/.test(c))) bad.push(`palette ${p[0]}`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`${STYLES.length} styles, ${GAMES.length} games, ${KEYWORDS.length} keywords: ok`);
