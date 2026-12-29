import './send.js';
import { heroColour, outline } from '../data/mine.js';
import { L, KEYS as keys, SLOTS, item, word as t, heroOf as hero, rule, draw, unpack, mine } from './combo.js';
const D = JSON.parse(document.getElementById('data').textContent), KEY = 'gas.mine';
const at = (id) => document.getElementById(id), sel = Object.fromEntries(keys.map((k) => [k, at(`s-${k}`)])), holds = Object.fromEntries(keys.map((k) => [k, document.querySelector(`[data-hold=${k}]`)])), own = at('own-hero');
const any = (k) => SLOTS[k][Math.floor(Math.random() * SLOTS[k].length)][0], cap = (s) => s[0].toUpperCase() + s.slice(1);
let { kept, now } = mine();
now = unpack(location.hash) || now; // a picture in Everyone's styles links here with its combination
now ||= Object.fromEntries(keys.map((k) => [k, any(k)]));
for (const s of Object.values(sel)) for (const o of s.options) o.textContent = o.dataset[L ? 'en' : 'ko'];
own.placeholder = own.dataset[L ? 'en' : 'ko']; own.value = String(now.own || '').slice(0, 30);
const same = (a, b) => keys.every((k) => a[k] === b[k]) && (a.own || '') === (b.own || '');
function lines(c) {
  const p = item('palette', c.palette), m = item('material', c.material), look = c.twist === 'real' ? (L ? 'its natural colours' : '실제 색 그대로') : heroColour(c.twist, p) + (c.twist === 'line' ? (L ? ` with a ${outline(p)} outline` : `, 테두리 ${outline(p)}`) : ''), hex = L ? `sky ${p[2]}, distance ${p[3]}, ground ${p[4]}, light ${p[5]}, hero ${look}` : `하늘 ${p[2]}, 먼 곳 ${p[3]}, 땅 ${p[4]}, 빛 ${p[5]}, 주인공 ${look}`;
  return [rule(c), L ? `- Hero: ${hero(c)}, ${t(c, 'face')}` : `- 주인공: ${hero(c)}, ${t(c, 'face')} 태도`, `- ${L ? 'Movement' : '움직임'}: ${t(c, 'move')}`, `- ${L ? 'Material' : '재료'}: ${L ? '' : m[1][0] + ' — '}${m[3]}`, `- ${L ? 'Colours' : '색'}: ${p[1][L]} (${hex})`];
}
function text() {
  const list = kept.length ? kept : [now], one = list.length === 1;
  return (L ? ['Help me find an art style of my own for a game. Show pictures before words.', `Read this guide first and follow it from step 1. If you cannot open it, say so and use only what is below: ${D.skill}`, '',
    `## ${one ? 'The combination' : `${list.length} combinations`} I chose`, ...list.flatMap((c, i) => [`${one ? '' : `${i + 1}. `}${lines(c)[0]}`, ...lines(c).slice(1)]), '', '## Now',
    one ? '- Draw this one, plus two versions that each change only one thing: the material in one, what sets the hero apart in the other. Three pictures.' : `- Draw each combination once: ${list.length} pictures.`, '- Same scene and framing in all of them: the hero is up in the air, left of centre, heading for one bright round goal at the upper right, above a simple landscape. Wide 16:9.',
    '- If you can make images, make images. If not, draw them in SVG on one HTML page.', '- Show them numbered side by side, and again very small to check that the hero is seen first.', '- Give one good point and one worry for each, recommend one, then stop and ask me to choose.', '- Do not imitate a living artist or an existing game or character. Ask me before installing or paying for anything.', `- After I choose, ask once whether I want to add the picture to the public gallery. If yes, save it as a JPG and give me this page: ${D.share} . Do not upload it yourself.`]
  : ['나만의 게임 그림 스타일을 함께 찾아 줘. 말보다 그림을 먼저 보여 줘.', `먼저 이 안내서를 읽고 1단계부터 따라 줘. 못 열면 그렇다고 말하고 아래 글만으로 해 줘: ${D.skill}`, '',
    one ? '## 내가 고른 조합' : `## 내가 고른 조합 ${list.length}개`, ...list.flatMap((c, i) => [`${one ? '' : `${i + 1}. `}${lines(c)[0]}`, ...lines(c).slice(1)]), '', '## 지금 할 일',
    one ? '- 이 조합 한 장과, 한 가지만 바꾼 두 장을 그려 줘. 하나는 재료만, 하나는 주인공만 다른 점만 바꿔서 모두 세 장이야.' : `- 조합마다 한 장씩 모두 ${list.length}장을 그려 줘.`, '- 장면과 구도는 모두 똑같이 해 줘. 주인공은 가운데에서 조금 왼쪽 공중에 떠서 오른쪽 위의 둥글고 빛나는 목표로 가고 있어. 아래는 단순한 풍경이고 가로로 긴 16:9야.',
    '- 그림을 만들 수 있으면 그림으로, 없으면 SVG로 그려 HTML 한 장에 보여 줘.', '- 번호를 붙여 나란히 놓고, 아주 작게 줄인 것도 보여 줘. 주인공이 먼저 보이는지 확인할 거야.', '- 하나마다 좋은 점과 걸리는 점을 한 줄씩 적고, 하나를 추천한 뒤 멈추고 나에게 골라 달라고 해 줘.', '- 살아 있는 작가나 기존 게임, 캐릭터를 흉내 내지 마. 설치하거나 돈이 드는 일은 먼저 물어봐 줘.', `- 내가 고른 뒤에 한 번만, 그 그림을 공개 갤러리에 남길지 물어봐 줘. 남기겠다고 하면 JPG로 저장하고 이 주소를 알려 줘: ${D.share} 네가 직접 올리지는 마.`]).join('\n');
}
function show() {
  for (const k of keys) sel[k].value = now[k];
  at('stage').innerHTML = draw(now); at('rule').textContent = L ? cap(rule(now)) : rule(now);
  const m = item('material', now.material); at('stuff').src = D.img.replace('ID', m[0]); at('stuff-name').textContent = L ? cap(m[1][1]) : m[1][0]; at('stuff-tip').textContent = m[4][L];
  at('kept').replaceChildren(...kept.map((c, i) => { const li = document.createElement('li'), pic = document.createElement('button'), p = document.createElement('p'), x = document.createElement('button');
    pic.className = 'pic'; pic.innerHTML = draw(c); pic.setAttribute('aria-label', L ? `Open combination ${i + 1}` : `조합 ${i + 1} 다시 보기`); pic.onclick = () => { now = { ...c }; own.value = c.own || ''; show(); at('stage').scrollIntoView({ block: 'center' }); };
    p.textContent = `${i + 1}. ${rule(c)}`; x.className = 'text'; x.textContent = L ? 'Remove' : '빼기'; x.onclick = () => { kept.splice(i, 1); show(); }; li.append(pic, p, x); return li; }));
  at('none').hidden = kept.length > 0; at('many').textContent = kept.length ? `${kept.length}/6` : '';
  at('keep').disabled = kept.length >= 6 || kept.some((c) => same(c, now));
  at('brief').textContent = text(); at('said').textContent = '';
  try { localStorage.setItem(KEY, JSON.stringify({ now, kept })); } catch {}
}
keys.forEach((k) => { sel[k].onchange = () => { now = { ...now, [k]: sel[k].value }; if (k === 'hero') { now.own = ''; own.value = ''; } show(); }; });
own.oninput = () => { now = { ...now, own: own.value.trim() }; show(); };
at('shuffle').onclick = () => { const next = { ...now }; for (const k of keys) if (!holds[k].checked) { do next[k] = any(k); while (next[k] === now[k]); if (k === 'hero') { next.own = ''; own.value = ''; } } now = next; show(); };
at('keep').onclick = () => { kept.push({ ...now }); show(); };
show();
