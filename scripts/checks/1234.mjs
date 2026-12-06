import { rnd, str, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/1234.md', tracer: 'balancedString', fn: 'balancedString', args: ['s'],
  gen: () => ({ s: str('QWER', 4 * (1 + rnd(3))) }),
  brute: ({ s }) => {
    const n = s.length, m = n / 4
    const count = (t, c) => [...t].filter((x) => x === c).length
    if ([...'QWER'].every((c) => count(s, c) === m)) return 0
    let best = n
    for (const [i, j] of ranges(n)) {
      const out = s.slice(0, i) + s.slice(j + 1)
      if ([...'QWER'].every((c) => count(out, c) <= m)) best = Math.min(best, j - i + 1)
    }
    return best
  },
}
