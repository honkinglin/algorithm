import { rnd } from './_gen.mjs'
import { run } from './_design.mjs'
export default {
  page: 'docs/zh/difference-array/732.md', tracer: 'calendarThree', fn: 'MyCalendarThree', args: ['ops'], jsFn: run('new MyCalendarThree(...init)'), cls: { name: 'MyCalendarThree', init: 0, ops: true },
  gen: () => ({ ops: Array.from({ length: 1 + rnd(6) }, () => { const a = rnd(20); return ['book', a, a + 1 + rnd(10)] }) }),
  brute: ({ ops }) => ops.map((_, k) => { const c = Array(40).fill(0); for (const [, a, b] of ops.slice(0, k + 1)) for (let t = a; t < b; t++) c[t]++; return Math.max(...c) }),
}
