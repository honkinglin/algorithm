import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/79.md', tracer: 'exist', fn: 'exist', args: ['board', 'word'],
  gen: () => { const m = 1 + rnd(2); const n = 1 + rnd(3); return { board: Array.from({ length: m }, () => [...str('ABC', n)]), word: str('ABC', 1 + rnd(4)) } },
  // 列出所有不重复走格子的路径，看有没有拼出 word 的
  brute: ({ board, word }) => { let all = []; board.forEach((r, i) => r.forEach((_, j) => all.push([[i, j]]))); for (let len = 1; len < word.length; len++) all = all.flatMap((p) => { const [a, b] = p.at(-1); return [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]].filter(([x, y]) => board[x]?.[y] !== undefined && !p.some(([u, v]) => u === x && v === y)).map((q) => [...p, q]) }); return all.some((p) => p.map(([x, y]) => board[x][y]).join('') === word) },
}
