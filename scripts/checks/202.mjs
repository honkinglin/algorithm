import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/202.md', tracer: 'isHappy', fn: 'isHappy', args: ['n'],
  gen: () => ({ n: 1 + rnd(rnd(2) ? 60 : 3000) }),
  brute: ({ n }) => {
    const seen = new Set()
    while (n !== 1 && !seen.has(n)) {
      seen.add(n)
      n = String(n).split('').reduce((s, d) => s + d * d, 0)
    }
    return n === 1
  },
}
