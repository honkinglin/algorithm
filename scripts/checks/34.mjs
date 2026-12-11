import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/34.md', tracer: 'searchRange', fn: 'searchRange', args: ['nums', 'target'],
  gen: () => ({ nums: ints(rnd(11), -4, 4).sort((a, b) => a - b), target: rnd(11) - 5 }),
  brute: ({ nums, target }) => { const i = nums.indexOf(target); return i < 0 ? [-1, -1] : [i, nums.lastIndexOf(target)] },
}
