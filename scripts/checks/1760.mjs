import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/1760.md', tracer: 'minimumSize', fn: 'minimumSize', args: ['nums', 'maxOperations'],
  gen: () => ({ nums: ints(1 + rnd(4), 1, 30), maxOperations: 1 + rnd(10) }),
  brute: ({ nums, maxOperations }) => { for (let x = 1; ; x++) if (nums.reduce((a, n) => a + Math.ceil(n / x) - 1, 0) <= maxOperations) return x },
}
