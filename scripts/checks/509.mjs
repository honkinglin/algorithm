import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/509.md', tracer: 'fibonacci', fn: 'fib', args: ['n'],
  gen: () => ({ n: rnd(13) }),
  brute: ({ n }) => { const f = (k) => (k < 2 ? k : f(k - 1) + f(k - 2)); return f(n) },
}
