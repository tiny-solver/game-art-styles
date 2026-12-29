# Game Art Styles · 게임 아트 스타일

One scene drawn in 34 game art styles beside scenes from real games, plain-language keywords and a flashcard game.
AI로 그린 컨셉아트와 실제 게임 장면을 나란히 보고, 키워드를 카드 게임으로 익히는 갤러리입니다.

**Open it / 열기:** https://tiny-solver.github.io/game-art-styles/

## Run it / 실행

```sh
npm install
npm run dev
```

Needs Node 22.23 or later. `npm run build` checks the data and writes a static site to `dist/`. There is no server and no database.

## Add something / 추가하기

| What | Where |
|---|---|
| A game | One line in `src/data/games.js`: style, name, genre, id of a video on an official YouTube channel, which still to show (0 to 3) |
| A keyword | One line in `src/data/keywords.js` |
| A way to group the cards | One entry in `src/data/rules.js`; every style must appear once |
| A game in the time line, or which arts fed a style | `src/data/history.js`; every style must appear once |
| A part to shuffle in Find my style | `src/data/mine.js`, then `npm run skill` |
| A step in how games, animation and film are made | `src/data/process.js` |
| A fork in the family tree | `src/data/tree.js`; every style must be a leaf once |
| A tool for making games | One entry in `src/data/shop.js`, after reading its licence |
| A style | One entry in `src/data/styles.js`, plus a 16:9 PNG passed through `node scripts/images.mjs <folder>` |

Every text needs Korean and English. `npm run check` finds what is missing; `npm run check:videos` asks YouTube whether each video still plays and its still exists.

## For AI assistants / AI 도우미용 스킬

[`skills/find-my-art-style`](skills/find-my-art-style/SKILL.md) is a plain-text skill: it tells an AI assistant how to help you find a style, compare candidates, write one page of rules and test one playable minute. The site puts its address into the text it hands to Claude or Codex, so nothing has to be installed. To keep it, copy the folder into your assistant's skills folder (`~/.claude/skills/` for Claude Code, `~/.agents/skills/` for Codex).

Please do not add screenshots or artwork from commercial games. Videos and their stills are loaded from YouTube, and the concept art is made for this project.

## Licence / 이용 조건

- Code: [MIT](LICENSE)
- Text and comparison pictures (`src/data`, `public/img`): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), credit "tinysolver". The pictures were generated with AI.
- Game names, trailers and thumbnails belong to their owners. This project is not affiliated with them.
