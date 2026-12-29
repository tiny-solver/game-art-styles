// Official videos only. [style, name, genre, YouTube id, frame]
// frame: which still YouTube offers for the video. 0 is the cover; 1, 2, 3 sit at about 25, 50 and 75 percent.
export const GENRES = [['action','액션','Action'],['adventure','어드벤처','Adventure'],['rpg','RPG','RPG'],['shooter','슈팅','Shooter'],['puzzle','퍼즐','Puzzle'],['platformer','플랫포머','Platformer'],['strategy','전략','Strategy'],['sim','시뮬레이션','Simulation'],['sports','스포츠','Sports'],['horror','호러','Horror']];
export const GAMES = [
['pixel-art','Celeste','platformer','FqBj2IGg6Uw',2],['pixel-art','Stardew Valley','sim','ot7uXNQskhs',1],['pixel-art','Balatro','puzzle','2n9pkiuSZLU',1],
['lit-pixel','REPLACED','platformer','YheMqHoeHVc',2],
['hd-2d','OCTOPATH TRAVELER II','rpg','XMpWElRyoxg',2],['hd-2d','TRIANGLE STRATEGY','strategy','wqv3Es1oJyE',3],
['voxel','Minecraft','sim','jwCKCu3I8tk',2],['voxel','Teardown','action','ttwBelIlLv8',1],
['sprite-stack','Detective Fantasia: EXCALIMURDER','adventure','73KS5PboS0c',1],['sprite-stack','Wee Boats','adventure','4FMtJss4pOA',3],
['ps1-retro','SIGNALIS','horror','QgkiQn0XG4I',2],['ps1-retro','Crow Country','horror','RN_1xSqGFLY',1],
['rubber-hose','Cuphead','action','KAriv93tzI0',1],
['painted-2d','Hollow Knight','platformer','UAO2urG23S4',0],['painted-2d','Ori and the Will of the Wisps','platformer','SuDYRZijXws',2],['painted-2d','Unicorn Overlord','strategy','kX1Kn5OjELU',2],
['watercolor','GRIS','platformer','RdrvV25zoA8',1],['watercolor','Neva','platformer','gWHZnszr6bs',1],['watercolor','Gorogoa','puzzle','QyTOw8oDH-A',2],['watercolor','Pentiment','adventure','OfYryKWkNfw',2],
['live-illustration','GODDESS OF VICTORY: NIKKE','shooter','JjcR8wuWEC4',3],['live-illustration','Blue Archive','rpg','YHy8JmWX3kw',2],
['cel-anime','Genshin Impact','rpg','lMdsrZ1otlA',1],['cel-anime','GUILTY GEAR -STRIVE-','action','DQSC4w_zMWQ',3],['cel-anime','Hi-Fi RUSH','action','O2i1Vq3Odbg',2],['cel-anime','The Legend of Zelda: The Wind Waker HD','adventure','kmWn-ZOvtkU',1],
['storybook-toon','Mabinogi Mobile','rpg','jAV7VMp0mWc',2],
['comic-ink','Borderlands 3','shooter','PFhARJ9z3fU',2],['comic-ink','Hades II','action','U8lJRcUeEMs',2],['comic-ink','Darkest Dungeon II','strategy','fq53pdxY-0U',2],
['line-art','Sable','adventure','cqQ2sV0Jf3w',3],
['toy-3d','Clash Royale','strategy','_hNxfiXmeAE',2],['toy-3d','Clash of Clans','strategy','6h1437gSuts',2],['toy-3d','Brawl Stars','shooter','CaryjOdYFa0',2],['toy-3d','The Legend of Zelda: Link’s Awakening','adventure','p7_2nNy1r6I',1],
['glossy-puzzle','Candy Crush Saga','puzzle','HGLGxnfs_t8',1],['glossy-puzzle','Royal Kingdom','puzzle','sqgn9kJwyXY',2],
['minimal-isometric','Monument Valley 2','puzzle','tW2KUxyq8Vg',2],['minimal-isometric','Alto’s Odyssey','platformer','PaZsrAi6iJg',3],
['hero-shapes','Overwatch 2','shooter','LGgqyer-qr4',2],['hero-shapes','Team Fortress 2','shooter','jHgZh4GV9G0',1],['hero-shapes','VALORANT','shooter','IhhjcB2ZjIM',1],['hero-shapes','Fortnite','shooter','wGLG94nfDXs',2],['hero-shapes','Splatoon 3','shooter','-xh-HuNsoBw',2],
['painterly-3d','Disco Elysium','rpg','kM18bv29zog',2],['painterly-3d','Dishonored 2','action','4PmGRsA7bJk',1],
['low-poly','A Short Hike','adventure','qsA5p0MKdoM',1],['low-poly','Firewatch','adventure','cXWlgP5hZzc',2],['low-poly','SUPERHOT','shooter','R4LkToI4xzE',2],
['photoreal-cinematic','Uncharted 4: A Thief’s End','adventure','hh5HV4iic1Y',2],['photoreal-cinematic','The Last of Us Part II','action','eOiUtRF8k28',2],['photoreal-cinematic','Red Dead Redemption 2','action','HVRzx17WHVk',3],['photoreal-cinematic','Senua’s Saga: Hellblade II','action','3VYGOkMnGCE',1],
['dark-fantasy','The Witcher 3: Wild Hunt','rpg','OlmuIckOX0c',2],
['neon-cyberpunk','Cyberpunk 2077','rpg','UnA7tepsc7s',2],
['retro-scifi','ARC Raiders','shooter','IpeJjQDXNAE',3],
['sports-broadcast','EA SPORTS FC 27','sports','SAGT2U-PGgM',2],['sports-broadcast','eFootball','sports','FCgWXM9umEY',2],
['strategy-map','Sid Meier’s Civilization VII','strategy','kK_JrrP9m2U',3],['strategy-map','Sid Meier’s Civilization VI','strategy','onb-hdjuNbU',2],
['city-miniature','Cities: Skylines II','sim','WdD66WGBVHM',2],['city-miniature','SimCity BuildIt','sim','f-XSys8ipIg',1],
['papercraft','Paper Mario: The Origami King','rpg','FX6DTLcWUdY',1],['papercraft','Tearaway Unfolded','platformer','91YiohAeLbw',1],
['clay','Harold Halibut','adventure','jbTeuC3xvGk',2],['clay','Yoshi’s Crafted World','platformer','k9xHZXiLvLY',2],['clay','Unravel','platformer','QpnY1G3vt_0',1],
['ink-wash','Okami HD','adventure','2w6xtBVc6NM',2],
['one-bit','Return of the Obra Dinn','puzzle','ILolesm8kFY',1],['one-bit','WORLD OF HORROR','horror','SS8jIwzGp8U',1],
['silhouette','LIMBO','puzzle','Y4HSyVXKYz8',2],['silhouette','INSIDE','puzzle','op4G1--kb-g',2],['silhouette','Patapon 1+2 Replay','action','GB93DyXIfTk',2],
['pop-graphic','Persona 5 Royal','rpg','LFzh6T7bQ_M',3],['pop-graphic','Metaphor: ReFantazio','rpg','GQh5iMOkceU',3],
['neon-vector','Tetris Effect','puzzle','VoWBsmJioDo',3],['neon-vector','Geometry Wars 3','shooter','xNynqW0HjhY',2],
].map(([style,name,genre,video,frame]) => ({ style, name, genre, video, frame }));
// The game shown beside each concept picture; the first game of the style unless named here.
const LEAD = { 'pixel-art':'Stardew Valley', 'ps1-retro':'Crow Country', 'painted-2d':'Ori and the Will of the Wisps', 'live-illustration':'Blue Archive', 'toy-3d':'Clash of Clans', 'photoreal-cinematic':'Red Dead Redemption 2', 'strategy-map':'Sid Meier’s Civilization VI', 'city-miniature':'SimCity BuildIt', 'neon-vector':'Geometry Wars 3' };
export const gamesOf = (style) => { const a = GAMES.filter((g) => g.style === style), l = a.find((g) => g.name === LEAD[style]); return l ? [l, ...a.filter((g) => g !== l)] : a; };
// Open tools worth opening next to a style.
export const TOOLS = {
 'sprite-stack': [['ply2d','https://github.com/danielwh2/ply2d','AI 에이전트가 단면을 쌓아 돌려 볼 수 있는 도트 그림을 만들게 하는 도구. MIT 라이선스입니다.','Lets AI agents build pixel art stacks you can spin. MIT licensed.']],
 'hd-2d': [['Lumina','https://github.com/neimad-mp/Lumina','three.js로 만든 HD-2D 엔진 겸 게임. 코드 구조를 읽는 참고용이며, 라이선스 표시가 없어 가져다 쓰려면 제작자 허락이 필요합니다.','An HD-2D engine and game built on three.js. Read it for structure; it has no licence, so ask the author before reusing code.']],
 'lit-pixel': [['pixelcore','https://github.com/xikhar/pixelcore','AI 에이전트가 빛과 깊이가 있는 픽셀 아트를 만들게 하는 도구. MIT 라이선스입니다.','A skill that lets AI agents build pixel art with light and depth. MIT licensed.']],
};
