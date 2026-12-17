import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/78.md', tracer: 'subsets', fn: 'subsets', args: ['nums'], unordered: true,
  gen: () => ({ nums: [...Array(10).keys()].sort(() => Math.random() - 0.5).slice(0, 1 + rnd(3)) }),
  brute: ({ nums }) => { const out = []; for (let m = 0; m < 1 << nums.length; m++) out.push(nums.filter((_, i) => (m >> i) & 1)); return out },
}
