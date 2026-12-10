import { rnd, ints } from './_gen.mjs'
const sums = (nums) => {
  const r = []
  for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) for (let k = j + 1; k < nums.length; k++) r.push(nums[i] + nums[j] + nums[k])
  return r
}
export default {
  page: 'docs/zh/two-pointer/16.md', tracer: 'threeSumClosest', fn: 'threeSumClosest', args: ['nums', 'target'],
  // 题目保证只有一个最接近的解：重新抽签，直到最近的和唯一
  gen: () => {
    for (;;) {
      const nums = ints(3 + rnd(6), -6, 6), target = -8 + rnd(17), s = sums(nums)
      const d = Math.min(...s.map((x) => Math.abs(x - target)))
      if (new Set(s.filter((x) => Math.abs(x - target) === d)).size === 1) return { nums, target }
    }
  },
  brute: ({ nums, target }) => sums(nums).sort((x, y) => Math.abs(x - target) - Math.abs(y - target))[0],
}
