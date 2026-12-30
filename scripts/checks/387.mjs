import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/387.md', tracer: 'firstUniqChar', fn: 'firstUniqChar', args: ['s'],
  gen: () => ({ s: str('abcde', 1 + rnd(10)) }),
  brute: ({ s }) => [...s].findIndex((c) => s.indexOf(c) === s.lastIndexOf(c)),
}
