import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/143.md', tracer: 'reorderList', fn: 'reorderList', args: ['head'], list: ['head'], inplace: 0,
  gen: () => ({ head: ints(1 + rnd(8), 1, 9) }),
  brute: ({ head }) => { const o = []; let i = 0, j = head.length - 1; while (i <= j) { o.push(head[i++]); if (i <= j) o.push(head[j--]) } return o },
}
