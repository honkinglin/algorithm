import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/141.md', tracer: 'hasCycle', fn: 'hasCycle', args: ['head', 'pos'], list: ['head'],
  cycle: true, // 把链表尾接回下标 pos 的节点，函数只接收 head
  gen: () => { const n = rnd(9); return { head: ints(n, 1, 9), pos: n ? rnd(n + 1) - 1 : -1 } },
  brute: ({ pos }) => pos >= 0,
}
