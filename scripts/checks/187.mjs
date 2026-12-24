import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/187.md', tracer: 'repeatedDna', fn: 'findRepeatedDnaSequences', args: ['s'], unordered: true,
  gen: () => { const unit = str('AC', 1 + rnd(3)); return { s: rnd(2) ? str('AC', 1 + rnd(22)) : unit.repeat(22).slice(0, 10 + rnd(13)) } },
  brute: ({ s }) => { const c = new Map(); for (let i = 0; i + 10 <= s.length; i++) c.set(s.slice(i, i + 10), (c.get(s.slice(i, i + 10)) || 0) + 1); return [...c].filter(([, v]) => v > 1).map(([k]) => k) },
}
