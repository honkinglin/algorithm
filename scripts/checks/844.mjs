import { rnd, str } from './_gen.mjs'
const build = (s) => { const st = []; for (const c of s) { if (c === '#') st.pop(); else st.push(c) } return st.join('') }
export default {
  page: 'docs/zh/stack/844.md', tracer: 'backspaceCompare', fn: 'backspaceCompare', args: ['s', 't'],
  gen: () => { const s = str('ab#', 1 + rnd(8)); return { s, t: rnd(2) ? s : str('ab#', 1 + rnd(8)) } },
  brute: ({ s, t }) => build(s) === build(t),
}
