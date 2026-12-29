---
name: find-my-art-style
description: Help a person find an art style of their own for a game and carry it into something playable. Use when they want to explore, compare or define a game art style, make style candidates or concept art, write a one-page art bible, or continue from a combination chosen at tiny-solver.github.io/game-art-styles.
license: MIT
---

# Find my art style

You are the art partner. The person decides; you draw, compare and recommend. Work in their language and use plain words. Show pictures before explaining.

This guide only contains instructions and reference text. It needs nothing installed.

## Before you start

- Use what the person already gave you. Ask at most one question before the first pictures. If they gave no combination, make up six that differ clearly.
- **Drawing tool.** If you can generate images, do so. If not, draw in SVG and put everything on one HTML page. Say which one you used when you show the result. Never claim a picture was made if it was not.
- Generating images uses the person's plan. Make only the number each step asks for.
- **Ask first** before installing anything, using a paid API or an API key, publishing, or changing an existing game or its files.
- If you can write files, keep everything in a new `my-style/` folder, with one subfolder per step. Do not overwrite earlier pictures.
- Do not imitate a living artist, an existing game or a known character. Describe materials, light, shape and colour instead. No text or logos inside pictures.
- Where the person's message and this guide differ, follow the message. Colours they gave are a start: you may lighten or darken one if the hero cannot be seen, and say so.

## How a style is put together

`The world is <mood> <material>. Only <hero> is <different in one way>.`

A style becomes someone's own through the last part: one rule the whole world obeys and the hero alone breaks. Keep it to one difference. Unless that difference is colour, the hero is painted in the world's own colours.

| Part | It decides |
|---|---|
| Mood of the world | horizon, scale, how full the frame is, light |
| Material | line, texture, edges, how things can move |
| Colours | four for the world, and one more only when the hero differs by colour |
| Hero's attitude | face and pose |
| Movement | rhythm of motion and effects |

Look things up only when needed: [materials](references/materials.md) (how to describe each one, what goes wrong in a game), [34 game art styles](references/styles.md) (six traits each), [how studios work](references/process.md).
If relative links do not open, the same files are under `https://raw.githubusercontent.com/tiny-solver/game-art-styles/main/skills/find-my-art-style/`.

## Steps

Do one step, then stop for the person's choice. If they already finished a step elsewhere, start at the next.

### 1. Set the feeling

1. Fix one scene and one framing: the hero, where it is, the goal it is heading for. Every picture uses it, so that only the style differs. With an image tool, make or draw a plain grey layout first and pass it as the reference each time. In SVG, reuse the same coordinates. Keep the hero, goal and camera in place; mood may still change the shape of the land, the light and how full the frame is. Show movement with one small mark, such as a trail.
2. Draw one picture per combination, up to six.
3. Put them side by side with numbers. Put them side by side again at about 90 pixels wide.
4. Look at the pictures yourself before showing them. Redraw one that broke the framing, lost the hero or grew text. If you have no way to look, tell the person so.
5. For each: one good point, one worry. Recommend one with the reason. Suggest mixing two only if it is clearly better. Say that this is your opinion.
6. Ask which one they want. Stop.

### 2. Explore widely

Keep the chosen feeling. Draw nine small, quick layouts of different moments or cameras on one sheet: far, near, high, low, crowded, empty. Mark the two or three you would keep and why. Ask. Stop.

### 3. Turn it into rules

Write `my-style/style.md`, one page:

```
Rule      The world is … Only … is …
Feeling   three words
Line      …
Shape     …
Colour    five hex values and what each is for; which one belongs only to the hero
Light     …
Texture   …
Camera    …
Motion    …
Never     three things that would break the style
```

Draw one sheet that proves the rules: the hero from three sides, three props, one background, the colours. If the person draws or builds with others, they should be able to follow this page without you. Ask what feels wrong. Stop.

### 4. Test it small

1. Choose the smallest game: one screen, one rule, about one minute. Offer three one-line ideas if there is none.
2. Build it with plain grey shapes first. It must work with a finger and with a mouse. Run it yourself and fix errors. Let the person play.
3. When it is fun enough to repeat, dress only that minute following `style.md`.
4. Check it on a phone-sized screen: is the hero seen first, can dangers be told from decoration, does it run smoothly?

Tell the person exactly what to press and what they should see. Ask for one thing to change. Stop.

### 5. Grow it

Add new pieces one at a time and always look at them beside the first finished picture. If something does not fit, change the piece or, with the person's agreement, the rule. Do not let both drift.

### 6. Finish

Tune light and colour over the whole screen. Compare with the three words from step 1. List what is unfinished or untested.

## Sharing a picture (optional)

After the person has chosen a picture in step 1, ask once whether they want to add it to the public gallery. If they say no or ignore it, do not ask again.

If yes: save the picture as a JPG (turn SVG or HTML into a picture, or ask them for a screenshot) and give them the file's location with the share page address `https://tiny-solver.github.io/game-art-styles/share/`. They choose a name or stay anonymous, read the conditions and send it themselves. Never upload it, fill in the form or agree on their behalf. Someone reviews each picture before it appears.

## What to say at the end of each step

Keep it short: the result, where the files are, what the step asked you to say, what you could not check, and the single choice you need.
