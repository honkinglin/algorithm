import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/213.md', tracer: 'robCircle', fn: 'rob', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(9), 0, 20) }),
  brute: ({ nums }) => { const n = nums.length; if (n === 1) return nums[0]; let best = 0; for (let m = 0; m < 1 << n; m++) { let ok = true, s = 0; for (let i = 0; i < n; i++) if ((m >> i) & 1) { if ((m >> ((i + 1) % n)) & 1) ok = false; s += nums[i] } if (ok) best = Math.max(best, s) } return best },
}
