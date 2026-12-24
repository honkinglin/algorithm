import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/138.md', tracer: 'copyRandomList', fn: 'copyRandomList', args: ['head'], random: true,
  gen: () => { const n = rnd(7); const vals = ints(n, -9, 19); const random = Array.from({ length: n }, () => rnd(n + 1) - 1); return { vals, random, head: vals.map((v, i) => [v, random[i] === -1 ? null : random[i]]) } },
  brute: ({ head }) => head,
}
