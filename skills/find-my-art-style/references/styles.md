# 34 game art styles

Six traits each. Borrow a trait, not a whole look. Generated from the gallery's data by `npm run skill`; do not edit by hand.

## Pixel art (픽셀 아트)

Someone decided where every single dot goes.

- Line: Outlines placed one pixel at a time
- Shape: Big silhouettes that read in few dots
- Colour: A small fixed palette
- Light: Shading painted in a few steps
- Texture: Dithering mixes dots into in-between tones
- Camera and motion: Side or top view, few frames
- Before you make it: Fix the base resolution and colour count first. Mixed pixel sizes break the look at once.
- Example: https://tiny-solver.github.io/game-art-styles/img/pixel-art.webp

## Lit pixel art (빛이 있는 픽셀 아트)

Film lighting, calculated on top of pixels.

- Line: Edges of light separate forms, not outlines
- Shape: Depth from many background layers
- Colour: Dark base, one or two coloured lights
- Light: Beams, haze and reflections in real time
- Texture: Crisp pixels, soft light
- Camera and motion: Cinematic side-on camera
- Before you make it: Give sprites normal maps and use 2D lights. Snapping the lit result back to a palette keeps it feeling like pixel art.
- Example: https://tiny-solver.github.io/game-art-styles/img/lit-pixel.webp

## HD-2D (HD-2D)

Pixel characters walking through a 3D diorama.

- Line: Pixel characters, 3D scenery edges
- Shape: Flat sprites standing in 3D space
- Colour: Warm light against deep shadow
- Light: Real-time shadows and bloom
- Texture: Pixel textures on 3D surfaces too
- Camera and motion: Front and back blurred like a miniature
- Before you make it: Three parts carry it: 3D scenery, billboard sprites and depth of field. Matching pixel size between sprites and scenery matters most.
- Example: https://tiny-solver.github.io/game-art-styles/img/hd-2d.webp

## Voxel (복셀)

The whole world is made of equal cubes.

- Line: No lines, just cube edges
- Shape: Mass stacked in cubes
- Colour: One colour per cube
- Light: Soft bounced light offsets the simplicity
- Texture: The cubes are the texture
- Camera and motion: Suits breaking and building
- Before you make it: Fast to build in an editor, but cubes add up quickly. Plan to merge hidden faces.
- Example: https://tiny-solver.github.io/game-art-styles/img/voxel.webp

## Sprite stacking (스프라이트 스태킹)

Thin slices of pixel art, piled up until they look solid.

- Line: Stepped edges where layers show
- Shape: Mass built from top-down slices
- Colour: A small palette shared by all layers
- Light: Lighter layers on top, darker below
- Texture: Slices with every pixel visible
- Camera and motion: A tilted view from above that can spin
- Before you make it: Draw horizontal slices of an object and offset each by a pixel or two. To turn it, rotate every slice by the same angle. Each layer is one more thing to draw, so spend them carefully on large objects.
- Example: https://tiny-solver.github.io/game-art-styles/img/sprite-stack.webp

## Early 3D (초기 3D)

The wobbling 3D of late-90s consoles.

- Line: Angular polygon outlines
- Shape: Bodies built from very few faces
- Colour: Muted, reduced colours
- Light: Light painted on vertices, thick fog
- Texture: Tiny rough textures
- Camera and motion: Fixed cameras, jittering vertices
- Before you make it: Render small and scale up. Fake the vertex jitter and texture warp in a shader.
- Example: https://tiny-solver.github.io/game-art-styles/img/ps1-retro.webp

## 1930s cartoon (1930년대 만화영화)

Old cartoons where limbs bend like rubber hoses.

- Line: Ink lines that swell and thin
- Shape: Jointless limbs, round bodies
- Colour: Faded film colours
- Light: Nearly flat shading
- Texture: Watercolour backdrops, film grain
- Camera and motion: Constant stretch and squash
- Before you make it: Every motion is drawn frame by frame, so each character is costly. Short, dense set pieces suit it better than many scenes.
- Example: https://tiny-solver.github.io/game-art-styles/img/rubber-hose.webp

## Painted 2D (회화풍 2D)

Layers of painting build a deep world.

- Line: Contrast instead of outlines
- Shape: Dark silhouettes in front, pale shapes behind
- Colour: One dominant colour per area
- Light: A rim of light around the character
- Texture: Soft brush marks
- Camera and motion: Layers scrolling at different speeds
- Before you make it: Split scenery into four or more layers and give only the walkable one strong contrast.
- Example: https://tiny-solver.github.io/game-art-styles/img/painted-2d.webp

