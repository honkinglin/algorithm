import { rnd } from './_gen.mjs'
const ev = (tk) => { const st = []; for (const t of tk) { if ('+-*/'.includes(t) && t.length === 1) { const b = st.pop(); const a = st.pop(); if (t === '/' && b === 0) return null; st.push(t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.trunc(a / b)) } else st.push(Number(t)) } return st[0] }
const make = () => { const tk = []; let d = 0; const len = 1 + rnd(5); for (let i = 0; i < len; i++) { tk.push(String(rnd(19) - 9)); d++; if (d >= 2 && rnd(2)) { tk.push('+-*/'[rnd(4)]); d-- } } while (d > 1) { tk.push('+-*/'[rnd(4)]); d-- } return tk }
export default {
  page: 'docs/zh/stack/150.md', tracer: 'evalRPN', fn: 'evalRPN', args: ['tokens'],
  gen: () => { let tk; do tk = make(); while (tk.length > 11 || ev(tk) === null); return { tokens: tk } },
  brute: ({ tokens }) => ev(tokens),
}
