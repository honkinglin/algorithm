import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/127.md', tracer: 'wordLadder', fn: 'ladderLength', args: ['beginWord', 'endWord', 'wordList'],
  gen: () => { const wordList = [...new Set(Array.from({ length: 1 + rnd(8) }, () => str('abc', 3)))]; return { beginWord: str('abc', 3), endWord: rnd(5) ? wordList[rnd(wordList.length)] : str('abc', 3), wordList } },
  brute: ({ beginWord, endWord, wordList }) => {
    if (!wordList.includes(endWord)) return 0
    const off = (a, b) => [...a].filter((c, i) => c !== b[i]).length === 1
    let best = Infinity
    const go = (w, used, d) => { if (w === endWord) { best = Math.min(best, d); return } for (const x of wordList) if (!used.has(x) && x !== beginWord && off(w, x)) go(x, new Set([...used, x]), d + 1) }
    go(beginWord, new Set(), 1)
    return best === Infinity ? 0 : best
  },
}
