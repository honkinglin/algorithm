import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/240.md', tracer: 'searchMatrixII', fn: 'searchMatrix', args: ['matrix', 'target'],
  gen: () => { const m = 1 + rnd(5), n = 1 + rnd(5); const g = []; for (let i = 0; i < m; i++) { g.push([]); for (let j = 0; j < n; j++) g[i].push(Math.max(i ? g[i - 1][j] : 0, j ? g[i][j - 1] : 0) + rnd(4)) } return { matrix: g, target: rnd(g[m - 1][n - 1] + 3) } },
  brute: ({ matrix, target }) => matrix.flat().includes(target),
}
