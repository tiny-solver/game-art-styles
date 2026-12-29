// The family tree: roots, one trunk, boughs, twigs, then every style exactly once as a leaf.
// The question at each fork is "what makes the shape on screen?". This is one reading, not settled history.
// `early` is an early, well-known game for that branch, not a claim that it was the first.
// `mix` lists styles that also borrow from another branch: [branch id, [ko, en]].
export const ROOTS = [['회화', 'Painting'], ['판화와 만화', 'Prints and comics'], ['인형극과 공예', 'Puppetry and craft'], ['만화영화', 'Animation'], ['사진과 영화', 'Photography and film']];
const n = (id, name, early, kids) => ({ id, name, early, kids });
export const TREE = n('trunk', ['화면에 뜬 빛', 'Light on a screen'], ['Tennis for Two', 1958], [
  n('dots', ['점을 찍는다', 'Place dots'], ['Space Invaders', 1978], [
    n('flat', ['평평한 점', 'Flat dots'], null, ['pixel-art', 'one-bit', 'lit-pixel']),
    n('deep', ['입체 속의 점', 'Dots in depth'], null, ['hd-2d', 'voxel'])]),
  n('glow', ['빛나는 선을 긋는다', 'Draw with light'], ['Asteroids', 1979], ['neon-vector']),
  n('hand', ['손으로 그린다', 'Draw by hand'], ["Dragon's Lair", 1983], [
    n('ink', ['선이 앞선다', 'Line leads'], null, ['rubber-hose', 'watercolor', 'ink-wash', 'live-illustration', 'pop-graphic']),
    n('tone', ['면과 빛이 앞선다', 'Tone leads'], null, ['painted-2d', 'silhouette'])]),
  n('solid', ['입체를 세운다', 'Build solids'], ['I, Robot', 1984], [
    n('bare', ['면을 드러낸다', 'Show the planes'], null, ['ps1-retro', 'low-poly', 'minimal-isometric']),
    n('drawn', ['그림처럼 보이게', 'Make it a drawing'], ['Jet Set Radio', 2000], ['cel-anime', 'storybook-toon', 'comic-ink', 'line-art', 'painterly-3d']),
    n('bold', ['모양을 과장한다', 'Push the shapes'], ['Team Fortress 2', 2007], ['hero-shapes', 'toy-3d', 'glossy-puzzle']),
    n('real', ['진짜처럼', 'Make it real'], ['Crysis', 2007], ['photoreal-cinematic', 'dark-fantasy', 'neon-cyberpunk', 'retro-scifi', 'sports-broadcast']),
    n('model', ['작은 모형처럼', 'Make it a model'], ['LittleBigPlanet', 2008], ['strategy-map', 'city-miniature', 'papercraft', 'clay'])]),
]);
export const MIX = {
  'hd-2d': ['solid', ['3D 배경', '3D scenery']], voxel: ['solid', ['쌓아 만든 입체', 'solids built by stacking']], 'lit-pixel': ['real', ['현실처럼 계산한 빛', 'light calculated as in life']],
  'live-illustration': ['solid', ['입체처럼 휘는 그림판', 'artwork bent like a solid']], 'comic-ink': ['ink', ['굵은 잉크 선', 'heavy ink lines']], 'line-art': ['ink', ['가는 펜 선', 'fine pen lines']], 'painterly-3d': ['tone', ['붓 자국', 'brush marks']],
};
export const leaves = (t) => (typeof t === 'string' ? [t] : t.kids.flatMap(leaves));
