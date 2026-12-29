const L = document.documentElement.dataset.l === 'en' ? 1 : 0, out = document.getElementById('brief'), said = document.getElementById('said');
// The app links only fill the input box; the person still sends. A web page cannot see which apps are installed,
// so when the page keeps focus after a press we explain what to do instead of jumping to the web version.
const APPS = {
  claude: { name: 'Claude', open: (q) => `claude://claude.ai/new?q=${q}`, web: (q) => `https://claude.ai/new?q=${q}`, site: 'Claude', get: 'https://claude.com/download' },
  codex: { name: 'Codex', open: (q) => `codex://threads/new?prompt=${q}`, web: (q) => `https://chatgpt.com/?prompt=${q}`, site: 'ChatGPT', get: 'https://chatgpt.com/download/' },
  // Antigravity has no documented link that fills a prompt yet. Add `open` here when it does.
  antigravity: { name: 'Antigravity', get: 'https://antigravity.google/download' },
};
const at = (id) => document.getElementById(id), help = at('help'), paste = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘V' : 'Ctrl+V';
// Copying needs a press, so a failed copy later must not hide one that already worked.
let copied = '';
const copy = async () => { const t = out.textContent; try { await navigator.clipboard.writeText(t); copied = t; } catch {} return copied === t; };
const tell = (ok) => { at('help-said').classList.toggle('bad', !ok); at('help-said').textContent = ok ? (L ? 'The text is copied and ready to paste.' : '글을 복사해 뒀습니다. 바로 붙여 넣으면 됩니다.') : L ? 'Not copied yet. Press “Copy text” here first.' : '아직 복사되지 않았습니다. 여기서 ‘글 복사’를 먼저 눌러 주세요.'; };
let shown = 'claude';
function explain(id, tried) {
  shown = id; const a = APPS[id];
  at('help-title').textContent = !a.open ? (L ? 'Paste it into Antigravity' : 'Antigravity에는 직접 붙여 넣으세요') : tried ? (L ? `Did the ${a.name} app open?` : `${a.name} 앱이 열리지 않았나요?`) : L ? `Use the ${a.name} app` : `${a.name} 앱 쓰기`;
  at('help-why').textContent = !a.open ? (L ? 'It has no link yet that fills in the text for you.' : '아직 글을 자동으로 채워 여는 방법이 없습니다.')
    : help.dataset[L ? 'en' : 'ko'].replaceAll('%s', a.site);
  const app = L ? [`Install ${a.name} and open it.`, 'Start a new chat.', `Click the box where you type a message, press ${paste}, then send.`] : [`${a.name}를 설치하고 엽니다.`.replace('Codex를', 'Codex(ChatGPT 데스크톱 앱)을'), '새 대화를 시작합니다.', `메시지를 쓰는 빈칸을 누르고 ${paste}로 붙여 넣은 뒤 보냅니다.`];
  at('help-steps').replaceChildren(...app.map((t) => Object.assign(document.createElement('li'), { textContent: t })));
  at('help-get').textContent = L ? `Get ${a.name}` : `${a.name} 앱 받기`; at('help-get').href = a.get;
  at('help-web').hidden = !a.web; at('help-web').textContent = a.web ? (L ? `Continue on the web anyway` : `그래도 웹 ${a.site}로 가기`) : '';
  document.querySelectorAll('[data-help]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.help === id));
  if (!help.open) help.showModal();
  copy().then(tell);
}
document.querySelectorAll('[data-app]').forEach((b) => { b.onclick = () => {
  const a = APPS[b.dataset.app]; if (!a.open) return explain(b.dataset.app);
  const q = encodeURIComponent(out.textContent); copy();
  said.textContent = L ? `Opening the ${a.name} app. If your browser asks, allow it.` : `${a.name} 앱을 여는 중입니다. 브라우저가 물으면 허용해 주세요.`;
  const left = () => { clearTimeout(wait); removeEventListener('blur', left); document.removeEventListener('visibilitychange', left); };
  const wait = setTimeout(() => { left(); said.textContent = ''; explain(b.dataset.app, true); }, 2500);
  addEventListener('blur', left); document.addEventListener('visibilitychange', left); location.href = a.open(q);
}; });
at('noapp').onclick = () => explain(shown); at('help-copy').onclick = () => copy().then(tell); at('help-close').onclick = () => help.close(); help.onclick = (e) => { if (e.target === help) help.close(); };
document.querySelectorAll('[data-help]').forEach((b) => { b.onclick = () => explain(b.dataset.help); });
at('help-web').onclick = () => { open(APPS[shown].web(encodeURIComponent(out.textContent)), '_blank', 'noopener'); at('help-said').classList.remove('bad'); at('help-said').textContent = L ? `Opened a new tab. If the box in the middle is empty, click it and press ${paste}.` : `새 탭을 열었습니다. 가운데 입력 칸이 비어 있으면 그 칸을 누르고 ${paste}로 붙여 넣으세요.`; };
document.getElementById('copy').onclick = async () => { try { await navigator.clipboard.writeText(out.textContent); said.textContent = L ? 'Copied' : '복사했습니다'; } catch { getSelection().selectAllChildren(out); said.textContent = L ? 'Text selected. Copy it with your keyboard.' : '글을 선택했습니다. 키보드로 복사하세요.'; } };
