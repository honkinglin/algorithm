import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/130.md', tracer: 'solveRegions', fn: 'solve', args: ['board'], inplace: 0,
  gen: () => { const m = 1 + rnd(5); const n = 1 + rnd(6); return { board: Array.from({ length: m }, () => Array.from({ length: n }, () => (rnd(2) ? 'O' : 'X'))) } },
  brute: ({ board }) => {
    const m = board.length
    const n = board[0].length
    const safe = board.map((r, i) => r.map((x, j) => x === 'O' && (i === 0 || j === 0 || i === m - 1 || j === n - 1)))
    for (let t = 0; t < m * n; t++) for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (board[i][j] === 'O' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => safe[i + a]?.[j + b])) safe[i][j] = true
    return safe.map((r) => r.map((s) => (s ? 'O' : 'X')))
  },
}
