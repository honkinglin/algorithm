import { rnd } from './_gen.mjs'
export const sortedUnique = (n) => [...new Set(Array.from({ length: n }, () => rnd(21) - 10))].sort((a, b) => a - b)
export default {
  page: 'docs/zh/binary-search/704.md', tracer: 'binarySearch', fn: 'search', args: ['nums', 'target'],
  gen: () => { const nums = sortedUnique(1 + rnd(10)); return { nums, target: rnd(2) ? nums[rnd(nums.length)] : rnd(25) - 12 } },
  brute: ({ nums, target }) => nums.indexOf(target),
}
