import { rnd, str, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/3.md', tracer: 'lengthOfLongestSubstring', fn: 'lengthOfLongestSubstring', args: ['s'],
  gen: () => ({ s: str('abcd', rnd(12)) }),
  brute: ({ s }) => Math.max(0, ...ranges(s.length).filter(([i, j]) => new Set(s.slice(i, j + 1)).size === j - i + 1).map(([i, j]) => j - i + 1)),
}
