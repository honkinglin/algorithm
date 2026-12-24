import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/725.md', tracer: 'splitListToParts', fn: 'splitListToParts', args: ['head', 'k'], list: ['head'],
  jsFn: '(head, k) => splitListToParts(head, k).map((n) => { const o = []; while (n) { o.push(n.val); n = n.next } return o })',
  pyFn: 'lambda head, k: [to_arr(x) for x in Solution().splitListToParts(head, k)]',
  gen: () => ({ head: ints(rnd(11), 0, 9), k: 1 + rnd(6) }),
  brute: ({ head, k }) => { let at = 0; return Array.from({ length: k }, (_, i) => head.slice(at, (at += Math.floor(head.length / k) + (i < head.length % k ? 1 : 0)))) },
}
