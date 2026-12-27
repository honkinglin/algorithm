import { rnd } from './_gen.mjs'
const isUgly = (x) => { for (const p of [2, 3, 5]) while (x % p === 0) x /= p; return x === 1 }
export default {
  page: 'docs/zh/heap/264.md', tracer: 'uglyNumber', fn: 'nthUglyNumber', args: ['n'],
  gen: () => ({ n: 1 + rnd(15) }),
  brute: ({ n }) => { let x = 0; while (n) if (isUgly(++x)) n--; return x },
}
