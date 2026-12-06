import { rnd, str, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/3090.md', tracer: 'maximumLengthSubstring', fn: 'maximumLengthSubstring', args: ['s'],
  gen: () => ({ s: str('abc', 2 + rnd(11)) }),
  brute: ({ s }) => Math.max(...ranges(s.length).filter(([i, j]) => {
    const c = {}
    for (const ch of s.slice(i, j + 1)) c[ch] = (c[ch] || 0) + 1
    return Object.values(c).every((v) => v <= 2)
  }).map(([i, j]) => j - i + 1)),
}
