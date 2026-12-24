import { rnd, str } from './_gen.mjs'
const sub = (w, s) => { let i = 0; for (const c of s) if (c === w[i]) i++; return i === w.length }
const best = ({ s, dictionary }) => dictionary.filter((w) => sub(w, s)).sort((a, b) => b.length - a.length || (a < b ? -1 : 1))[0] ?? ''
export default {
  page: 'docs/zh/two-pointer/524.md', tracer: 'findLongestWord', fn: 'findLongestWord', args: ['s', 'dictionary'],
  gen: () => ({ s: str('abc', 1 + rnd(9)), dictionary: Array.from({ length: 1 + rnd(5) }, () => str('abc', 1 + rnd(4))) }),
  brute: best,
  valid: (input, got) => String(got).replace(/"/g, '') === best(input),
}
