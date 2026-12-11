import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/1283.md', tracer: 'smallestDivisor', fn: 'smallestDivisor', args: ['nums', 'threshold'],
  gen: () => { const nums = ints(1 + rnd(5), 1, 40); return { nums, threshold: nums.length + rnd(30) } },
  brute: ({ nums, threshold }) => { for (let d = 1; ; d++) if (nums.reduce((a, n) => a + Math.ceil(n / d), 0) <= threshold) return d },
}
