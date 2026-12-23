import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/25.md', tracer: 'reverseKGroup', fn: 'reverseKGroup', args: ['head', 'k'], list: ['head'], listOut: true,
  gen: () => ({ head: ints(rnd(9), 1, 9), k: 1 + rnd(4) }),
  brute: ({ head, k }) => { const out = []; for (let i = 0; i < head.length; i += k) { const g = head.slice(i, i + k); out.push(...(g.length === k ? g.reverse() : g)) } return out },
}
