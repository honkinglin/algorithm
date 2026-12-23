import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/128.md', tracer: 'longestConsecutive', fn: 'longestConsecutive', args: ['nums'],
  gen: () => ({ nums: ints(rnd(12), -4, 9) }),
  brute: ({ nums }) => { const a = [...new Set(nums)].sort((x, y) => x - y); let best = 0, run = 0; a.forEach((v, i) => { run = i && a[i - 1] === v - 1 ? run + 1 : 1; best = Math.max(best, run) }); return best },
}
