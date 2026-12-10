import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/prefix-sum/303.md', tracer: 'rangeSum', fn: 'sumRange', args: ['nums', 'queries'],
  jsFn: '(nums, queries) => { const o = new NumArray(nums); return queries.map(([l, r]) => o.sumRange(l, r)); }',
  cls: { name: 'NumArray', init: 1, method: 'sumRange' },
  gen: () => {
    const nums = ints(1 + rnd(8), -5, 5)
    const queries = Array.from({ length: 1 + rnd(4) }, () => { const l = rnd(nums.length); return [l, l + rnd(nums.length - l)] })
    return { nums, queries }
  },
  brute: ({ nums, queries }) => queries.map(([l, r]) => nums.slice(l, r + 1).reduce((a, b) => a + b, 0)),
}
