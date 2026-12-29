// Asks YouTube whether each video still exists and may be embedded, who posted it, and whether both sizes of its still load.
import { GAMES } from '../src/data/games.js';
const has = (g, n) => fetch(`https://i.ytimg.com/vi/${g.video}/${n}.jpg`, { signal: AbortSignal.timeout(15000) }).then((r) => r.ok, () => false);
const rows = await Promise.all(GAMES.map(async (g) => {
  const r = await fetch(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${g.video}`, { signal: AbortSignal.timeout(15000) }).catch(() => null);
  const f = g.frame, stills = await Promise.all([has(g, f ? `hq${f}` : 'hqdefault'), has(g, f ? `hq720_${f}` : 'hq720')]);
  const j = r?.ok ? await r.json() : null;
  return [stills.every(Boolean) ? r?.status ?? 'ERR' : `STILL ${stills}`, g.name, j?.author_name ?? '', j?.title ?? ''];
}));
for (const r of rows) console.log(r.join(' | '));
if (rows.some((r) => r[0] !== 200)) process.exitCode = 1;
