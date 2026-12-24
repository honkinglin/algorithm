import { rnd, str } from './_gen.mjs'
const spec = {
  page: 'docs/zh/string/1392.md', tracer: 'happyPrefix', fn: 'longestPrefix', args: ['s'],
  gen: () => ({ s: str('ab', 1 + rnd(12)) }),
  brute: ({ s }) => { for (let k = s.length - 1; k > 0; k--) if (s.slice(0, k) === s.slice(-k)) return s.slice(0, k); return '' },
}
const brute = spec.brute
// 答案可能是空字符串（旁白里写作 ""）
spec.valid = (input, got) => (got === '""' || got === 0 ? '' : got) === brute(input)
export default spec
