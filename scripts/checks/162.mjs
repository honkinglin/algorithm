import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/162.md', tracer: 'findPeak', fn: 'findPeakElement', args: ['nums'],
  gen: () => { const a = [rnd(9)]; const len = 1 + rnd(10); while (a.length < len) { const v = rnd(9); if (v !== a.at(-1)) a.push(v) } return { nums: a } },
  valid: ({ nums }, i) => Number.isInteger(i) && i >= 0 && i < nums.length && (i === 0 || nums[i] > nums[i - 1]) && (i === nums.length - 1 || nums[i] > nums[i + 1]),
  brute: () => 0,
}
