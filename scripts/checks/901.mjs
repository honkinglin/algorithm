import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/901.md', tracer: 'stockSpanner', fn: 'StockSpanner', args: ['ops'],
  jsFn: '(ops) => { const s = new StockSpanner(); return ops.map(([m, a]) => s[m](a)) }',
  cls: { name: 'StockSpanner', init: 0, ops: true },
  // 动画读 prices，页面代码按操作列表调用
  gen: () => { const prices = ints(1 + rnd(9), 1, 9); return { prices, ops: prices.map((p) => ['next', p]) } },
  brute: ({ prices }) => prices.map((p, i) => { let k = 0; while (i - k >= 0 && prices[i - k] <= p) k++; return k }),
}
