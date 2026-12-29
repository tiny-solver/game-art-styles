// Draws the rough preview: one small scene whose layout, face, motion marks, texture and colours follow the chosen parts.
import { heroColour, outline } from '../data/mine.js';
let n = 0;
const HERO = {
  own: '<circle r="58"/>', // stands in for a hero the visitor typed
  egg: '<path d="M0-74C38-74 58-20 58 14A58 58 0 0 1-58 14C-58-20-38-74 0-74Z"/>', boat: '<path d="M-88 6H88L52 56H-52Z"/><path d="M-34 0 4-74 42 0Z"/>', sock: '<path d="M-44-72H22V6L72 26Q86 64 46 66H-6Q-46 62-44 20Z"/><path d="M-48-78H26V-56H-48Z"/>',
  cactus: '<path d="M-34 64V-34Q-34-74 0-74T34-34V64Z"/><path d="M-34 22H-74V-18M34 6H74V-32" fill="none" stroke-width="26" stroke-linecap="round" class="limb"/>', snowman: '<circle cy="30" r="48"/><circle cy="-30" r="38"/>', bulb: '<path d="M-22 40Q-24 22-44 4A56 56 0 1 1 44 4Q24 22 22 40Z"/><path d="M-20 46H20V68H-20Z"/>',
  bread: '<path d="M-60 60V-10Q-84-28-66-52Q-40-70 0-68T66-52Q84-28 60-10V60Z"/>', teapot: '<path d="M-56 50Q-78-26 0-42Q78-26 56 50Z"/><path d="M-60 24Q-104 8-98-30M58-4Q104-4 92 34Q80 48 60 36" fill="none" stroke-width="15" class="limb"/><circle cy="-52" r="11"/>',
};
const FACE = {
  humble: '<circle cx="-14" r="3.5"/><circle cx="14" r="3.5"/><path d="M-5 14H5"/>', clumsy: '<circle cx="-18" cy="-2" r="7"/><circle cx="18" cy="2" r="5"/><path d="M-14 16Q0 28 12 14"/><path d="M2 21v9q6 5 9-3l-1-9"/>', smug: '<path d="M-27-3H-9M9-3H27"/><path d="M-22-3a5 5 0 0 0 10 0ZM14-3a5 5 0 0 0 10 0Z"/><path d="M-12 15Q8 24 20 8"/>',
  scared: '<circle cx="-18" r="10" class="open"/><circle cx="18" r="10" class="open"/><circle cx="-18" r="3"/><circle cx="18" r="3"/><path d="M-14 22l7-6 7 6 7-6 7 6"/>', brave: '<path d="M-30-14l18 7M30-14l-18 7"/><circle cx="-18" cy="2" r="6"/><circle cx="18" cy="2" r="6"/><path d="M-12 17Q0 26 12 17"/>', easy: '<path d="M-26 0q8 8 16 0M10 0q8 8 16 0"/><path d="M-8 16q8 6 16 0"/>',
  serious: '<path d="M-28-13H-8M8-13H28"/><circle cx="-18" r="5"/><circle cx="18" r="5"/><path d="M-12 18H12"/>', odd: '<circle cx="-18" cy="-4" r="12" class="open"/><circle cx="-14" cy="-6" r="4"/><circle cx="18" r="4"/><path d="M-10 18Q4 10 18 20"/>',
};
const hill = (h, soft) => soft ? `M0 ${h}Q120 ${h - 90} 250 ${h}T510 ${h - 10}T760 ${h}T960 ${h - 20}V540H0Z` : `M0 ${h}L130 ${h - 80} 240 ${h - 14} 400 ${h - 104} 560 ${h - 6} 720 ${h - 84} 850 ${h - 18} 960 ${h - 60}V540H0Z`;
const SET = { // ground line, hero size, soft hills, extras
  grand: [400, .72, 0, 'rays'], cosy: [360, 1.25, 1, 'house'], quiet: [380, 1, 2, ''], deep: [440, .85, 1, 'stars'], rough: [350, 1.15, 0, 'rocks'], bright: [370, 1.15, 1, 'rays'], lonely: [420, .55, 2, 'tree'], messy: [370, 1, 0, 'bits'],
};
const line = (f, count) => Array.from({ length: count }, (_, i) => f(i)).join('');
const EXTRA = {
  rays: (c) => `<g stroke="${c.light}" stroke-width="5" opacity=".55">${line((i) => { const a = i * Math.PI / 9; return `<path d="M${680 + 84 * Math.cos(a)} ${130 + 84 * Math.sin(a)}L${680 + 150 * Math.cos(a)} ${130 + 150 * Math.sin(a)}"/>`; }, 18)}</g>`,
  stars: (c) => line((i) => `<circle cx="${(i * 197 + 60) % 940}" cy="${(i * 83 + 26) % 300}" r="${2 + i % 4}" fill="${c.light}"/>`, 26), house: (c) => `<path d="M770 350V300L810 268 850 300V350Z" fill="${c.far}"/><path d="M798 350V316H822V350Z" fill="${c.light}"/>`,
  rocks: (c) => line((i) => `<path d="M${70 + i * 200} ${440 + i % 2 * 50}l28-34 40 6 22 40Z" fill="${c.far}"/>`, 5), tree: (c) => `<path d="M806 420V330M806 372l-26-26M806 356l24-28" stroke="${c.far}" stroke-width="9"/>`, bits: (c) => line((i) => `<rect x="${(i * 131 + 20) % 930}" y="${(i * 71 + 20) % 510}" width="${16 + i % 5 * 9}" height="${12 + i % 4 * 8}" transform="rotate(${i * 37} ${(i * 131 + 20) % 930} ${(i * 71 + 20) % 510})" fill="${[c.far, c.light, c.ground][i % 3]}" opacity=".8"/>`, 26),
};
const MOVE = {
  bouncy: (c) => `<g fill="none" stroke="${c.light}" stroke-width="5"><path d="M40 446Q110 320 190 440Q250 350 300 336" stroke-dasharray="3 15" stroke-linecap="round"/><ellipse cx="40" cy="456" rx="34" ry="9"/><ellipse cx="190" cy="450" rx="26" ry="7"/></g>`, glint: (c) => [[250, 180, 26], [470, 200, 18], [500, 330, 26], [230, 330, 16]].map(([x, y, r]) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="${c.light}"/>`).join(''),
  heavy: (c) => `<g stroke="${c.light}" stroke-width="8"><path d="M320 90V150M360 70V140M400 90V150"/><path d="M250 420l-40 26M470 420l40 26M360 430v40"/></g>`, wavy: (c) => `<g fill="none" stroke="${c.light}" stroke-width="6" stroke-linecap="round"><path d="M40 220q30-28 60 0t60 0 60 0"/><path d="M70 290q26-24 52 0t52 0 52 0"/></g>`,
  ticking: (c) => line((i) => `<path d="M${50 + i * 52} ${470 - i * 24}h34v-24" fill="none" stroke="${c.light}" stroke-width="6"/>`, 5), floating: (c) => `<g fill="none" stroke="${c.light}" stroke-width="5"><ellipse cx="360" cy="424" rx="70" ry="10" opacity=".7"/><path d="M280 380q14-14 28 0M412 380q14-14 28 0"/></g>`,
};
function texture(kind, id, c) {
  if (kind === 'lines') return [`<pattern id="p${id}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><path d="M0 4H9" stroke="${c.sky}" stroke-width="2.4"/></pattern>`, `<path d="LAND" fill="url(#p${id})" opacity=".55"/>`];
  if (kind === 'stitch') return [`<pattern id="p${id}" width="34" height="22" patternUnits="userSpaceOnUse"><path d="M3 6H20M20 17H34M0 17H3" stroke="${c.light}" stroke-width="3" stroke-linecap="round"/></pattern>`, `<path d="LAND" fill="url(#p${id})" opacity=".4"/>`];
  if (kind === 'pieces') return [`<pattern id="p${id}" width="92" height="76" patternUnits="userSpaceOnUse"><path d="M0 20 40 0 92 26 70 76M40 0 28 48 0 76M28 48 70 76M28 48 92 26" fill="none" stroke="${c.light}" stroke-width="2.5"/></pattern>`, `<rect width="960" height="540" fill="url(#p${id})" opacity=".45"/>`];
  if (kind === 'grain') return [`<filter id="p${id}"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -9 3.7"/></filter>`, `<rect width="960" height="540" filter="url(#p${id})" opacity=".22"/>`];
  return ['', ''];
}
export function scene({ hero = 'egg', mood, face, move, kind, twist, palette }) {
  const id = ++n, [, , sky, far, ground, light] = palette, c = { sky, far, ground, light }, [g, size, soft, extra] = SET[mood], land = `M0 ${g}H960V540H0Z`, [defs, over] = texture(kind, id, c);
  const body = twist === 'real' ? `url(#r${id})` : heroColour(twist, palette), big = twist === 'space' ? size * .8 : size, y = Math.min(g - 60 * big, 300);
  return `<svg viewBox="0 0 960 540" aria-hidden="true"><defs>${defs}<radialGradient id="r${id}" cx=".35" cy=".25"><stop stop-color="#e9e5de"/><stop offset=".55" stop-color="#8f8a83"/><stop offset="1" stop-color="#3d3a37"/></radialGradient><radialGradient id="g${id}"><stop stop-color="${light}" stop-opacity=".95"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient><filter id="w${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="16"/></filter></defs>
<rect width="960" height="540" fill="${sky}"/><g${kind === 'rough' ? ` filter="url(#w${id})"` : ''}><circle cx="680" cy="130" r="62" fill="${light}"/>${extra === 'rays' || extra === 'stars' ? EXTRA[extra](c) : ''}${soft === 2 ? '' : `<path d="${hill(g, soft)}" fill="${far}"/>`}<path d="${land}" fill="${ground}"/>${extra && extra !== 'rays' && extra !== 'stars' ? EXTRA[extra](c) : ''}</g>${over.replace('LAND', land)}
${twist === 'space' ? `<circle cx="360" cy="${y}" r="150" fill="${sky}"/>` : MOVE[move](c)}${twist === 'light' ? `<rect width="960" height="540" fill="#101114" opacity=".5"/><circle cx="360" cy="${y}" r="190" fill="url(#g${id})"/>` : ''}
<g transform="translate(360 ${y}) scale(${big})" fill="${body}" stroke="${body}" stroke-width="0">${twist === 'line' ? `<g stroke="${outline(palette)}" stroke-width="16" stroke-linejoin="round" class="edge">${HERO[hero]}</g>` : ''}${HERO[hero]}<g class="face" transform="translate(6 -4)">${FACE[face]}</g></g></svg>`;
}
