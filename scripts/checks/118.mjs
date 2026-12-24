import { rnd } from './_gen.mjs'
const C = (n, k) => (k === 0 || k === n ? 1 : C(n - 1, k - 1) + C(n - 1, k))
export default {
  page: 'docs/zh/dynamic-programming/118.md', tracer: 'generatePascal', fn: 'generate', args: ['numRows'],
  gen: () => ({ numRows: 1 + rnd(7) }),
  brute: ({ numRows }) => Array.from({ length: numRows }, (_, i) => Array.from({ length: i + 1 }, (_, j) => C(i, j))),
}
