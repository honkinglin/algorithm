import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/474.md', tracer: 'onesAndZeroes', fn: 'findMaxForm', args: ['strs', 'm', 'n'],
  gen: () => ({ strs: Array.from({ length: 1 + rnd(6) }, () => str('01', 1 + rnd(4))), m: rnd(6), n: rnd(6) }),
  brute: ({ strs, m, n }) => {
    let best = 0
    for (let k = 0; k < 1 << strs.length; k++) {
      const s = strs.filter((_, i) => (k >> i) & 1); const all = s.join('')
      if (all.split('0').length - 1 <= m && all.split('1').length - 1 <= n) best = Math.max(best, s.length)
    }
    return best
  },
}
