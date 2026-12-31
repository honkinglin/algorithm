import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/matrix/59.md', tracer: 'spiralFill', fn: 'generateMatrix', args: ['n'],
  gen: () => ({ n: 1 + rnd(4) }),
  brute: ({ n }) => { const g = Array.from({ length: n }, () => Array(n).fill(0)); let v = 1; for (let k = 0; v <= n * n; k++) { const e = n - 1 - k; if (k === e) { g[k][k] = v++; break } for (let j = k; j < e; j++) g[k][j] = v++; for (let i = k; i < e; i++) g[i][e] = v++; for (let j = e; j > k; j--) g[e][j] = v++; for (let i = e; i > k; i--) g[i][k] = v++ } return g },
}
