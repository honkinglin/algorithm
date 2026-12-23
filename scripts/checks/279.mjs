import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/279.md', tracer: 'numSquares', fn: 'numSquares', args: ['n'],
  gen: () => ({ n: 1 + rnd(16) }),
  // 从 1 块开始试，能凑出就返回
  brute: ({ n }) => { const can = (s, k) => (k === 0 ? s === 0 : [1, 2, 3, 4].some((j) => j * j <= s && can(s - j * j, k - 1))); let k = 1; while (!can(n, k)) k++; return k },
}
