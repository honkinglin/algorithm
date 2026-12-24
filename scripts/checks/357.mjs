import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/357.md', tracer: 'uniqueDigits', fn: 'countNumbersWithUniqueDigits', args: ['n'],
  gen: () => ({ n: rnd(5) }),
  brute: ({ n }) => { let c = 0; for (let i = 0; i < 10 ** n; i++) if (new Set(String(i)).size === String(i).length) c++; return c },
}
