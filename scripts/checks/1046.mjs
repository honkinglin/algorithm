import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/heap/1046.md', tracer: 'lastStoneWeight', fn: 'lastStoneWeight', args: ['stones'],
  gen: () => ({ stones: ints(1 + rnd(5), 1, 9) }),
  brute: ({ stones }) => { const a = [...stones]; while (a.length > 1) { a.sort((x, y) => x - y); const y = a.pop(); const x = a.pop(); if (y !== x) a.push(y - x) } return a[0] ?? 0 },
}
