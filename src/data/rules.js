// Ways to group the same cards. Every style appears exactly once in every rule; the cards never change, only their place.
import { STYLES, CLUSTERS } from './styles.js';
const by = (f, names) => names.map(([k, ko, en]) => [[ko, en], STYLES.filter((s) => f(s) === k).map((s) => s.id)]).filter((g) => g[1].length);
export const RULES = [
{ id:'kin', name:['닮은 화풍','Look'], ask:['무엇이 무엇과 닮아 보일까?','Which ones look alike?'], think:['HD-2D는 도트일까, 3D일까? 여기서는 도트 쪽에 뒀습니다.','Is HD-2D pixel art or 3D? Here it sits with the pixels.'], groups: CLUSTERS.map((c) => [[c[1], c[2]], STYLES.filter((s) => s.cluster === c[0]).map((s) => s.id)]) },
{ id:'line', name:['선','Lines'], ask:['윤곽선이 보일까?','Can you see an outline?'], think:['종이 공예의 흰 단면도 선일까요?','Is the white cut edge of paper a line?'], groups:[
 [['선이 또렷하다','Clear lines'],['rubber-hose','watercolor','live-illustration','cel-anime','comic-ink','line-art','ink-wash','one-bit','pop-graphic','neon-vector']],
 [['옅거나 끊긴다','Faint or broken'],['pixel-art','storybook-toon','painterly-3d','glossy-puzzle','papercraft']],
 [['선 없이 면과 빛으로','No lines, only planes and light'],['lit-pixel','hd-2d','voxel','sprite-stack','ps1-retro','painted-2d','toy-3d','minimal-isometric','hero-shapes','low-poly','photoreal-cinematic','dark-fantasy','neon-cyberpunk','retro-scifi','sports-broadcast','strategy-map','city-miniature','clay','silhouette']]] },
{ id:'real', name:['현실과의 거리','Distance from life'], ask:['사진과 얼마나 가까울까?','How close is it to a photo?'], think:['점토 인형은 진짜 물건을 찍은 것 같은데, 현실적일까요?','Clay looks like a photo of a real object. Is it realistic?'], groups:[
 [['사진처럼','Like a photo'],['photoreal-cinematic','dark-fantasy','neon-cyberpunk','retro-scifi','sports-broadcast','city-miniature']],
 [['손으로 만든 모형처럼','Like a handmade model'],['clay','papercraft','voxel','sprite-stack','hd-2d','strategy-map','toy-3d']],
 [['현실을 줄이고 과장해서','Life, reduced or exaggerated'],['hero-shapes','storybook-toon','cel-anime','low-poly','painterly-3d','glossy-puzzle','ps1-retro','comic-ink']],
 [['그림이나 기호로','As a drawing or a sign'],['pixel-art','lit-pixel','rubber-hose','painted-2d','watercolor','live-illustration','line-art','minimal-isometric','ink-wash','one-bit','silhouette','pop-graphic','neon-vector']]] },
{ id:'mood', name:['첫인상','First feeling'], ask:['처음 보면 어떤 기분일까?','How does it feel at first sight?'], think:['사람마다 다르게 묶습니다. 고치고 싶은 카드가 있으면 ‘내 규칙’에서 옮겨 보세요.','People will disagree. Move the cards your way under “My rule”.'], groups:[
 [['포근하다','Cosy'],['storybook-toon','clay','papercraft','hd-2d','pixel-art']],
 [['신난다','Lively'],['toy-3d','glossy-puzzle','hero-shapes','rubber-hose','pop-graphic','neon-vector','voxel','sprite-stack','cel-anime','sports-broadcast']],
 [['고요하다','Quiet'],['watercolor','minimal-isometric','line-art','ink-wash','low-poly','city-miniature']],
 [['으스스하다','Eerie'],['ps1-retro','silhouette','one-bit','dark-fantasy','painterly-3d']],
 [['웅장하다','Grand'],['photoreal-cinematic','neon-cyberpunk','retro-scifi','strategy-map','lit-pixel','painted-2d','live-illustration','comic-ink']]] },
{ id:'effort', name:['혼자 만들 때 부담','Solo workload'], ask:['혼자서도 끝까지 만들 수 있을까?','Could you finish it alone?'], think:['가벼운 화풍은 쉬운 화풍일까요? 단순할수록 어색한 곳이 더 잘 보입니다.','Is a light style an easy one? The simpler it is, the more mistakes show.'], groups: by((s) => s.effort, [[1,'가벼움','Light'],[2,'보통','Medium'],[3,'무거움','Heavy']]) },
{ id:'letters', name:['이름 글자 수','Name length'], ask:['이름이 몇 글자일까?','How long is the name?'], think:['글자 수로 묶으면 그림에 대해 무엇을 알 수 있나요? 규칙이 쓸모 있으려면 무엇이 필요할까요?','What does name length tell you about the art? What makes a rule useful?'], groups: by((s) => { const n = s.name[0].replace(/ /g, '').length; return n < 4 ? 'a' : n < 7 ? 'b' : n < 9 ? 'c' : 'd'; }, [['a','한 글자에서 세 글자','1 to 3 Korean letters'],['b','네 글자에서 여섯 글자','4 to 6'],['c','일곱이나 여덟 글자','7 or 8'],['d','아홉 글자 넘게','9 or more']]) },
];
