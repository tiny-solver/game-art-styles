// Tools for turning a style into a game. checked = the day each source page and licence was read.
export const CHECKED = '2026-12-29';
const t = (id, name, by, url, licence, what, note = null) => ({ id, name, by, url, licence, what, note });
export const PICKS = [
t('gamedev',['게임 제작 스킬 묶음','Game dev skills'],'gamedev-skills','https://github.com/gamedev-skills/awesome-gamedev-agent-skills','Apache 2.0',['Godot, Unity, Phaser, three.js로 게임 만드는 법을 AI에게 알려 줍니다.','Teaches your AI to build games in Godot, Unity, Phaser and three.js.'],['설명서가 영어입니다','Written in English']),
t('phaser',['Phaser','Phaser'],'phaserjs','https://github.com/phaserjs/phaser','MIT',['인터넷 창에서 바로 도는 2D 게임을 만듭니다.','Makes 2D games that run in a browser.']),
t('threejs',['three.js','three.js'],'mrdoob','https://github.com/mrdoob/three.js','MIT',['인터넷 창에서 도는 3D 화면을 만듭니다.','Makes 3D scenes that run in a browser.']),
t('godot',['Godot','Godot'],'godotengine','https://github.com/godotengine/godot','MIT',['2D와 3D 게임을 만들어 컴퓨터와 휴대폰용으로 내보냅니다.','Builds 2D and 3D games for computers and phones.'],['프로그램을 설치해야 합니다','Needs an install']),
t('pixelcore',['pixelcore','pixelcore'],'xikhar','https://github.com/xikhar/pixelcore','MIT',['AI가 빛과 깊이가 있는 픽셀 아트를 만들게 합니다.','Lets your AI build pixel art with light and depth.']),
t('ply2d',['ply2d','ply2d'],'danielwh2','https://github.com/danielwh2/ply2d','MIT',['AI가 단면을 쌓아 돌아가는 도트 그림을 만들게 합니다.','Lets your AI build stacked pixel art that spins.']),
t('kenney',['Kenney 그림과 소리','Kenney assets'],'Kenney','https://kenney.nl/assets','CC0',['캐릭터, 배경, 소리를 돈 받는 게임에도 쓸 수 있습니다.','Characters, scenery and sounds, free for paid games too.']),
t('lumina',['Lumina','Lumina'],'neimad-mp','https://github.com/neimad-mp/Lumina',null,['HD-2D 화면을 어떻게 만드는지 코드로 읽어 봅니다.','Read the code to see how an HD-2D scene is built.'],['코드를 쓰려면 제작자 허락이 필요합니다','Ask the author before reusing code']),
t('design',['한마디로 디자인','Huashu Design'],'alchaincyf','https://github.com/alchaincyf/huashu-design','MIT',['말로 설명하면 게임 메뉴와 소개 그림을 만듭니다.','Describe a menu or a promo picture and get one.'],['설명서가 중국어와 영어입니다','Written in Chinese and English']),
t('video',['제품 소개 영상','Video Shotcraft'],'Vincentwei1021','https://github.com/Vincentwei1021/video-shotcraft','Apache 2.0',['게임 화면으로 소개 영상 파일을 만듭니다.','Turns your game screens into a promo video.'],['영상 제작 프로그램을 더 설치합니다','Installs extra video software']),
t('marketing',['마케팅 업무 묶음','Marketing skills'],'Corey Haines','https://github.com/coreyhaines31/marketingskills/tree/HEAD/skills','MIT',['출시 준비와 소개 글처럼 알리는 일을 나눠 맡깁니다.','Splits launch prep and copywriting into small jobs.']),
t('social',['SNS 반응 조사','Social media research'],'ScrapeCreators','https://github.com/ScrapeCreators/social-media-research-skills/tree/HEAD/skills','MIT',['비슷한 게임 영상의 댓글에서 사람들이 묻는 것을 모읍니다.','Gathers what people ask under videos of similar games.'],['따로 가입해 키를 받아야 합니다','Needs a separate account and key']),
t('data',['숫자 읽기','Data analysis'],'Anthropic','https://github.com/anthropics/knowledge-work-plugins/tree/HEAD/data','Apache 2.0',['플레이 기록을 주면 어디서 그만두는지 찾습니다.','Give it play records and it looks for where players quit.']),
];
export const PICK_RULES = [
{ id:'job', name:['맡길 일','The job'], ask:['게임 만들기의 어느 일을 맡길까?','Which part of making a game does it do?'], think:['영상 만드는 도구는 만드는 일일까, 알리는 일일까?','Is a video tool for making or for telling people?'], groups:[
 [['게임 만들기','Build the game'],['gamedev','phaser','threejs','godot']],[['그림과 소리','Art and sound'],['pixelcore','ply2d','kenney','lumina','design']],[['알리기','Tell people'],['video','marketing','social']],[['반응 재기','Measure'],['data']]] },
{ id:'kind', name:['무엇인가','What it is'], ask:['AI에게 주는 설명서일까, 게임의 재료일까?','Is it a guide for your AI or a part of the game?'], think:['Lumina는 게임이면서 엔진이에요. 어디에 둘까요?','Lumina is both a game and an engine. Where does it go?'], groups:[
 [['AI에게 주는 설명서','Guides for your AI'],['gamedev','pixelcore','ply2d','design','video','marketing','social','data']],[['게임을 돌리는 엔진','Engines'],['phaser','threejs','godot','lumina']],[['가져다 쓰는 재료','Ready-made assets'],['kenney']]] },
{ id:'start', name:['시작 부담','Getting started'], ask:['오늘 바로 쓸 수 있을까?','Can you use it today?'], think:['설치가 필요한 도구가 꼭 더 좋은 도구일까요?','Is a tool that needs an install always the better one?'], groups:[
 [['대화에서 바로','Right in a chat'],['phaser','threejs','kenney']],[['내 컴퓨터의 AI에 넣기','Add to the AI on your computer'],['gamedev','pixelcore','ply2d','design','marketing','data']],[['설치나 가입이 더 필요','Needs an install or account'],['godot','video','social']],[['읽어 보기만','Read only'],['lumina']]] },
{ id:'licence', name:['이용 조건','Licence'], ask:['내 게임에 넣고 팔아도 될까?','Can it go in a game you sell?'], think:['공개된 코드는 모두 마음대로 써도 될까요? 조건이 없으면 쓸 수 없다는 뜻입니다.','Is all public code free to use? No licence means no permission.'], groups:[
 [['조건 없이 사용','No conditions'],['kenney']],[['저작권 표시를 남기고 사용','Keep the copyright notice'],['gamedev','phaser','threejs','godot','pixelcore','ply2d','design','video','marketing','social','data']],[['허락이 먼저','Ask first'],['lumina']]] },
];
