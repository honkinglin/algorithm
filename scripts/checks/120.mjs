import { rnd, ints } from './_gen.mjs'
const go = (t, i, j) => (i === t.length ? 0 : t[i][j] + Math.min(go(t, i + 1, j), go(t, i + 1, j + 1)))
export default {
  page: 'docs/zh/dynamic-programming/120.md', tracer: 'triangleMin', fn: 'minimumTotal', args: ['triangle'],
  gen: () => ({ triangle: Array.from({ length: 1 + rnd(5) }, (_, i) => ints(i + 1, -9, 9)) }),
  brute: ({ triangle }) => go(triangle, 0, 0),
}
