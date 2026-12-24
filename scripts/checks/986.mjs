import { rnd } from './_gen.mjs'
const list = () => { let x = rnd(3); return Array.from({ length: rnd(5) }, () => { const a = x; const b = a + rnd(4); x = b + 1 + rnd(3); return [a, b] }) }
export default {
  page: 'docs/zh/two-pointer/986.md', tracer: 'intervalIntersection', fn: 'intervalIntersection', args: ['firstList', 'secondList'],
  gen: () => ({ firstList: list(), secondList: list() }),
  brute: ({ firstList, secondList }) => firstList.flatMap(([a, b]) => secondList.map(([c, d]) => [Math.max(a, c), Math.min(b, d)]).filter(([l, h]) => l <= h)).sort((x, y) => x[0] - y[0]),
}
