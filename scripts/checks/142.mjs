import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/142.md', tracer: 'detectCycle', fn: 'detectCycle', args: ['head', 'pos'], list: ['head'],
  cycle: true, nodeOut: true, // 返回节点（比较它的值），没有环返回 null
  gen: () => { const n = rnd(9); return { head: Array.from({ length: n }, (_, i) => i * 3 - 4), pos: n ? rnd(n + 1) - 1 : -1 } },
  brute: ({ head, pos }) => (pos >= 0 ? head[pos] : null),
}
