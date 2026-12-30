import { rnd } from './_gen.mjs'
const bin = () => rnd(rnd(2) ? 4 : 512).toString(2)
export default {
  page: 'docs/zh/string/67.md', tracer: 'addBinary', fn: 'addBinary', args: ['a', 'b'],
  gen: () => ({ a: bin(), b: bin() }),
  brute: ({ a, b }) => (BigInt('0b' + a) + BigInt('0b' + b)).toString(2),
}
