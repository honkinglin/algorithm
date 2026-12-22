# Copilot instructions

This repository is a VitePress site of algorithm study notes. Chinese pages live in `docs/zh/`
and are the source of truth; English pages live in `docs/en/` with the same folder and file names.
The authoring guide (page structure, components, tracer format) is in `CONTRIBUTING.md`.
To turn Chinese pages into story-style explainers, follow `.github/prompts/story-explainer.prompt.md`
and verify each problem with `node scripts/verify-explainer.mjs scripts/checks/<n>.mjs`.

## Translating a Chinese page to English

When asked to translate `docs/zh/<topic>/<n>.md`, write `docs/en/<topic>/<n>.md`:

1. **Keep the structure identical**: same sections, same order, same emoji headings, same components
   and the same props. Only translate human-readable text.
2. **Translate inside component props too**: `title`, `caption`, and every `text` in `:lines` of
   `<ComicPanel>`; `input-label` of `<AlgoPlayer>` if it contains Chinese. Strings inside these props
   must keep using single quotes, and must not contain unescaped `'` (write "it is", not "it's", or
   use a typographic apostrophe `’`).
3. **Never change**: code, variable names, array data (`:cells`, `:window`, `:marks`, `:pointers`),
   `<Badge>` tags, or links to LeetCode. Relative links like `./209.md` stay the same.
   Code comments in the code blocks should be translated.
4. **Tracers**: if the page imports a tracer such as
   `../../.vitepress/theme/tracers/lengthOfLongestSubstring.js`, create a sibling file
   `lengthOfLongestSubstring.en.js` that is a copy of the Chinese one with only the `say` strings
   (and comments) translated, then import the `.en.js` file in the English page. Do not change
   `code`, `line` numbers, or the algorithm logic.
   `vars[].name`, table `label`s and table `cols` are display text too, so translate them in the `.en.js`
   copy (e.g. `'n（还要种）'` → `'n (left to plant)'`); everything else in each step must stay identical.
   **Exception, tracers built on a shared engine** (`_grid.js`, `_heap.js`, and every tracer that imports
   them): do not copy. Write the narration once with `T(中文, English)` from `tracers/_lang.js`, then make
   `xxx.en.js` a three-line wrapper (`export { code }`; `export const trace = withLang('en', zhTrace)`),
   see `numIslands.en.js`. The Chinese output must stay unchanged.
   Check with `node scripts/verify-en.mjs <n>` (all Chinese pages with a player: no argument).
5. Inside component props such as `:lines="[...]"` never use a straight double quote `"`; it ends the
   attribute and breaks the build. Use typographic quotes “ ” instead.
6. The player UI (buttons, tooltips) switches language automatically; do not edit
   `AlgoPlayer.vue` for translation.
7. Use the English problem statement and examples from leetcode.com rather than translating the
   Chinese statement word for word.

## Glossary

| 中文 | English |
| --- | --- |
| 小L / 小R | L / R (the two buddies) |
| 珠子 | bead |
| 手链 | bracelet |
| 拆 / 串 | take off / string on |
| 窗口 | window |
| 最长纪录 | best record |
| 故事 | Story |
| 先想最笨的办法 | Start with the brute force |
| 关键洞察 | Key insight |
| 一步一步看 | Step by step |
| 模板 | Template |
| 代码实现 | Implementation |
| 易错点 | Common pitfalls |
| 复杂度分析 | Complexity Analysis |
| 同类题 | Related problems |
| 链接 | Links |

Tone: short, friendly, conversational sentences, the same as the Chinese version.