## Watercolour and fine line (수채와 가는 선)

Empty paper is part of the picture.

- Line: Fine, broken lines
- Shape: Geometric buildings, small figures
- Colour: Two or three bleeding colours
- Light: The white of the paper is the light
- Texture: Paper grain and pigment blooms
- Camera and motion: Wide, distant framing
- Before you make it: Tying the return of colour to the story works well. Test that the path is still visible in all that empty space.
- Example: https://tiny-solver.github.io/game-art-styles/img/watercolor.webp

## Rigged illustration (움직이는 일러스트)

One illustration, cut into parts and made to breathe.

- Line: Thin outlines tinted with colour
- Shape: Hair and clothes split into parts
- Colour: Clear skin tones with accent colours
- Light: Gradients with crisp highlights
- Texture: Smooth finish, glossy eyes
- Camera and motion: Breathing, swaying, moving gaze
- Before you make it: Spine is strong at bone-driven action; Live2D at bending art to turn a face. The hidden parts must be drawn as well.
- Example: https://tiny-solver.github.io/game-art-styles/img/live-illustration.webp

## Anime cel shading (애니메이션 셀 셰이딩)

Shading cut into two steps, like an anime frame.

- Line: Thin outlines that follow the model
- Shape: 3D characters in anime proportions
- Colour: Clear, saturated colour
- Light: A hard edge between light and shadow
- Texture: Simple surfaces, painted clouds
- Camera and motion: Sometimes holds poses for punch
- Before you make it: A shading ramp and special handling for face shadows are the core. Messy face shadows ruin everything.
- Example: https://tiny-solver.github.io/game-art-styles/img/cel-anime.webp

## Storybook toon (동화책 카툰 렌더링)

Wraps you in warm colour instead of hard contrast.

- Line: Faint coloured outlines
- Shape: Small, rounded proportions
- Colour: Low-contrast pastels
- Light: Shadows with soft edges
- Texture: Hand-painted textures
- Camera and motion: Close to campfires and villages
- Before you make it: Shift the hue of shadows rather than darkening them, and tint outlines slightly deeper than their surroundings.
- Example: https://tiny-solver.github.io/game-art-styles/img/storybook-toon.webp

## Inked comic 3D (잉크 만화 3D)

Comic-book ink drawn straight onto the models.

- Line: Heavy black contours and hatching
- Shape: Rough, exaggerated proportions
- Colour: Two colours in strong contrast
- Light: Shadows filled with solid black
- Texture: Pen marks painted into textures
- Camera and motion: Freezes on moments of impact
- Before you make it: Most of the look comes from lines painted in textures, not from the shader. Check that line weight stays even on screen.
- Example: https://tiny-solver.github.io/game-art-styles/img/comic-ink.webp

## Fine-line sci-fi comic (가는 선의 SF 만화)

Fine lines and flat colour describe a vast world.

- Line: Hairline black of even weight
- Shape: A small figure in a huge land
- Colour: Flat pastels
- Light: Almost no shadow
- Texture: Clean, textureless faces
- Camera and motion: Slow travel, long horizons
- Before you make it: An edge shader reading depth and normals is the backbone. Fade lines with distance so they do not clump.
- Example: https://tiny-solver.github.io/game-art-styles/img/line-art.webp

## Toy-like casual 3D (장난감 같은 캐주얼 3D)

You can tell who is who at fingertip size.

- Line: No lines, bright edges
- Shape: Big heads and hands, thick props
- Colour: Primaries and clear team colours
- Light: Bright light from above
- Texture: Smooth as plastic
- Camera and motion: Angled top view, exaggerated recoil
- Before you make it: Model it while viewing at final size. Drop small details and separate units by head, weapon and colour block.
- Example: https://tiny-solver.github.io/game-art-styles/img/toy-3d.webp

## Glossy puzzle (반짝이는 퍼즐)

Looks like candy, so you want to press it.

- Line: Thick bright rims
- Shape: Every piece clearly its own shape
- Colour: Vivid pieces told apart by colour
- Light: One big highlight
- Texture: Jelly, glass and metal shine
- Camera and motion: Bursts, bounces and cascades
- Before you make it: Make pieces distinct by shape for players who cannot separate the colours. The satisfaction comes from motion and sound at the burst.
- Example: https://tiny-solver.github.io/game-art-styles/img/glossy-puzzle.webp

## Minimal isometric (미니멀 아이소메트릭)

No perspective, tidy as an architect’s model.

