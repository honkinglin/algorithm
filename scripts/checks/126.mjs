import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/126.md', tracer: 'ladderPaths', fn: 'findLadders', args: ['beginWord', 'endWord', 'wordList'], unordered: true,
  gen: () => { const wordList = [...new Set(Array.from({ length: 1 + rnd(8) }, () => str('abc', 3)))]; const endWord = rnd(5) ? wordList[rnd(wordList.length)] : str('abc', 3); let beginWord = str('abc', 3); while (beginWord === endWord) beginWord = str('abc', 3); return { beginWord, endWord, wordList } },
  brute: ({ beginWord, endWord, wordList }) => {
    if (!wordList.includes(endWord)) return []
    const off = (a, b) => [...a].filter((c, i) => c !== b[i]).length === 1
    const all = []
    const go = (w, path) => { if (w === endWord) { all.push(path); return } for (const x of wordList) if (!path.includes(x) && off(w, x)) go(x, [...path, x]) }
    go(beginWord, [beginWord])
    const min = Math.min(...all.map((p) => p.length))
    return all.filter((p) => p.length === min)
  },
}
