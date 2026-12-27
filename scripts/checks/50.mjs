import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/50.md', tracer: 'myPow', fn: 'myPow', args: ['x', 'n'],
  gen: () => { const x = rnd(4) ? rnd(9) - 4 : (rnd(41) - 20) / 10; const n = rnd(25) - 12; return { x, n: x === 0 ? Math.abs(n) : n } },
  brute: ({ x, n }) => x ** n,
  valid: ({ x, n }, got) => Math.abs(got - x ** n) <= 1e-8 * Math.max(1, Math.abs(x ** n)),
}
