import { rnd, str } from './_gen.mjs'
const want = (s) => { const st = []; for (const c of s) { if (st.at(-1) === c) st.pop(); else st.push(c) } return st.join('') }
export default {
  page: 'docs/zh/stack/1047.md', tracer: 'removeDuplicates', fn: 'removeDuplicates', args: ['s'],
  gen: () => ({ s: str('abc', 1 + rnd(11)) }),
  brute: ({ s }) => want(s),
  valid: ({ s }, got) => String(got === '空字符串' ? '' : got) === want(s),
}
