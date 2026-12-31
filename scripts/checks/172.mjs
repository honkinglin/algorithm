import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/172.md', tracer: 'trailingZeroes', fn: 'trailingZeroes', args: ['n'],
  gen: () => ({ n: rnd(400) }),
  brute: ({ n }) => { let f = 1n; for (let i = 2n; i <= BigInt(n); i++) f *= i; return String(f).match(/0*$/)[0].length },
}
