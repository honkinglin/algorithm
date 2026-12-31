import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/119.md', tracer: 'pascalRow', fn: 'getRow', args: ['rowIndex'],
  gen: () => ({ rowIndex: rnd(7) }),
  brute: ({ rowIndex }) => { let r = [1]; for (let i = 0; i < rowIndex; i++) r = [1, ...r.slice(1).map((v, j) => v + r[j]), 1]; return r },
}
