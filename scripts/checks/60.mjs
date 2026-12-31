import { rnd } from './_gen.mjs'
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1))
const perms = (s) => (s.length <= 1 ? [s] : [...s].flatMap((c, i) => perms(s.slice(0, i) + s.slice(i + 1)).map((p) => c + p)))
export default {
  page: 'docs/zh/backtrack/60.md', tracer: 'getPermutation', fn: 'getPermutation', args: ['n', 'k'],
  gen: () => { const n = 1 + rnd(6); return { n, k: 1 + rnd(fact(n)) } },
  brute: ({ n, k }) => perms('123456789'.slice(0, n))[k - 1],
}
