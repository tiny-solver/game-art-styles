// Writes the skill's reference files from the site's data, so the two never disagree. `--check` only compares.
import { readFileSync, writeFileSync } from 'node:fs';
import { STYLES, AXES } from '../src/data/styles.js';
import { MATERIALS } from '../src/data/mine.js';
import { FIELDS, STEPS, APART, SOLO } from '../src/data/process.js';
const head = (t, about) => `# ${t}\n\n${about} Generated from the gallery's data by \`npm run skill\`; do not edit by hand.\n`;
const base = 'https://tiny-solver.github.io/game-art-styles';
const files = {
  'materials.md': head('Materials', 'Twelve things a game world can be made of. Colours in the example pictures are examples; use the ones the person chose.') + MATERIALS.map((m) => `\n## ${m[1][1]} (${m[1][0]})\n\n- Describe it as: ${m[3]}\n- In a game: ${m[4][1]}\n- Example: ${base}/img/${m[0]}.webp\n`).join(''),
  'styles.md': head('34 game art styles', 'Six traits each. Borrow a trait, not a whole look.').replace('34', STYLES.length) + STYLES.map((s) => `\n## ${s.name[1]} (${s.name[0]})\n\n${s.line[1]}\n\n${AXES.map((a, i) => `- ${a[2]}: ${s.axes[i][1]}`).join('\n')}\n- Before you make it: ${s.make[1]}\n- Example: ${base}/img/${s.id}.webp\n`).join(''),
  'process.md': head('How studios take a scene to the screen', 'The common order; studios differ.') + STEPS.map((s, i) => `\n## ${i + 1}. ${s.name[1]}\n\n${s.ask[1]} ${s.note[1]}\n\n${FIELDS.map(([f, n]) => `- ${n[1]}: **${s[f].out[1]}**. ${s[f].how[1]}`).join('\n')}\n- Alone: ${SOLO[i][1][1]}\n`).join('') + `\n## What sets the three apart\n\n${APART.map(([f, h, why, turn]) => `- ${FIELDS.find((x) => x[0] === f)[1][1]}: ${h[1]}. ${why[1]} Hard to go back after: ${turn[1]}`).join('\n')}\n`,
};
let stale = 0;
for (const [f, text] of Object.entries(files)) { const p = new URL(`../skills/find-my-art-style/references/${f}`, import.meta.url); if (process.argv.includes('--check')) { let old = ''; try { old = readFileSync(p, 'utf8'); } catch {} if (old !== text) { console.error(`skill: ${f} is out of date, run npm run skill`); stale = 1; } } else writeFileSync(p, text); }
process.exit(stale);
