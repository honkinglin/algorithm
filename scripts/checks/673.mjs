import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/673.md', tracer: 'countLIS', fn: 'findNumberOfLIS', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(8), 1, 6) }),
  brute: ({ nums: a }) => {
    let best = 0; let n = 0
    for (let m = 1; m < 1 << a.length; m++) {
      const s = a.filter((_, i) => (m >> i) & 1)
      if (!s.every((v, i) => !i || s[i - 1] < v)) continue
      if (s.length > best) { best = s.length; n = 1 } else if (s.length === best) n++
    }
    return n
  },
}
