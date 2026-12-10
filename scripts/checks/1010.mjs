import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/1010.md', tracer: 'numPairsDivisibleBy60', fn: 'numPairsDivisibleBy60', args: ['time'],
  gen: () => ({ time: ints(1 + rnd(8), 1, 150).map((x) => (rnd(2) ? x : 30 * (1 + rnd(5)))) }),
  brute: ({ time }) => { let c = 0; for (let i = 0; i < time.length; i++) for (let j = i + 1; j < time.length; j++) if ((time[i] + time[j]) % 60 === 0) c++; return c },
}
