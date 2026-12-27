import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/6.md', tracer: 'zigzag', fn: 'convert', args: ['s', 'numRows'],
  gen: () => ({ s: str('abcde', 1 + rnd(12)), numRows: 1 + rnd(5) }),
  // 按周期直接算每个字符在第几行
  brute: ({ s, numRows: n }) => (n === 1 ? s : Array.from({ length: n }, (_, r) => [...s].filter((_, i) => Math.min(i % (2 * n - 2), 2 * n - 2 - (i % (2 * n - 2))) === r).join('')).join('')),
}
