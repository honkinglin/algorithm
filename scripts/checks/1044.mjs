import { rnd, str } from './_gen.mjs'
const spec = {
  page: 'docs/zh/string/1044.md', tracer: 'longestDupSubstring', fn: 'longestDupSubstring', args: ['s'],
  gen: () => ({ s: str('ab', 2 + rnd(11)) }),
  // 长度最大的重复子串里，取第二次出现最早的那个（和页面写法一致）
  brute: ({ s }) => { for (let L = s.length - 1; L > 0; L--) { const seen = new Set(); for (let i = 0; i + L <= s.length; i++) { const p = s.slice(i, i + L); if (seen.has(p)) return p; seen.add(p) } } return '' },
}
const brute = spec.brute
// 答案可能是空字符串（旁白里写作 ""）
spec.valid = (input, got) => (got === '""' || got === 0 ? '' : got) === brute(input)
export default spec
