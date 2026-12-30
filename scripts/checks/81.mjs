import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/81.md', tracer: 'searchRotatedII', fn: 'search', args: ['nums', 'target'],
  gen: () => { const s = ints(1 + rnd(10), 0, 4).sort((a, b) => a - b); const k = rnd(s.length); return { nums: [...s.slice(k), ...s.slice(0, k)], target: rnd(6) } },
  brute: ({ nums, target }) => nums.includes(target),
}
