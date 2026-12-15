import { rnd, ints } from './_gen.mjs'
const num = (a) => a.reduceRight((s, d) => s * 10 + d, 0)
const digits = (x) => String(x).split('').reverse().map(Number)
const mk = () => { const n = 1 + rnd(5); const a = ints(n, 0, 9); if (n > 1 && a[n - 1] === 0) a[n - 1] = 1 + rnd(9); return a }
export default {
  page: 'docs/zh/linked-list/2.md', tracer: 'addTwoNumbers', fn: 'addTwoNumbers', args: ['l1', 'l2'], list: ['l1', 'l2'], listOut: true,
  gen: () => ({ l1: mk(), l2: mk() }),
  brute: ({ l1, l2 }) => digits(num(l1) + num(l2)),
}
