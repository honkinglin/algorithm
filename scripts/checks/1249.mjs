import { rnd, str } from './_gen.mjs'
const valid = (s) => { let d = 0; for (const c of s) { if (c === '(') d++; if (c === ')' && --d < 0) return false } return d === 0 }
const bestLen = (s) => { let best = 0; for (let m = 0; m < 1 << s.length; m++) { const t = [...s].filter((_, i) => (m >> i) & 1).join(''); if (t.length > best && valid(t)) best = t.length } return best }
const sub = (w, s) => { let i = 0; for (const c of s) if (c === w[i]) i++; return i === w.length }
export default {
  page: 'docs/zh/stack/1249.md', tracer: 'minRemoveParens', fn: 'minRemoveToMakeValid', args: ['s'],
  gen: () => ({ s: str('()a(', 1 + rnd(10)) }),
  brute: ({ s }) => bestLen(s),
  valid: ({ s }, got) => { const t = String(got).replace(/"/g, ''); return valid(t) && sub(t, s) && t.length === bestLen(s) && t.replace(/[()]/g, '') === s.replace(/[()]/g, '') },
}
