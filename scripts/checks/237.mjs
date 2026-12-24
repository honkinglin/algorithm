import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/237.md', tracer: 'deleteListNode', fn: 'deleteNode', args: ['head', 'node'], list: ['head'], listOut: true,
  jsFn: '(head, v) => { let p = head; while (p.val !== v) p = p.next; deleteNode(p); return head }',
  pyFn: 'lambda head, v: ((lambda p: Solution().deleteNode(p))(next(p for p in iter_nodes(head) if p.val == v)), head)[1]',
  gen: () => { const head = Array.from({ length: 10 }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, 2 + rnd(6)); return { head, node: head[rnd(head.length - 1)] } },
  brute: ({ head, node }) => head.filter((v) => v !== node),
}
