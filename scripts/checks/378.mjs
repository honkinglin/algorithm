import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/heap/378.md', tracer: 'kthSmallest', fn: 'kthSmallest', args: ['matrix', 'k'],
  gen: () => { const n = 1 + rnd(3); const g = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g[i][j] = Math.max(i ? g[i - 1][j] : 0, j ? g[i][j - 1] : 0) + rnd(4); return { matrix: g, k: 1 + rnd(n * n) } },
  brute: ({ matrix, k }) => matrix.flat().sort((a, b) => a - b)[k - 1],
}
