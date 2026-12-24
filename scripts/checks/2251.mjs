import { ints, rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/difference-array/2251.md', tracer: 'fullBloom', fn: 'fullBloomFlowers', args: ['flowers', 'people'],
  gen: () => ({ flowers: Array.from({ length: 1 + rnd(8) }, () => { const a = 1 + rnd(15); return [a, a + rnd(6)] }), people: ints(1 + rnd(8), 1, 22) }),
  brute: ({ flowers, people }) => people.map((p) => flowers.filter(([s, e]) => s <= p && p <= e).length),
}
