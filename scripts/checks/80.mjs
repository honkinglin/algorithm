import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/80.md', tracer: 'removeDupTwice', fn: 'removeDuplicates', args: ['nums'],
  // 比较返回的长度 k 和前 k 个元素
  jsFn: '(nums) => { const k = removeDuplicates(nums); return nums.slice(0, k) }',
  pyFn: 'lambda nums: (lambda k: nums[:k])(Solution().removeDuplicates(nums))',
  gen: () => ({ nums: ints(1 + rnd(12), 0, 4).sort((a, b) => a - b) }),
  brute: ({ nums }) => nums.filter((x, i) => nums.indexOf(x) > i - 2),
}
