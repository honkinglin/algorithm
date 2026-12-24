import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/90.md', tracer: 'subsetsWithDup', fn: 'subsetsWithDup', args: ['nums'], unordered: true,
  gen: () => ({ nums: ints(1 + rnd(5), 1, 4) }),
  brute: ({ nums }) => {
    const a = [...nums].sort((x, y) => x - y)
    const seen = new Set()
    for (let m = 0; m < 1 << a.length; m++) seen.add(JSON.stringify(a.filter((_, i) => (m >> i) & 1)))
    return [...seen].map((s) => JSON.parse(s))
  },
}
