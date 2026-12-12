import { rnd, str } from './_gen.mjs'
const want = (s) => { const st = []; for (const c of s) { if (c === '*') st.pop(); else st.push(c) } return st.join('') }
export default {
  page: 'docs/zh/stack/2390.md', tracer: 'removeStars', fn: 'removeStars', args: ['s'],
  gen: () => ({ s: str('ab**', 1 + rnd(11)) }),
  brute: ({ s }) => want(s),
  valid: ({ s }, got) => String(got === '空字符串' ? '' : got) === want(s),
}
