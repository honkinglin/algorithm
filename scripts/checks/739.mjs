import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/739.md', tracer: 'dailyTemperatures', fn: 'dailyTemperatures', args: ['temperatures'],
  gen: () => ({ temperatures: ints(1 + rnd(10), 30, 40) }),
  brute: ({ temperatures: t }) => t.map((x, i) => { for (let j = i + 1; j < t.length; j++) if (t[j] > x) return j - i; return 0 }),
}
