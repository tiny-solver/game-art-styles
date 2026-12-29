// The time line. One early, well-known game per style; "early" never means "first". Years were checked on Wikipedia and Steam on 2026-12-29.
// Arts older than games. `id` is used by FED: which arts each style draws on. [] means it was born inside the machine.
const b = (ko, en) => [ko, en];
export const ARTS = [
  { id: 'paint', name: b('회화', 'Painting'), when: b('수만 년 전 동굴 벽에서', 'On cave walls, tens of thousands of years ago'), gave: b('빛과 색으로 분위기를 만들고, 먼 곳을 흐리게 그리는 법', 'Mood through light and colour, and haze for distance') },
  { id: 'craft', name: b('인형극과 공예', 'Puppetry and craft'), when: b('기원전 5세기 그리스 기록에도 나옴', 'Recorded in Greece by the 5th century BC'), gave: b('손으로 만든 작은 세계를 움직이는 즐거움', 'The pleasure of moving a small handmade world') },
  { id: 'print', name: b('판화와 만화', 'Prints and comics'), when: b('17세기 우키요에가 널리 퍼짐', 'Ukiyo-e prints spread from the 17th century'), gave: b('굵은 선과 적은 색만으로 읽히는 그림', 'Pictures that read with bold lines and few colours') },
  { id: 'film', name: b('사진과 영화', 'Photography and film'), when: b('1827년 무렵의 사진, 1895년의 영화 상영', 'A photograph from around 1827, film screenings in 1895'), gave: b('렌즈, 조명, 장면을 잇는 편집', 'Lenses, lighting and cutting between shots') },
  { id: 'anim', name: b('만화영화', 'Animation'), when: b('1908년 「팡타스마고리」', 'Fantasmagorie, 1908'), gave: b('늘이고 줄여 성격을 보여 주는 움직임', 'Movement that stretches and squashes to show character') },
];
// How the older arts already fed each other. [from, to, what]
export const CROSS = [
  ['craft', 'anim', b('그림자 인형극의 검은 인형이 1926년 장편 만화영화 「아흐메드 왕자의 모험」으로 이어졌습니다.', 'Shadow puppets led to the 1926 animated feature The Adventures of Prince Achmed.')],
  ['print', 'anim', b('만화의 선과 과장된 표정이 움직이기 시작했습니다.', 'The lines and exaggerated faces of comics began to move.')],
  ['paint', 'film', b('화가가 쓰던 구도와 명암을 촬영감독이 이어받았습니다.', 'Cinematographers took up the painter’s composition and shading.')],
  ['film', 'anim', b('필름에 한 장씩 찍는 방법이 그림을 움직이게 했습니다.', 'Shooting one frame at a time on film set drawings in motion.')],
];
export const FED = {
  'pixel-art': ['craft'], 'one-bit': ['print'], 'lit-pixel': ['film'], 'hd-2d': ['craft', 'film'], voxel: ['craft'], 'sprite-stack': ['craft'], 'neon-vector': [],
  'rubber-hose': ['anim'], watercolor: ['paint'], 'ink-wash': ['paint'], 'live-illustration': ['print', 'craft'], 'pop-graphic': ['print'], 'painted-2d': ['paint', 'anim'], silhouette: ['craft', 'film'],
  'ps1-retro': [], 'low-poly': [], 'minimal-isometric': ['print', 'craft'], 'cel-anime': ['anim', 'print'], 'storybook-toon': ['anim', 'paint'], 'comic-ink': ['print'], 'line-art': ['print'], 'painterly-3d': ['paint'],
  'hero-shapes': ['anim', 'print'], 'toy-3d': ['craft', 'anim'], 'glossy-puzzle': ['craft'], 'photoreal-cinematic': ['film'], 'dark-fantasy': ['paint', 'film'], 'neon-cyberpunk': ['film'], 'retro-scifi': ['film'], 'sports-broadcast': ['film'],
  'strategy-map': ['craft', 'paint'], 'city-miniature': ['craft'], papercraft: ['craft'], clay: ['craft', 'anim'],
};
// [title, lead, [[year, game, style, note]]]
export const ERAS = [
  [b('1958–1989 기계가 그릴 수 있는 만큼', '1958–1989: as much as the machine could draw'), b('화풍은 고르는 것이 아니라 기계가 허락하는 것이었습니다.', 'A style was not chosen. It was whatever the machine allowed.'), [
    [1958, 'Tennis for Two', null, b('오실로스코프의 빛으로 공 하나를 그렸습니다.', 'One ball, drawn with the light of an oscilloscope.')],
    [1978, 'Space Invaders', 'pixel-art', b('점 몇 개로 외계인의 얼굴을 만들었습니다.', 'A handful of dots became an alien’s face.')],
    [1979, 'Asteroids', 'neon-vector', b('점 대신 빛나는 선으로 우주를 그렸습니다.', 'Space, drawn in glowing lines instead of dots.')],
    [1986, 'Dark Castle', 'one-bit', b('흑백 매킨토시에서 점의 간격으로 어둠을 그렸습니다.', 'On a black-and-white Macintosh, spacing the dots made the dark.')],
    [1989, 'SimCity', 'city-miniature', b('위에서 내려다본 도시가 게임판이 됐습니다.', 'A city seen from above became the board.')]]],
  [b('1990년대 입체가 들어오다', 'The 1990s: solids arrive'), b('같은 시기에 어떤 게임은 다면체를, 어떤 게임은 진짜 점토를 화면에 넣었습니다.', 'While some games drew polygons, others photographed real clay.'), [
    [1991, 'Civilization', 'strategy-map', b('보드게임의 지도가 살아 움직였습니다.', 'The board-game map came alive.')],
    [1992, 'Virtua Racing', 'low-poly', b('색칠한 면 몇 개로 속도를 보여 줬습니다.', 'A few flat-coloured faces were enough for speed.')],
    [1993, 'ClayFighter', 'clay', b('점토 인형을 한 장씩 찍어 싸우게 했습니다.', 'Clay figures, photographed frame by frame, then made to fight.')],
    [1993, 'FIFA International Soccer', 'sports-broadcast', b('축구를 중계 화면처럼 비스듬히 보여 줬습니다.', 'Football seen at an angle, closer to a broadcast.')],
    [1996, 'Resident Evil', 'ps1-retro', b('고정된 카메라와 거친 입체가 공포가 됐습니다.', 'Fixed cameras and rough solids turned into fear.')],
    [1997, 'Blade Runner', 'neon-cyberpunk', b('비 내리는 영화 속 도시를 걸어 다니게 했습니다.', 'You could walk through the film’s rainy city.')]]],
  [b('2000년대 진짜 같지 않아도 된다', 'The 2000s: it need not look real'), b('기계가 현실에 다가가자, 일부러 그림으로 돌아가는 게임이 나왔습니다.', 'As machines closed in on reality, some games chose to be drawings again.'), [
    [2000, 'Jet Set Radio', 'cel-anime', b('입체에 만화의 테두리와 그늘을 입혔습니다.', 'Solids put on a cartoon’s outlines and shadows.')],
    [2000, 'Paper Mario', 'papercraft', b('종이 인물이 입체 무대를 돌아다녔습니다.', 'Paper people wandered a solid stage.')],
    [2000, 'Bejeweled', 'glossy-puzzle', b('보석의 반짝임이 누르고 싶게 만들었습니다.', 'The sparkle of gems made you want to press.')],
    [2002, 'The Legend of Zelda: The Wind Waker', 'storybook-toon', b('큰 눈의 주인공이 동화책 같은 바다를 건넜습니다.', 'A big-eyed hero sailed a storybook sea.')],
    [2006, 'Ōkami', 'ink-wash', b('붓으로 화면에 직접 그리는 일이 놀이가 됐습니다.', 'Painting on the screen became the play.')],
    [2007, 'Odin Sphere', 'painted-2d', b('모두가 3D로 갈 때 큰 2D 그림을 지켰습니다.', 'Large 2D paintings, while everyone else went 3D.')],
    [2007, 'Team Fortress 2', 'hero-shapes', b('20세기 광고 그림에서 한눈에 읽히는 몸을 배웠습니다.', 'It learned readable bodies from 20th-century commercial illustration.')],
    [2007, 'Uncharted: Drake’s Fortune', 'photoreal-cinematic', b('모험 영화 한 편을 직접 해 보는 느낌을 노렸습니다.', 'It aimed for an adventure film you could play.')],
    [2007, 'The Witcher', 'dark-fantasy', b('소설의 어둡고 질척한 중세를 옮겼습니다.', 'It brought over the dark, muddy world of the novels.')],
    [2009, '3D Dot Game Heroes', 'voxel', b('옛 도트를 정육면체로 바꿔 세웠습니다.', 'Old pixels stood up as cubes.')],
    [2009, 'Borderlands', 'comic-ink', b('질감 위에 만화의 잉크 선을 그렸습니다.', 'Comic-book ink, drawn over the textures.')]]],
  [b('2010년대 저마다의 화풍', 'The 2010s: everyone finds a look'), b('작은 팀과 휴대폰이 화풍의 수를 늘렸습니다.', 'Small teams and phones multiplied the styles.'), [
    [2010, 'LIMBO', 'silhouette', b('검은 형태와 안개만 남겼습니다.', 'Only black shapes and fog were left.')],
    [2011, 'Ore no Imōto ga Konna ni Kawaii Wake ga Nai Portable', 'live-illustration', b('그림 한 장을 잘라 움직이는 Live2D를 썼습니다.', 'It used Live2D to move a single cut-up drawing.')],
    [2012, 'Clash of Clans', 'toy-3d', b('작은 화면에서도 읽히는 장난감 같은 마을입니다.', 'A toy-like village that reads on a small screen.')],
    [2012, 'Dishonored', 'painterly-3d', b('유화 같은 면으로 도시의 병을 그렸습니다.', 'A sick city, painted in oil-like planes.')],
    [2014, 'Monument Valley', 'minimal-isometric', b('일본 판화와 조각에서 고요한 건축을 배웠습니다.', 'It learned quiet architecture from Japanese prints and sculpture.')],
    [2014, 'Alien: Isolation', 'retro-scifi', b('1979년 영화가 상상한 미래로 돌아갔습니다.', 'It went back to the future as a 1979 film imagined it.')],
    [2016, 'Persona 5', 'pop-graphic', b('메뉴까지 포스터처럼 디자인했습니다.', 'Even the menus were designed like posters.')],
    [2017, 'Cuphead', 'rubber-hose', b('1930년대 만화영화를 다시 살려 냈습니다.', 'The cartoons of the 1930s, brought back.')],
    [2018, 'OCTOPATH TRAVELER', 'hd-2d', b('도트와 입체를 한 화면에 섞고 HD-2D라 불렀습니다.', 'It mixed pixels with solids and called it HD-2D.')],
    [2018, 'GRIS', 'watercolor', b('수채가 번지며 색이 돌아오는 이야기입니다.', 'Colour returns as the watercolour spreads.')]]],
  [b('2020년대 섞고, 되살리고', 'The 2020s: mix and revive'), b('옛 한계가 이제는 고르는 취향이 됐습니다.', 'Old limits are now a matter of taste.'), [
    [2021, 'Sable', 'line-art', b('가는 펜 선으로 빈 사막을 채웠습니다.', 'Fine pen lines fill an empty desert.')],
    [2026, 'REPLACED', 'lit-pixel', b('도트에 영화의 조명을 비췄습니다.', 'Film lighting, thrown onto pixels.')],
    [2026, 'Wee Boats', 'sprite-stack', b('얇은 그림을 쌓은 섬 사이로 배를 몹니다.', 'Sail between islands built from stacked drawings.')]]],
];
