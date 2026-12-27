import { str, rnd } from './_gen.mjs'
const want = ({ strs }) => { let p = strs[0]; while (!strs.every((s) => s.startsWith(p))) p = p.slice(0, -1); return p }
export default {
  page: 'docs/zh/string/14.md', tracer: 'longestPrefix', fn: 'longestCommonPrefix', args: ['strs'],
  gen: () => { const base = str('ab', rnd(5)); return { strs: Array.from({ length: 1 + rnd(4) }, () => base.slice(0, rnd(base.length + 1)) + str('ab', rnd(3))) } },
  brute: want,
  // 空前缀在动画里写作 ""
  valid: (input, got) => got === want(input) || (want(input) === '' && got === '""'),
}
