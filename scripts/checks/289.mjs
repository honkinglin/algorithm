import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/matrix/289.md', tracer: 'gameOfLife', fn: 'gameOfLife', args: ['board'], inplace: 0,
  gen: () => { const n = 1 + rnd(5); return { board: Array.from({ length: 1 + rnd(4) }, () => ints(n, 0, 1)) } },
  brute: ({ board }) => board.map((r, i) => r.map((v, j) => { let k = -v; for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) k += board[i + a]?.[j + b] ?? 0; return k === 3 || (v && k === 2) ? 1 : 0 })),
}
