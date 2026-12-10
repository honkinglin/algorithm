import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/1471.md', tracer: 'getStrongest', fn: 'getStrongest', args: ['arr', 'k'], unordered: true,
  gen: () => { const arr = ints(1 + rnd(9), -5, 9); return { arr, k: 1 + rnd(arr.length) } },
  brute: ({ arr, k }) => {
    const s = [...arr].sort((a, b) => a - b)
    const m = s[(s.length - 1) >> 1]
    return [...arr].sort((a, b) => Math.abs(b - m) - Math.abs(a - m) || b - a).slice(0, k)
  },
}
