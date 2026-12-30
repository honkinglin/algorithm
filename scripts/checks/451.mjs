import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/451.md', tracer: 'frequencySort', fn: 'frequencySort', args: ['s'],
  gen: () => ({ s: str('abcAB', 1 + rnd(12)) }),
  brute: () => '',
  valid: ({ s }, got) => {
    const g = String(got)
    if ([...g].sort().join('') !== [...s].sort().join('')) return false
    const runs = g.match(/(.)\1*/g)
    return new Set(runs.map((r) => r[0])).size === runs.length && runs.every((r, i) => !i || runs[i - 1].length >= r.length)
  },
}
