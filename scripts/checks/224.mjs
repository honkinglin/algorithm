import { rnd } from './_gen.mjs'
const expr = (d) => { const term = () => (d < 2 && !rnd(4) ? `(${expr(d + 1)})` : String(rnd(30))); let s = (rnd(6) ? '' : '-') + term(); for (let i = rnd(3); i > 0; i--) s += (rnd(2) ? '+' : ' - ') + term(); return s }
export default {
  page: 'docs/zh/stack/224.md', tracer: 'calculatorI', fn: 'calculate', args: ['s'],
  gen: () => { let s; do s = expr(0); while (s.length > 24); return { s } },
  brute: ({ s }) => new Function(`return ${s.replace(/-/g, '- ')}`)(),
}
