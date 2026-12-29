// node scripts/share.mjs: builds the link preview (1200x630) from nine strips of the same scene.
import sharp from 'sharp';
const ids = ['lit-pixel', 'watercolor', 'comic-ink', 'papercraft', 'cel-anime', 'one-bit', 'photoreal-cinematic', 'ink-wash', 'neon-vector'], at = (n) => new URL(`../public/img/${n}`, import.meta.url).pathname;
const x = (i) => Math.round((1200 * i) / ids.length);
const strips = await Promise.all(ids.map(async (id, i) => ({ left: x(i), top: 0, input: await sharp(await sharp(at(`${id}.webp`)).resize(1200, 630, { fit: 'cover' }).toBuffer()).extract({ left: x(i), top: 0, width: x(i + 1) - x(i), height: 630 }).toBuffer() })));
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#fff' } }).composite(strips).jpeg({ quality: 86 }).toFile(at('share.jpg'));
