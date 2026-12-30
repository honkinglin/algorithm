import { rnd } from './_gen.mjs'
const best = (n) => { let b = 0; for (let j = 1; j < n; j++) b = Math.max(b, j * (n - j), j * best(n - j)); return b }
export default {
  page: 'docs/zh/dynamic-programming/343.md', tracer: 'integerBreak', fn: 'integerBreak', args: ['n'],
  gen: () => ({ n: 2 + rnd(13) }),
  brute: ({ n }) => best(n),
}
