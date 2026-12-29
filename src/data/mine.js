// The parts of a style of your own. Every slot changes the live preview (src/scripts/scene.js) and the text sent to the AI.
const b = (ko, en) => [ko, en];
export const HEROES = [
  ['egg', b('아직 깨기 싫은 달걀', 'an egg that is not ready to hatch')], ['boat', b('바다를 무서워하는 종이배', 'a paper boat afraid of the sea')], ['sock', b('짝을 찾아 떠난 양말', 'a sock looking for its other half')], ['cactus', b('안기고 싶은 선인장', 'a cactus that wants a hug')],
  ['snowman', b('여름을 보고 싶은 눈사람', 'a snowman who wants to see summer')], ['bulb', b('밤을 모으는 전구', 'a light bulb that collects nights')], ['bread', b('하늘을 날고 싶은 식빵', 'a slice of bread that wants to fly')], ['teapot', b('비밀을 못 참는 주전자', 'a teapot that cannot keep a secret')],
];
export const MOODS = [['grand', b('장엄한', 'grand')], ['cosy', b('포근한', 'cosy')], ['quiet', b('고요한', 'quiet')], ['deep', b('깊은', 'deep')], ['rough', b('투박한', 'rough')], ['bright', b('환한', 'bright')], ['lonely', b('쓸쓸한', 'lonely')], ['messy', b('어수선한', 'cluttered')]];
export const FACES = [['humble', b('하찮은', 'unimportant')], ['clumsy', b('서툰', 'clumsy')], ['smug', b('뻔뻔한', 'smug')], ['scared', b('겁 많은', 'timid')], ['brave', b('씩씩한', 'plucky')], ['easy', b('느긋한', 'easy-going')], ['serious', b('진지한', 'dead serious')], ['odd', b('엉뚱한', 'odd')]];
export const MOVES = [['bouncy', b('통통 튀는', 'bouncy')], ['glint', b('반짝이는', 'glinting')], ['heavy', b('묵직한', 'heavy')], ['wavy', b('흐느적거리는', 'swaying')], ['ticking', b('또각또각한', 'clicking step by step')], ['floating', b('둥실거리는', 'floating')]];
// id, name, preview treatment, how to describe it to an image model, what to watch for when a game is made from it
export const MATERIALS = [
  ['m-engraving', b('동판화', 'copperplate engraving'), 'lines', 'copperplate engraving, fine parallel hatching, one dark ink on aged paper, sparse gold leaf', b('선이 촘촘해 작은 화면에서 뭉칩니다. 주인공 둘레는 비워 둡니다.', 'Dense lines clog on small screens. Keep the space around the hero empty.')],
  ['m-embroidery', b('자수', 'embroidery'), 'stitch', 'hand embroidery on linen photographed close, running stitches, felt patches with visible seams, small knots and sequins', b('실이 한 땀씩 나타나게 하면 움직임이 쉬워집니다.', 'Let thread appear stitch by stitch and motion becomes easy.')],
  ['m-riso', b('세 가지 잉크 판화', 'three-ink print'), 'grain', 'three-ink risograph print, flat cut-out shapes, coarse grain, slight misregistration', b('색을 세 가지로 끝까지 지켜야 힘이 납니다.', 'It only works if you hold to three colours.')],
  ['m-nacre', b('자개', 'mother-of-pearl inlay'), 'pieces', 'mother-of-pearl inlay on polished black lacquer, iridescent shell pieces joined by fine gold lines', b('바탕이 어두워 밝은 곳에서 잘 보이는지 확인합니다.', 'The dark ground needs a check in daylight.')],
  ['m-stone', b('돌에 그린 그림', 'painting on stone'), 'rough', 'earth pigments painted by hand on a rough stone slab, chalk and charcoal, visible cracks and grain', b('돌결은 움직이지 않게 두고 그림만 움직입니다.', 'Keep the stone grain still and move only the paint.')],
  ['m-stained-glass', b('스테인드글라스', 'stained glass'), 'pieces', 'stained glass window, coloured glass pieces, dark lead lines, light shining through', b('검은 납선이 많아지면 주인공이 묻힙니다.', 'Too many lead lines will bury the hero.')],
  ['m-woodblock', b('목판화', 'woodblock print'), 'lines', 'multi-block woodcut print on soft paper, visible wood grain, tapered carved outlines, hand-wiped gradients', b('넓은 색면이 많아 장면을 빨리 만들 수 있습니다.', 'Large flat areas make scenes quick to build.')],
  ['m-crayon', b('크레용', 'crayon'), 'rough', 'wax crayon and oil pastel on rough paper, thick waxy strokes, paper showing through, wobbly confident shapes', b('두세 장을 번갈아 보여 주면 선이 살아 움직입니다.', 'Swapping two or three drawings makes the lines come alive.')],
  ['m-porcelain', b('청화백자', 'blue and white porcelain'), 'grain', 'blue and white glazed porcelain, cobalt brush painting of varying strength, glossy glaze', b('파란색 하나의 짙고 옅음으로 거리를 나눕니다.', 'Distance comes from strong and weak tones of one blue.')],
  ['m-shadow', b('가죽 그림자극', 'leather shadow puppets'), 'pieces', 'leather shadow puppets, punched patterns, translucent dyed leather on a glowing cloth screen, visible rods and joints', b('관절로 움직여 적은 그림으로 연기가 됩니다.', 'Joints do the acting, so few drawings are needed.')],
  ['m-pressed-flower', b('누른 꽃', 'pressed flowers'), 'grain', 'collage of real pressed flowers, leaves, seeds and thin grasses on handmade paper', b('모양이 여려 게임의 위험한 것은 따로 또렷하게 합니다.', 'Shapes are delicate, so make dangers clearly different.')],
  ['m-mosaic', b('타일 모자이크', 'tile mosaic'), 'pieces', 'mosaic of small irregular ceramic and stone tiles, visible grout, some gold glass tiles', b('조각이 뒤집히고 흩어지는 효과가 잘 어울립니다.', 'Tiles that flip and scatter suit it well.')],
];
// The one place where the hero breaks the rule of its world.
export const TWISTS = [['colour', b('다른 색', 'a different colour')], ['dull', b('반짝이지 않는 모습', 'dull and plain')], ['line', b('굵은 테두리', 'drawn with a thick outline')], ['light', b('스스로 빛나는 모습', 'glowing by itself')], ['space', b('텅 빈 자리에 있는 모습', 'surrounded by empty space')], ['real', b('사진처럼 진짜 같은 모습', 'real, like a photograph')]];
// Only the 'colour' twist gives the hero a colour of its own, so the hero always breaks one rule and not two.
export const heroColour = (twist, p) => ({ colour: p[6], dull: '#8c8984', light: p[5] }[twist] || p[3]);
const bright = (h) => [1, 3, 5].reduce((n, i, k) => n + parseInt(h.slice(i, i + 2), 16) * [.3, .59, .11][k], 0);
export const outline = (p) => bright(p[2]) < 110 ? '#fff6e0' : '#101114';
// id, name, sky, far, ground, light, hero
export const PALETTES = [
  ['ink-coral', b('남색과 산호색', 'indigo and coral'), '#f1e6cf', '#8b93b8', '#2c3a75', '#d9a52b', '#f0503c'], ['teal-gold', b('청록과 금색', 'teal and gold'), '#0f4a50', '#3f7a62', '#0b3338', '#e8b64a', '#f27d5b'],
  ['ochre-blue', b('황토와 파랑', 'ochre and blue'), '#e09a2b', '#a9502a', '#1c46b8', '#fbf4e4', '#221f1d'], ['plum-mint', b('자두색과 민트', 'plum and mint'), '#3a1f45', '#6d3f70', '#7fd0b4', '#fbe3a2', '#ff8f6b'],
  ['grey-red', b('회색과 빨강', 'grey and red'), '#d9d9d6', '#a0a2a3', '#4b4e52', '#ffffff', '#d4231f'], ['rose-green', b('분홍과 진초록', 'rose and deep green'), '#f3b7b4', '#c9737c', '#1f5140', '#fff1d0', '#f2c832'],
  ['sky-brown', b('하늘색과 밤색', 'sky blue and chestnut'), '#a9d9e6', '#7ea38c', '#6b4129', '#fff8dc', '#e8622c'], ['night-lime', b('밤색 하늘과 연두', 'midnight and lime'), '#11142e', '#2f3566', '#1b2147', '#e9ecff', '#c3ee3c'],
];
export const SKILL = 'https://raw.githubusercontent.com/tiny-solver/game-art-styles/main/skills/find-my-art-style/SKILL.md';
export const SKILL_PAGE = 'https://github.com/tiny-solver/game-art-styles/tree/main/skills/find-my-art-style';
