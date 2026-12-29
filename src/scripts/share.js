import { L, rule, draw, unpack, mine, KEYS } from './combo.js';
const at = (id) => document.getElementById(id), API = document.querySelector('.share').dataset.api, form = at('form'), said = at('said'), send = form.querySelector('button.main');
const say = (p, t, bad) => { p.textContent = t; p.classList.toggle('bad', !!bad); };
// Only simple cross-site requests: text/plain, and the server reads the JSON itself.
const post = (path, b) => fetch(API + path, { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify(b), signal: AbortSignal.timeout(30000) });

// The picture is redrawn here as a JPEG, which leaves its location and device data behind.
let image = '';
async function take(f) {
  if (!f) return; say(said, '');
  const url = URL.createObjectURL(f), im = new Image();
  try {
    im.src = url; await im.decode();
    const w0 = im.naturalWidth || 1600, h0 = im.naturalHeight || 900; if (Math.min(w0, h0) < 200) throw 'small';
    let k = Math.min(1, 1600 / Math.max(w0, h0)), blob, q = .88; if (f.type === 'image/svg+xml') k = 1600 / Math.max(w0, h0);
    const c = document.createElement('canvas');
    for (;;) {
      c.width = Math.round(w0 * k); c.height = Math.round(h0 * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
      blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', q)); if (!blob) throw 0;
      if (blob.size <= 650_000) break; if (q > .6) q -= .1; else { k *= .8; q = .8; }
    }
    if (Math.min(c.width, c.height) < 200) throw 'small';
    const src = await new Promise((r, no) => { const d = new FileReader(); d.onload = () => r(d.result); d.onerror = no; d.readAsDataURL(blob); });
    image = src.slice(src.indexOf(',') + 1); at('pic').src = src; at('pic').hidden = false; at('hint').hidden = true;
  } catch (e) { say(said, e === 'small' ? (L ? 'That picture is too small. Choose one at least 200 pixels on each side.' : '그림이 너무 작습니다. 가로와 세로가 200픽셀 이상인 그림을 골라 주세요.') : L ? 'That file could not be opened as a picture. Save it as JPG or PNG, or paste a screenshot.' : '그림으로 열 수 없는 파일입니다. JPG나 PNG로 저장하거나 스크린샷을 붙여 넣어 주세요.', true); }
  finally { URL.revokeObjectURL(url); }
}
at('file').onchange = (e) => take(e.target.files[0]);
addEventListener('paste', (e) => { const f = [...(e.clipboardData?.files || [])].find((x) => x.type.startsWith('image/')); if (f) { e.preventDefault(); take(f); at('drop').scrollIntoView({ block: 'center' }); } });
for (const n of ['dragover', 'drop']) at('drop').addEventListener(n, (e) => { e.preventDefault(); if (n === 'drop') take(e.dataTransfer.files[0]); });

// Combinations: the one in the address first, then those kept in this browser.
const { now, kept } = mine(), same = (a, b) => KEYS.every((k) => a[k] === b[k]) && (a.own || '') === (b.own || ''), combos = [unpack(location.hash), ...kept, kept.length ? null : now].filter(Boolean).filter((c, i, a) => a.findIndex((x) => same(x, c)) === i);
at('combos').append(...[...combos, null].map((c, i) => {
  const l = document.createElement('label'), r = Object.assign(document.createElement('input'), { type: 'radio', name: 'combo', value: String(i), checked: i === 0 }), s = document.createElement('span');
  if (c) { const p = document.createElement('i'); p.className = 'pic'; p.innerHTML = draw(c); l.append(r, p); s.textContent = rule(c); } else { l.append(r); s.textContent = L ? 'Another combination, or none' : '다른 조합이거나 없음'; }
  l.append(s); return l;
}));
const picked = (n) => form.querySelector(`[name=${n}]:checked`)?.value;
form.querySelectorAll('[name=who]').forEach((r) => { r.onchange = () => { at('name-row').hidden = picked('who') !== 'name'; if (picked('who') === 'name') at('name').focus(); }; });

const KEEP = 'gas.sent'; let keys = []; try { keys = JSON.parse(localStorage.getItem(KEEP)) || []; } catch {}
const store = () => { try { localStorage.setItem(KEEP, JSON.stringify(keys)); } catch {} at('keys').replaceChildren(...keys.map((k) => Object.assign(document.createElement('option'), { value: k }))); };
store();
const WHY = { agree: ['필수 항목 셋을 확인해 주세요.', 'Please confirm the three required items.'], image: ['그림을 읽지 못했습니다. 다른 그림이나 스크린샷으로 해 주세요.', 'The picture could not be read. Try another picture or a screenshot.'], big: ['그림이 너무 큽니다. 스크린샷으로 해 주세요.', 'The picture is too large. Try a screenshot.'], busy: ['짧은 시간에 여러 번 보냈습니다. 한 시간 뒤 다시 보내 주세요.', 'Too many at once. Try again in an hour.'], full: ['확인을 기다리는 그림이 많아 지금은 받지 못합니다. 며칠 뒤 다시 보내 주세요.', 'Too many pictures are waiting. Please try again in a few days.'] };
form.onsubmit = async (e) => {
  e.preventDefault(); const stop = (t, el) => { say(said, t, true); el?.focus(); };
  if (!image) return stop(L ? 'Choose a picture first.' : '먼저 그림을 골라 주세요.', at('file'));
  if (!picked('tool')) return stop(L ? 'Choose the AI that drew it.' : '그려 준 AI를 골라 주세요.', form.querySelector('[name=tool]'));
  const name = picked('who') === 'name' ? at('name').value.trim() : ''; if (picked('who') === 'name' && !name) return stop(L ? 'Enter a name, or choose Anonymous.' : '이름을 적거나 익명을 골라 주세요.', at('name'));
  const agree = Object.fromEntries([...form.querySelectorAll('[data-agree]')].map((c) => [c.dataset.agree, c.checked])), miss = ['mine', 'show', 'age'].find((k) => !agree[k]);
  if (miss) return stop(WHY.agree[L], form.querySelector(`[data-agree=${miss}]`));
  const c = combos[picked('combo')]; send.disabled = true; say(said, L ? 'Sending' : '보내는 중');
  try {
    const r = await post('', { image, name, own: c?.own || '', combo: c ? Object.fromEntries(KEYS.map((k) => [k, c[k]])) : {}, tool: picked('tool'), agree, website: form.website.value });
    const j = await r.json().catch(() => ({})); if (!r.ok || !j.key) return stop((WHY[j.error] || (r.status === 413 ? WHY.big : ['보내지 못했습니다. 잠시 뒤 다시 눌러 주세요.', 'Not sent. Please try again shortly.']))[L]);
    keys = [j.key, ...keys].slice(0, 30); store(); at('num').textContent = j.key; form.hidden = true; at('done').hidden = false; at('done').focus();
  } catch { stop(L ? 'Not sent. Check your connection and press Send again. Everything is still here.' : '보내지 못했습니다. 연결을 확인하고 다시 눌러 주세요. 적은 내용은 그대로 있습니다.'); }
  finally { send.disabled = false; }
};
at('copy-num').onclick = async (e) => { try { await navigator.clipboard.writeText(at('num').textContent); e.currentTarget.textContent = L ? 'Copied' : '복사했습니다'; } catch { getSelection().selectAllChildren(at('num')); } };
at('off').onsubmit = async (e) => {
  e.preventDefault(); const k = at('key').value.trim(), p = at('off-said'); if (!k) return say(p, L ? 'Enter the number.' : '번호를 넣어 주세요.', true);
  const b = at('off').querySelector('button'); b.disabled = true;
  try { const r = await post('/remove', { key: k }); if (r.ok) { keys = keys.filter((x) => x.replace(/-/g, '') !== k.toUpperCase().replace(/[^A-Z0-9]/g, '')); store(); at('key').value = ''; say(p, L ? 'Removed.' : '내렸습니다.'); } else say(p, r.status === 404 ? (L ? 'No picture has that number. It may already be removed.' : '그 번호의 그림이 없습니다. 이미 내렸을 수도 있습니다.') : r.status === 429 ? WHY.busy[L] : L ? 'Not removed. Please try again shortly.' : '내리지 못했습니다. 잠시 뒤 다시 눌러 주세요.', true); }
  catch { say(p, L ? 'Not removed. Check your connection.' : '내리지 못했습니다. 연결을 확인해 주세요.', true); } finally { b.disabled = false; }
};
