import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/344.md', tracer: 'reverseString', fn: 'reverseString', args: ['s'], inplace: 0,
  gen: () => ({ s: [...str('abcde', 1 + rnd(9))] }),
  brute: ({ s }) => [...s].reverse(),
}
