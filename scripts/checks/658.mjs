import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/658.md', tracer: 'findClosestElements', fn: 'findClosestElements', args: ['arr', 'k', 'x'],
  gen: () => {
    const arr = ints(1 + rnd(9), -4, 8).sort((a, b) => a - b)
    return { arr, k: 1 + rnd(arr.length), x: -5 + rnd(15) }
  },
  brute: ({ arr, k, x }) => [...arr].sort((a, b) => Math.abs(a - x) - Math.abs(b - x) || a - b).slice(0, k).sort((a, b) => a - b),
}