- Line: Planes only, no lines
- Shape: Basic forms: stairs, columns, arches
- Colour: Smoothly graded pastels
- Light: A set brightness for each facing
- Texture: Almost no texture
- Camera and motion: Fixed camera without perspective
- Before you make it: Pick three colours for three facings and you can start. Friendly to solo work, but layout and colour have nowhere to hide.
- Example: https://tiny-solver.github.io/game-art-styles/img/minimal-isometric.webp

## Hero shooter stylised (영웅 슈팅 스타일)

You know the role from the outline alone.

- Line: Planes instead of outlines
- Shape: A different base shape per hero
- Colour: Vivid characters, calmer scenery
- Light: Warm key light, cool rim
- Texture: Materials with small wear removed
- Camera and motion: Motion that shows character
- Before you make it: Line up grey silhouettes first and check they differ. Gather detail only near the face and weapon.
- Example: https://tiny-solver.github.io/game-art-styles/img/hero-shapes.webp

## Painterly 3D (유화 같은 3D)

An oil painting you can walk through.

- Line: Edges that smear and return
- Shape: Slightly distorted figures
- Colour: Unexpected colours in shadow
- Light: Light that feels painted per scene
- Texture: Thick brush and knife marks
- Camera and motion: Fixed angles that hold the painting
- Before you make it: Lock the camera and you can paint straight onto the scenery, which cuts cost sharply.
- Example: https://tiny-solver.github.io/game-art-styles/img/painterly-3d.webp

## Low poly (로우 폴리)

Fewer faces, so colour and light do the talking.

- Line: Edges where facets meet
- Shape: Large triangular facets
- Colour: One colour per facet, graded skies
- Light: Sunlight with a clear time of day
- Texture: No textures
- Camera and motion: Layers that pale with distance
- Before you make it: A good solo start. Set fog and sky colour before adding models and quality rises fast.
- Example: https://tiny-solver.github.io/game-art-styles/img/low-poly.webp

## Cinematic realism (영화 같은 실사)

Actors, lenses and weather handled like film.

- Line: Light and focus define edges
- Shape: Scanned people and nature
- Colour: Film-graded colour
- Light: Bounced light, overcast skies
- Texture: Physically based wetness, moss and cloth
- Camera and motion: Shallow focus, over-the-shoulder camera
- Before you make it: Realism comes from consistent light and materials more than resolution. Working alone, keep people and places very few.
- Example: https://tiny-solver.github.io/game-art-styles/img/photoreal-cinematic.webp

## Dark medieval fantasy (어두운 중세 판타지)

A worn, wet and windy world.

- Line: Ragged outlines of branch and cloth
- Shape: Clothes and houses borrowed from history
- Colour: Earth tones and one sunset
- Light: Low sun and mist
- Texture: Rust, mud and frayed leather
- Camera and motion: Moving grass and trees carry the mood
- Before you make it: Research one region’s folklore and buildings to escape generic medieval. Wind does more than dozens of extra models.
- Example: https://tiny-solver.github.io/game-art-styles/img/dark-fantasy.webp

## Neon cyberpunk (네온 사이버펑크)

Wet ground doubles every light in the city.

- Line: Glowing signs draw the outlines
- Shape: Buildings stacked dense and high
- Colour: Magenta, cyan and yellow collide
- Light: Many small light sources
- Texture: Wet concrete and metal
- Camera and motion: Rain, smoke and moving crowds
- Before you make it: If everything glows, nothing leads. Keep large dark areas and save the brightest colour for the path.
- Example: https://tiny-solver.github.io/game-art-styles/img/neon-cyberpunk.webp

## Retro-futurist sci-fi (레트로 퓨처 SF)

The future as the 1970s and 80s imagined it, made real.

- Line: Thick, simple machine outlines
- Shape: Rounded, chunky equipment
- Colour: Sun-bleached film colours
- Light: Broad skylight and dust
- Texture: Chipped paint and fabric
- Camera and motion: Huge machines against small people
- Before you make it: Add parts whose use is visible: buttons, handles, vents. Photos of old industrial products are great reference.
- Example: https://tiny-solver.github.io/game-art-styles/img/retro-scifi.webp

## Sports broadcast (스포츠 중계 화면)

Recreates the TV broadcast, not just the stadium.

- Line: Players stand out by kit against grass
- Shape: Real athletes’ builds and faces
- Colour: A field of green and two team colours
- Light: Floodlights from every side
- Texture: Sweat, cloth folds, blades of grass
- Camera and motion: Telephoto lens, replays, captured motion
- Before you make it: Flowing motion sells it more than faces do. Real player and club names need a licence.
- Example: https://tiny-solver.github.io/game-art-styles/img/sports-broadcast.webp

