import { str, rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/93.md', tracer: 'restoreIp', fn: 'restoreIpAddresses', args: ['s'], unordered: true,
  gen: () => ({ s: str('0012529', 1 + rnd(7)) }),
  brute: ({ s }) => { const out = [], ok = (p) => /^(0|[1-9]\d{0,2})$/.test(p) && Number(p) <= 255; for (let a = 1; a < s.length; a++) for (let b = a + 1; b < s.length; b++) for (let c = b + 1; c < s.length; c++) { const p = [s.slice(0, a), s.slice(a, b), s.slice(b, c), s.slice(c)]; if (p.every(ok)) out.push(p.join('.')) } return out },
}
