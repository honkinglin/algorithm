import { rnd } from './_gen.mjs'
const chain = (s) => [...s].sort((a, b) => a - b).every((v, i, t) => !i || v % t[i - 1] === 0)
export default {
  page: 'docs/zh/dynamic-programming/368.md', tracer: 'divisibleSubset', fn: 'largestDivisibleSubset', args: ['nums'],
  gen: () => { const s = new Set(); const n = 1 + rnd(7); while (s.size < n) s.add(1 + rnd(24)); return { nums: [...s] } },
  brute: ({ nums }) => { let best = 0; for (let m = 1; m < 1 << nums.length; m++) { const s = nums.filter((_, i) => (m >> i) & 1); if (chain(s)) best = Math.max(best, s.length) } return best },
  valid: (input, got) => {
    const a = typeof got === 'string' ? JSON.parse(got) : got
    let best = 0
    for (let m = 1; m < 1 << input.nums.length; m++) { const s = input.nums.filter((_, i) => (m >> i) & 1); if (chain(s)) best = Math.max(best, s.length) }
    return Array.isArray(a) && a.length === best && chain(a) && a.every((v) => input.nums.includes(v)) && new Set(a).size === a.length
  },
}
