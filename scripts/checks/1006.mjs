import { rnd } from './_gen.mjs'
// 独立写法：按「项」算，每一项是 乘/除 链，+ 项直接加，- 项（开头）取负
const want = (n) => { let res = 0; let sign = 1; let i = n; while (i > 0) { let term = i; if (i - 1 > 0) term *= i - 1; if (i - 2 > 0) term = Math.floor(term / (i - 2)); res += sign * term; i -= 3; if (i > 0) { res += i; i -= 1 } sign = -1 } return res }
export default {
  page: 'docs/zh/stack/1006.md', tracer: 'clumsy', fn: 'clumsy', args: ['n'],
  gen: () => ({ n: 1 + rnd(14) }),
  brute: ({ n }) => want(n),
}
