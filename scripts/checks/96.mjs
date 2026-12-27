import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/96.md', tracer: 'numTrees', fn: 'numTrees', args: ['n'],
  gen: () => ({ n: 1 + rnd(7) }),
  // 卡特兰数公式
  brute: ({ n }) => { let c = 1; for (let i = 0; i < n; i++) c = (c * 2 * (2 * i + 1)) / (i + 2); return c },
}
