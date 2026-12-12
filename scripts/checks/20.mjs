import { rnd, str } from './_gen.mjs'
const ok = (s) => { const st = []; const p = { ')': '(', ']': '[', '}': '{' }; for (const c of s) { if (p[c]) { if (st.pop() !== p[c]) return false } else st.push(c) } return st.length === 0 }
// 一半输入由合法括号拼成，另一半是随机括号
const good = () => { let s = ''; const open = []; const n = 1 + rnd(5); for (let i = 0; i < n; i++) { const c = '([{'[rnd(3)]; s += c; open.push(c) } return s + open.reverse().map((c) => ({ '(': ')', '[': ']', '{': '}' })[c]).join('') }
export default {
  page: 'docs/zh/stack/20.md', tracer: 'isValid', fn: 'isValid', args: ['s'],
  gen: () => ({ s: rnd(2) ? good() : str('()[]{}', 1 + rnd(8)) }),
  brute: ({ s }) => ok(s),
}
