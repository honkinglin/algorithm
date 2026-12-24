import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/212.md', tracer: 'wordSearchII', fn: 'findWords', args: ['board', 'words'], unordered: true,
  gen: () => { const m = 1 + rnd(3), n = 1 + rnd(4); return { board: Array.from({ length: m }, () => [...str('abc', n)]), words: [...new Set(Array.from({ length: 1 + rnd(5) }, () => str('abc', 1 + rnd(5))))] } },
  brute: ({ board, words }) => words.filter((w) => { const go = (r, c, k, seen) => { if (board[r]?.[c] !== w[k] || seen.has(`${r},${c}`)) return false; if (k === w.length - 1) return true; const s = new Set([...seen, `${r},${c}`]); return go(r + 1, c, k + 1, s) || go(r - 1, c, k + 1, s) || go(r, c + 1, k + 1, s) || go(r, c - 1, k + 1, s) }; return board.some((row, i) => row.some((_, j) => go(i, j, 0, new Set()))) }),
}
