import { rnd, str, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/2730.md', tracer: 'longestSemiRepetitiveSubstring', fn: 'longestSemiRepetitiveSubstring', args: ['s'],
  gen: () => ({ s: str('012', 1 + rnd(12)) }),
  brute: ({ s }) => Math.max(...ranges(s.length).filter(([i, j]) => {
    let p = 0
    for (let x = i + 1; x <= j; x++) if (s[x] === s[x - 1]) p++
    return p <= 1
  }).map(([i, j]) => j - i + 1)),
}