## Civilisation-style map (문명식 전략 지도)

The world laid out like a finely made board game.

- Line: Lines for tiles and borders
- Shape: Buildings and units larger than life
- Colour: Colours that separate terrain
- Light: Bright day with short shadows
- Texture: Unexplored land as an old map
- Camera and motion: Tilted overhead view that zooms
- Before you make it: Decide separately what shows when zoomed out and in. Keep terrain colours clear of player colours.
- Example: https://tiny-solver.github.io/game-art-styles/img/strategy-map.webp

## City-builder miniature (도시 건설 미니어처)

Looking down on a living scale model.

- Line: Roads are the skeleton
- Shape: Building pieces that fit by rule
- Colour: Calm by default, vivid in data views
- Light: Sunlight that changes through the day
- Texture: Roofs that read from afar
- Camera and motion: Blurred edges, tiny cars and people
- Before you make it: Judge a hundred buildings together before one alone. Drawing repeats in one go with instancing is essential.
- Example: https://tiny-solver.github.io/game-art-styles/img/city-miniature.webp

## Papercraft (종이 공예)

You can see the folds, cuts and glue.

- Line: White cut edges act as outlines
- Shape: Only shapes you could fold
- Colour: Solid cardstock colours
- Light: Small shadows between layers
- Texture: Paper fibre and creases
- Camera and motion: Flips, unfolds and folds
- Before you make it: Fold real paper first. When folding becomes a rule of play, the style has a reason to exist.
- Example: https://tiny-solver.github.io/game-art-styles/img/papercraft.webp

## Clay and stop motion (점토와 인형극)

Even the fingerprints stay.

- Line: Uneven, hand-shaped outlines
- Shape: Thick, slightly crooked shapes
- Colour: Real paint and fabric colours
- Light: Small studio lamps
- Texture: Fingerprints, yarn, wood and moss
- Camera and motion: Stepped motion at a lower frame rate
- Before you make it: Scan real models or imitate them in 3D. Stepping motion at about 12 frames a second brings out the puppet feel.
- Example: https://tiny-solver.github.io/game-art-styles/img/clay.webp

## Ink wash (수묵)

One brush stroke gives both form and movement.

- Line: Brush lines that swell and taper
- Shape: Forms left unfinished
- Colour: Ink with one or two accents
- Light: Ink density instead of light
- Texture: Bleeding ink and paper grain
- Camera and motion: Drawing becomes the play
- Before you make it: Vary and break the outline shader, then lay paper grain over the screen. Dare to leave areas empty.
- Example: https://tiny-solver.github.io/game-art-styles/img/ink-wash.webp

## 1-bit (1비트)

A whole space from two colours.

- Line: Bright contours protect the forms
- Shape: Complex objects tidied into lines
- Colour: One dark, one light
- Light: Dot density is the shading
- Texture: Ordered dither patterns
- Camera and motion: A viewpoint for slow looking
- Before you make it: The hard part is anchoring dots so they do not swim as the view moves. Test for eye strain too.
- Example: https://tiny-solver.github.io/game-art-styles/img/one-bit.webp

## Silhouette (실루엣)

What you cannot see creates the tension.

- Line: The edge of a black mass
- Shape: Actions readable by outline
- Colour: Black and grey
- Light: Light from behind the fog
- Texture: Film grain and blur
- Camera and motion: A distant side camera
- Before you make it: A strong impression from few assets. Tune the brightness behind hazards so they never vanish.
- Example: https://tiny-solver.github.io/game-art-styles/img/silhouette.webp

## Pop graphic UI (팝 그래픽 UI)

Even the menus move like posters.

- Line: Slanted slabs and thick borders
- Shape: Torn paper and starbursts
- Colour: Red, black and white
- Light: Flat areas of colour
- Texture: Halftone dots and print feel
- Camera and motion: A big move on every transition
- Before you make it: Hold to three colours and tilt type and shapes by the same angle. Check that the selected item reads before the style does.
- Example: https://tiny-solver.github.io/game-art-styles/img/pop-graphic.webp

## Neon vector (네온 벡터)

Glowing lines and particles burst like music.

- Line: Thin glowing lines are everything
- Shape: Basic shapes
- Colour: Fluorescents on black
- Light: Objects light themselves
- Texture: Glow instead of texture
- Camera and motion: Particles and shake in time with sound
- Before you make it: Hardly any models, so it suits solo work. Separate enemy colour from effect colour so players can dodge through the show.
- Example: https://tiny-solver.github.io/game-art-styles/img/neon-vector.webp
