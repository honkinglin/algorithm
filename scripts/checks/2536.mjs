import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/difference-array/2536.md', tracer: 'rangeAddQueries', fn: 'rangeAddQueries', args: ['n', 'queries'],
  gen: () => { const n = 1 + rnd(5); return { n, queries: Array.from({ length: 1 + rnd(5) }, () => { const a = rnd(n), b = rnd(n); return [a, b, a + rnd(n - a), b + rnd(n - b)] }) } },
  brute: ({ n, queries }) => Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => queries.filter(([a, b, x, y]) => a <= r && r <= x && b <= c && c <= y).length)),
}
