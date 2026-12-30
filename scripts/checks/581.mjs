import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/581.md', tracer: 'unsortedSubarray', fn: 'findUnsortedSubarray', args: ['nums'],
  gen: () => ({ nums: rnd(5) ? ints(1 + rnd(9), 1, 6) : ints(1 + rnd(9), 1, 6).sort((a, b) => a - b) }),
  brute: ({ nums }) => { const s = [...nums].sort((a, b) => a - b); const d = nums.map((v, i) => (v !== s[i] ? i : -1)).filter((i) => i >= 0); return d.length ? d.at(-1) - d[0] + 1 : 0 },
}
