import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/190.md', tracer: 'reverseBits', fn: 'reverseBits', args: ['n'],
  gen: () => ({ n: rnd(4) ? rnd(4294967296) : rnd(16) }),
  brute: ({ n }) => parseInt([...n.toString(2).padStart(32, '0')].reverse().join(''), 2),
}
