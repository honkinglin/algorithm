import { rnd, ints } from './_gen.mjs'
const mk = () => { const n = 1 + rnd(5); const a = ints(n, 0, 9); if (n > 1 && a[0] === 0) a[0] = 1 + rnd(9); return a }
export default {
  page: 'docs/zh/linked-list/445.md', tracer: 'addTwoNumbers2', fn: 'addTwoNumbers', args: ['l1', 'l2'], list: ['l1', 'l2'], listOut: true,
  gen: () => ({ l1: mk(), l2: mk() }),
  brute: ({ l1, l2 }) => String(Number(l1.join('')) + Number(l2.join(''))).split('').map(Number),
}
