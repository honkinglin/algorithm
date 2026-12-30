import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/66.md', tracer: 'plusOne', fn: 'plusOne', args: ['digits'],
  gen: () => { const n = 1 + rnd(8); return { digits: Array.from({ length: n }, (_, i) => (i === 0 && n > 1 ? 1 + rnd(9) : rnd(3) ? 9 : rnd(9 + 1))).map((v, i) => (i === 0 && n > 1 && v === 0 ? 1 : v)) } },
  brute: ({ digits }) => [...String(BigInt(digits.join('')) + 1n)].map(Number),
}
