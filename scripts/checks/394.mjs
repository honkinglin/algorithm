import { rnd } from './_gen.mjs'
const dec = (s) => { const st = []; for (const ch of s) { if (ch !== ']') { st.push(ch); continue } let t = ''; while (st[st.length - 1] !== '[') t = st.pop() + t; st.pop(); let k = ''; while (st.length && /^\d+$/.test(st[st.length - 1])) k = st.pop() + k; st.push(t.repeat(Number(k))) } return st.join('') }
const piece = (d) => (d > 0 && rnd(2) ? (1 + rnd(4)) + '[' + seq(d - 1) + ']' : 'abc'[rnd(3)])
const seq = (d) => { let s = ''; const n = 1 + rnd(2); for (let i = 0; i < n; i++) s += piece(d); return s }
export default {
  page: 'docs/zh/stack/394.md', tracer: 'decodeString', fn: 'decodeString', args: ['s'],
  gen: () => { let s; do s = seq(2); while (s.length > 14 || dec(s).length > 40); return { s } },
  brute: ({ s }) => dec(s),
}
