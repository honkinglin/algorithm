import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/233.md', tracer: 'countDigitOne', fn: 'countDigitOne', args: ['n'],
  gen: () => ({ n: rnd(5000) }),
  brute: ({ n }) => { let c = 0; for (let i = 1; i <= n; i++) c += String(i).split('1').length - 1; return c },
}
