import { ints, rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/47.md', tracer: 'permuteUnique', fn: 'permuteUnique', args: ['nums'], unordered: true,
  gen: () => ({ nums: ints(1 + rnd(4), 1, 3) }),
  brute: ({ nums }) => { const perm = (a) => (a.length ? a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])) : [[]]); return [...new Set(perm(nums).map((p) => JSON.stringify(p)))].map((s) => JSON.parse(s)) },
}
