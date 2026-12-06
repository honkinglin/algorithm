import { rnd, str, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/1358.md', tracer: 'numberOfSubstrings', fn: 'numberOfSubstrings', args: ['s'],
  gen: () => ({ s: str('abc', 3 + rnd(10)) }),
  brute: ({ s }) => ranges(s.length).filter(([i, j]) => ['a', 'b', 'c'].every((c) => s.slice(i, j + 1).includes(c))).length,
}
