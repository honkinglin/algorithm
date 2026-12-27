import { rnd } from './_gen.mjs'
const num = () => String(rnd(5) === 0 ? 0 : rnd(10 ** (1 + rnd(4))))
export default {
  page: 'docs/zh/string/43.md', tracer: 'multiplyStrings', fn: 'multiply', args: ['num1', 'num2'],
  gen: () => ({ num1: num(), num2: num() }),
  brute: ({ num1, num2 }) => String(BigInt(num1) * BigInt(num2)),
}
