import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/221.md', tracer: 'maximalSquare', fn: 'maximalSquare', args: ['matrix'],
  gen: () => { const m = 1 + rnd(5), n = 1 + rnd(6); return { matrix: Array.from({ length: m }, () => Array.from({ length: n }, () => (rnd(4) ? '1' : '0'))) } },
  brute: ({ matrix }) => { let best = 0; const m = matrix.length, n = matrix[0].length; for (let k = 1; k <= Math.min(m, n); k++) for (let i = 0; i + k <= m; i++) for (let j = 0; j + k <= n; j++) if (matrix.slice(i, i + k).every((r) => r.slice(j, j + k).every((v) => v === '1'))) best = k * k; return best },
}
