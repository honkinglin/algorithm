import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/matrix/73.md', tracer: 'setZeroes', fn: 'setZeroes', args: ['matrix'], inplace: 0,
  gen: () => { const m = 1 + rnd(4); const n = 1 + rnd(4); return { matrix: Array.from({ length: m }, () => Array.from({ length: n }, () => (rnd(4) === 0 ? 0 : 1 + rnd(3)))) } },
  brute: ({ matrix }) => { const m = matrix.length; const n = matrix[0].length; const rows = new Set(); const cols = new Set(); matrix.forEach((r, i) => r.forEach((v, j) => { if (v === 0) { rows.add(i); cols.add(j) } })); return matrix.map((r, i) => r.map((v, j) => (rows.has(i) || cols.has(j) ? 0 : v))) },
}
