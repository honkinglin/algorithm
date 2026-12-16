import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/70.md', tracer: 'climbStairs', fn: 'climbStairs', args: ['n'],
  gen: () => ({ n: 1 + rnd(20) }),
  brute: ({ n }) => { let a = 1; let b = 1; for (let i = 2; i <= n; i++) [a, b] = [b, a + b]; return b },
}
