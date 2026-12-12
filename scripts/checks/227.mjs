import { rnd } from './_gen.mjs'
const ev = (s) => { const t = s.replace(/\s/g, '').match(/\d+|[+\-*/]/g); const st = []; let op = '+'; for (let i = 0; i < t.length; i += 2) { const n = Number(t[i]); if (op === '+') st.push(n); else if (op === '-') st.push(-n); else if (op === '*') st.push(st.pop() * n); else st.push(Math.trunc(st.pop() / n)); op = t[i + 1] } return st.reduce((a, b) => a + b, 0) }
const sp = () => (rnd(4) ? '' : ' ')
export default {
  page: 'docs/zh/stack/227.md', tracer: 'calculate', fn: 'calculate', args: ['s'],
  gen: () => { let s; do { s = sp() + String(1 + rnd(30)); const k = rnd(4); for (let i = 0; i < k; i++) s += sp() + '+-*/'[rnd(4)] + sp() + String(1 + rnd(9)); s += sp() } while (s.length > 13); return { s } },
  brute: ({ s }) => ev(s),
}
