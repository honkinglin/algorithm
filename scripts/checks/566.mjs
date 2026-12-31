import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/matrix/566.md', tracer: 'reshapeMatrix', fn: 'matrixReshape', args: ['mat', 'r', 'c'],
  gen: () => { const m = 1 + rnd(3), n = 1 + rnd(3); return { mat: Array.from({ length: m }, () => ints(n, 1, 9)), r: 1 + rnd(6), c: 1 + rnd(6) } },
  brute: ({ mat, r, c }) => { const f = mat.flat(); return f.length === r * c ? Array.from({ length: r }, (_, i) => f.slice(i * c, (i + 1) * c)) : mat },
}
