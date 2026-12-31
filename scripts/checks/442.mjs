import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/442.md', tracer: 'findDuplicates', fn: 'findDuplicates', args: ['nums'], unordered: true,
  gen: () => { const n = 1 + rnd(10); const pool = Array.from({ length: n }, (_, i) => [i + 1, i + 1]).flat(); return { nums: Array.from({ length: n }, () => pool.splice(rnd(pool.length), 1)[0]) } },
  brute: ({ nums }) => [...new Set(nums.filter((x, i) => nums.indexOf(x) !== i))],
}
