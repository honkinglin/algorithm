import { rnd, str } from './_gen.mjs'
const feasible = (s) => { const c = {}; for (const x of s) c[x] = (c[x] || 0) + 1; return Math.max(...Object.values(c)) <= Math.ceil(s.length / 2) }
export default {
  page: 'docs/zh/string/767.md', tracer: 'reorganizeString', fn: 'reorganizeString', args: ['s'],
  gen: () => ({ s: str('aaabbc', 1 + rnd(10)) }),
  brute: () => '',
  valid: ({ s }, got) => (feasible(s) ? [...String(got)].sort().join('') === [...s].sort().join('') && !/(.)\1/.test(got) : got === '' || got === '""'),
}
