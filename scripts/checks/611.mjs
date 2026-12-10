import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/611.md', tracer: 'triangleNumber', fn: 'triangleNumber', args: ['nums'],
  gen: () => ({ nums: ints(rnd(8), 0, 6) }),
  brute: ({ nums }) => {
    let c = 0
    for (let a = 0; a < nums.length; a++) for (let b = a + 1; b < nums.length; b++) for (let d = b + 1; d < nums.length; d++) {
      const [x, y, z] = [nums[a], nums[b], nums[d]].sort((p, q) => p - q)
      if (x + y > z) c++
    }
    return c
  },
}
