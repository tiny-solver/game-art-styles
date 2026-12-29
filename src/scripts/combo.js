// A combination of parts: reading it, saying it in one sentence, and carrying it in an address after `#`.
import { HEROES, MOODS, MATERIALS, PALETTES, FACES, MOVES, TWISTS, heroColour } from '../data/mine.js';
import { scene } from './scene.js';
export const L = document.documentElement.dataset.l === 'en' ? 1 : 0;
export const SLOTS = { hero: HEROES, mood: MOODS, material: MATERIALS, palette: PALETTES, face: FACES, move: MOVES, twist: TWISTS };
export const KEYS = Object.keys(SLOTS);
export const item = (k, v) => SLOTS[k].find((x) => x[0] === v);
export const valid = (c) => !!c && KEYS.every((k) => item(k, c[k]));
export const word = (c, k) => item(k, c[k])[1][L];
export const heroOf = (c) => (c.own || word(c, 'hero')).replace(/\s+/g, ' ');
export const rule = (c) => L ? `The world is ${word(c, 'mood')}, made of ${word(c, 'material')}. Only ${heroOf(c)} is ${word(c, 'twist')}.` : `세상은 ${word(c, 'mood')} ${word(c, 'material')}입니다. ${heroOf(c)}만 ${word(c, 'twist')}입니다.`;
export const draw = (c) => scene({ ...c, hero: c.own ? 'own' : c.hero, kind: item('material', c.material)[2], palette: item('palette', c.palette) });
export const pack = (c) => KEYS.map((k) => c[k]).join('.') + (c.own ? `~${encodeURIComponent(c.own)}` : '');
export function unpack(hash) {
  const [ids, own = ''] = hash.replace(/^#/, '').split('~'), v = ids.split('.'), c = Object.fromEntries(KEYS.map((k, i) => [k, v[i]]));
  try { c.own = decodeURIComponent(own).slice(0, 30); } catch { c.own = ''; }
  return valid(c) ? c : null;
}
export const mine = () => { try { const s = JSON.parse(localStorage.getItem('gas.mine')); return { now: valid(s?.now) ? s.now : null, kept: (s?.kept || []).filter(valid).slice(0, 6) }; } catch { return { now: null, kept: [] }; } };
export { heroColour };
