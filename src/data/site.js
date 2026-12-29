const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (p = '/') => base + p;
export const img = (id) => u(`/img/${id}.webp`);
export const thumb = (id) => u(`/img/${id}-s.webp`);
export const REPO = 'https://github.com/tiny-solver/game-art-styles';
// PUBLIC_API points a test build at another server. The live build leaves it empty.
const API = import.meta.env.PUBLIC_API || 'https://tinysolver.me';
export const INBOX = `${API}/api/inquiry`;
export const STYLES = `${API}/api/styles`;
// Stills are served by YouTube, never copied here.
export const still = (g, big = false) => `https://i.ytimg.com/vi/${g.video}/${big ? 'hq720' : 'hq'}${g.frame ? (big ? '_' : '') + g.frame : big ? '' : 'default'}.jpg`;
