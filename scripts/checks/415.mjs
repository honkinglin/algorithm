import { rnd } from './_gen.mjs'
const num = () => String(rnd(3) === 0 ? rnd(10) : rnd(10 ** (1 + rnd(8))))
export default {
  page: 'docs/zh/string/415.md', tracer: 'addStrings', fn: 'addStrings', args: ['num1', 'num2'],
  gen: () => ({ num1: num(), num2: num() }),
  brute: ({ num1, num2 }) => String(BigInt(num1) + BigInt(num2)),
}
