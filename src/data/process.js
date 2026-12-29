// How one scene travels from an idea to the screen in games, animation and film. Studios differ; this is the common order.
// Pictures are AI drawings of the same scene, never photos of a real production.
const b = (ko, en) => [ko, en];
export const FIELDS = [['game', b('게임', 'Games')], ['anim', b('애니메이션', 'Animation')], ['film', b('영화', 'Film')]];
// STEPS: id, name, the question it answers, optional shared picture, then per field { pic, out: what comes out, how }
export const STEPS = [
  { id: 'aim', name: b('기준 잡기', 'Set the aim'), ask: b('보는 사람이 무엇을 느껴야 하나?', 'What should people feel?'), pic: 'step-aim',
    note: b('참고 자료를 모으고 느낌을 짧은 말로 정합니다. 이 말이 뒤의 모든 그림을 고르는 잣대가 됩니다.', 'Gather references and put the feeling into a few words. Every later picture is judged against them.'),
    game: { out: b('무드보드와 핵심 원칙', 'Mood board and pillars'), how: b('손에 쥐고 할 놀이가 무엇인지와 함께 정합니다.', 'Decided together with what the player will be doing.') },
    anim: { out: b('무드보드와 이야기 초안', 'Mood board and story draft'), how: b('이야기를 다듬는 동안 인물과 세계의 생김새를 함께 찾습니다.', 'The look of the characters and world is found while the story is still moving.') },
    film: { out: b('대본 분석과 장소 답사', 'Script breakdown and location scouting'), how: b('대본에서 장소, 소품, 시간대를 뽑고 실제 장소를 보러 갑니다.', 'Places, props and times of day are pulled from the script, then real places are visited.') } },
  { id: 'explore', name: b('넓게 그려 보기', 'Explore widely'), ask: b('다르게 보일 수는 없나?', 'How else could it look?'), pic: 'step-explore',
    note: b('작고 빠른 그림으로 여러 갈래를 펼친 뒤 하나를 고릅니다. 가장 싸게 틀릴 수 있는 때입니다.', 'Small, quick drawings open many directions before one is chosen. Being wrong is cheapest here.'),
    game: { out: b('컨셉아트', 'Concept art'), how: b('작게 줄여도, 움직이는 중에도 알아보이는지 살핍니다.', 'Checked for whether it still reads when small and moving.') },
    anim: { out: b('비주얼 개발 그림', 'Visual development art'), how: b('표정과 몸짓이 잘 나오는 모양인지 살핍니다.', 'Checked for whether the shapes can act.') },
    film: { out: b('컨셉아트와 스토리보드', 'Concept art and storyboards'), how: b('실제로 지을 부분과 컴퓨터로 채울 부분을 나누기 시작합니다.', 'The split between what is built and what is added by computer begins.') } },
  { id: 'rules', name: b('규칙으로 묶기', 'Turn it into rules'), ask: b('여럿이 그려도 한 사람이 그린 것 같나?', 'Will many hands look like one?'),
    note: b('고른 그림을 다른 사람도 따라 할 수 있는 규칙으로 바꿉니다.', 'The chosen picture becomes rules other people can follow.'),
    game: { pic: 'game-rules', out: b('아트 바이블', 'Art bible'), how: b('모양, 색, 재질의 규칙과 하면 안 되는 예를 모읍니다.', 'Rules for shape, colour and material, with examples of what not to do.') },
    anim: { pic: 'anim-rules', out: b('컬러 스크립트와 설정화', 'Colour script and model sheets'), how: b('영화 전체의 색과 빛을 작은 그림으로 한 줄에 놓아 감정의 흐름을 봅니다.', 'Small paintings lay out the colour and light of the whole film to show how the feeling moves.') },
    film: { pic: 'film-rules', out: b('도면, 축소 모형, 재료 견본', 'Drawings, scale model, samples'), how: b('목수와 소품팀이 그대로 만들 수 있는 치수와 재료로 옮깁니다.', 'Turned into sizes and materials that builders and prop makers can work from.') } },
  { id: 'test', name: b('작게 시험하기', 'Test it small'), ask: b('진짜 조건에서도 통하나?', 'Does it hold up for real?'),
    note: b('많이 만들기 전에 실제와 같은 조건에서 한 번 해 봅니다.', 'Try it once under real conditions before making a lot of it.'),
    game: { pic: 'game-test', out: b('그레이박스와 버티컬 슬라이스', 'Greybox and vertical slice'), how: b('회색 상자로 놀아 본 뒤, 짧은 한 구간만 완성에 가깝게 만들어 봅니다.', 'Play it in grey boxes, then take one short section close to finished.') },
    anim: { pic: 'anim-test', out: b('애니매틱과 레이아웃', 'Animatic and layout'), how: b('스토리보드를 영상으로 이어 보고, 장면마다 카메라와 인물의 자리를 정합니다.', 'Storyboards are cut together as a film, then camera and characters are placed shot by shot.') },
    film: { pic: 'film-test', out: b('카메라 테스트와 프리비즈', 'Camera tests and previs'), how: b('의상, 분장, 재료를 진짜 렌즈와 조명 앞에 세워 봅니다.', 'Costume, make-up and materials stand in front of the real lens and lights.') } },
  { id: 'make', name: b('본격적으로 만들기', 'Make it all'), ask: b('처음 정한 느낌이 아직 살아 있나?', 'Is the first feeling still there?'),
    note: b('사람과 돈이 가장 많이 드는 때입니다. 아트를 이끄는 사람은 그리기보다 고르고 고쳐 주는 일을 합니다.', 'Most of the people and money go here. The art lead now chooses and corrects more than draws.'),
    game: { pic: 'game-make', out: b('모델, 재질, 애니메이션', 'Models, materials, animation'), how: b('회색 상자를 완성품으로 바꿔 끼우며 계속 놀아 봅니다.', 'Grey boxes are swapped for finished pieces while the game stays playable.') },
    anim: { pic: 'anim-make', out: b('움직임과 배경', 'Motion and backgrounds'), how: b('손그림은 원화와 동화, 배경을 따로 그립니다. 3D는 모델에 뼈대를 심어 움직입니다.', 'Drawn work splits into key drawings, in-betweens and backgrounds. 3D work rigs and moves models.') },
    film: { pic: 'film-make', out: b('세트와 촬영', 'Sets and the shoot'), how: b('짓고, 꾸미고, 찍습니다. 정해진 날에 카메라 앞에 있어야 합니다.', 'Build, dress, shoot. It has to be in front of the camera on the day.') } },
  { id: 'finish', name: b('빛과 색으로 마무리', 'Finish with light and colour'), ask: b('눈이 가야 할 곳으로 가나?', 'Does the eye go where it should?'),
    note: b('따로 만든 것들이 이때 한 그림이 됩니다. 첫 단계에서 정한 말과 다시 견줍니다.', 'Separate pieces become one picture here. Compare it with the words from step one.'),
    game: { pic: 'storybook-toon', style: 'storybook-toon', out: b('조명, 화면 효과, 최적화', 'Lighting, screen effects, performance'), how: b('놀이가 끊기지 않는 속도 안에서 빛과 효과를 맞춥니다.', 'Light and effects are tuned within what still runs smoothly.') },
    anim: { pic: 'painted-2d', style: 'painted-2d', out: b('조명과 합성', 'Lighting and compositing'), how: b('인물, 배경, 효과를 겹쳐 한 장면으로 만들고 컬러 스크립트와 맞춥니다.', 'Characters, backgrounds and effects are layered into one shot and matched to the colour script.') },
    film: { pic: 'photoreal-cinematic', style: 'photoreal-cinematic', out: b('시각효과와 색보정', 'Visual effects and colour grading'), how: b('파란 막을 배경으로 바꾸고, 다른 날 찍은 장면의 색을 하나로 맞춥니다.', 'Blue screens become places, and shots from different days are brought to one colour.') } },
];
// What really sets the three apart.
export const APART = [
  ['game', b('카메라를 플레이어가 쥡니다', 'The player holds the camera'), b('어느 쪽에서 봐도 읽혀야 합니다. 그래서 한 장의 멋진 그림보다 규칙이 중요합니다.', 'It must read from any side, so rules matter more than one beautiful picture.'), b('버티컬 슬라이스를 통과시킨 때. 그 뒤로 같은 방식의 물건이 쌓입니다.', 'Passing the vertical slice. After that, everything piles up in the same way.')],
  ['anim', b('화면에 저절로 있는 것이 없습니다', 'Nothing is there by itself'), b('돌멩이 하나, 그림자 하나도 누군가 만들어야 합니다. 그래서 만들기 전에 이야기와 화면을 먼저 확정합니다.', 'Someone makes every stone and shadow, so story and framing are settled before making starts.'), b('레이아웃을 확정한 때. 그 뒤로 장면마다 움직임과 배경이 붙습니다.', 'Locking the layout. After that, motion and backgrounds are made for each shot.')],
  ['film', b('찍는 날이 정해져 있습니다', 'The shooting day is fixed'), b('배우, 장소, 날씨가 한날 모입니다. 카메라에 보일 만큼만 짓고 꾸밉니다.', 'Actors, place and weather meet on one day. Only what the camera sees is built.'), b('촬영이 끝난 때. 세트를 헐고 나면 다시 찍기 어렵습니다.', 'The end of the shoot. Once a set is torn down, going back is hard.')],
];
// Who leads the look. The same title means different seats.
export const LEADS = [
  [b('게임', 'Games'), b('아트 디렉터', 'Art director'), b('전체 화풍을 정하고 지킵니다. 테크니컬 아티스트가 그 화풍이 기계에서 돌아가게 돕습니다.', 'Sets and guards the whole look. Technical artists make that look run on the machine.')],
  [b('미국 장편 애니메이션', 'US feature animation'), b('프로덕션 디자이너', 'Production designer'), b('감독과 함께 영화 전체의 생김새를 이끌고, 아트 디렉터가 인물이나 배경 같은 부분을 맡습니다.', 'Leads the look of the film with the director. Art directors take parts such as characters or environments.')],
  [b('일본 애니메이션', 'Japanese animation'), b('미술감독과 색채설계', 'Art director and colour designer'), b('미술감독은 배경을, 색채설계는 인물의 색을, 작화감독은 그림체를 맡습니다. 감독이 이들을 묶습니다.', 'The art director leads backgrounds, the colour designer the characters’ colours, the animation director the drawing. The director ties them together.')],
  [b('영화', 'Film'), b('프로덕션 디자이너', 'Production designer'), b('감독의 구상을 공간으로 옮깁니다. 영화의 아트 디렉터는 그 아래에서 예산과 일정, 제작을 관리합니다. 빛은 촬영감독과 함께 정합니다.', 'Turns the director’s idea into places. In film the art director works under them, running budget, schedule and building. Light is shared with the cinematographer.')],
];
// The same six steps for someone making a game alone. [step id, what to do, link path, link text]
export const SOLO = [
  ['aim', b('느낌을 세 단어로 적습니다.', 'Write the feeling in three words.'), '/keywords/', b('키워드에서 고르기', 'Pick from the keywords')],
  ['explore', b('끌리는 화풍 셋을 고르고 서로 견줍니다.', 'Choose three styles you like and compare them.'), '/tree/', b('나무에서 찾기', 'Look in the tree')],
  ['rules', b('선, 형태, 색, 빛, 질감, 카메라를 한 줄씩 정합니다. 한 장짜리 아트 바이블입니다.', 'One line each for line, shape, colour, light, texture and camera. That is a one-page art bible.'), '/make/', b('만들기에서 여섯 줄 정하기', 'Set the six lines')],
  ['test', b('회색 상자로 1분만 놀아 보고, 그 1분만 완성에 가깝게 만듭니다.', 'Play one minute in grey boxes, then take only that minute close to finished.')],
  ['make', b('같은 규칙으로 늘립니다. 새 그림은 늘 첫 그림 옆에 놓고 봅니다.', 'Grow it with the same rules. Always look at new art beside the first.')],
  ['finish', b('빛과 색을 맞추고, 화면을 작게 줄여 주인공이 먼저 보이는지 확인합니다.', 'Tune light and colour, then shrink the screen and check that the hero is seen first.')],
];
export const SOURCES = [
  ['Walt Disney Animation Studios, Filmmaking Process', 'https://disneyanimation.com/process/'],
  ['Toei Animation, Animation Production', 'https://corp.toei-anim.co.jp/en/company/animation_production/animation_production-2.html'],
  ['Anime News Network, Guide to Anime Ending Credits', 'https://www.animenewsnetwork.com/feature/2016-03-31/your-ultimate-guide-to-anime-ending-credits-part-ii/.100499'],
  ['MoMA, Interview with Ralph Eggleston', 'https://www.moma.org/interactives/redstudio/interviews/behind/content/eggleston/assets/transcripts.php'],
  ['British Film Designers Guild, Job Roles Explained', 'https://britishfilmdesigners.com/resources/job-roles-explained/'],
  ['Epic Games, Greyboxing', 'https://dev.epicgames.com/documentation/en-us/fortnite/greyboxing-in-unreal-editor-for-fortnite'],
  ['80 Level, The Stages of Environment Art in Gamedev', 'https://80.lv/articles/the-stages-of-environment-art-in-gamedev'],
  ['Game Developer, What you should take out of Pre-Production', 'https://www.gamedeveloper.com/game-platforms/what-you-should-take-out-of-pre-production'],
];
