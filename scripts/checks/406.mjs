import { rnd, ints } from './_gen.mjs'
// 先随便排一个队，再算出每个人的 k，打乱后交给程序还原
const make = () => { const h = ints(1 + rnd(6), 1, 6); const queue = h.map((x, i) => [x, h.slice(0, i).filter((y) => y >= x).length]); return { queue, people: [...queue].sort(() => Math.random() - 0.5) } }
export default {
  page: 'docs/zh/array/406.md', tracer: 'queueByHeight', fn: 'reconstructQueue', args: ['people'],
  gen: make,
  brute: ({ queue }) => queue,
}
