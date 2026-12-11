import { rnd } from './_gen.mjs'
import { sortedUnique } from './704.mjs'
export default {
  page: 'docs/zh/binary-search/35.md', tracer: 'searchInsert', fn: 'searchInsert', args: ['nums', 'target'],
  gen: () => { const nums = sortedUnique(1 + rnd(10)); return { nums, target: rnd(2) ? nums[rnd(nums.length)] : rnd(25) - 12 } },
  brute: ({ nums, target }) => nums.filter((v) => v < target).length,
}
