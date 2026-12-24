import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/242.md', tracer: 'isAnagram', fn: 'isAnagram', args: ['s', 't'],
  gen: () => { const s = str('abc', 1 + rnd(8)); const t = rnd(2) ? [...s].sort(() => Math.random() - 0.5).join('') : str('abc', rnd(3) ? s.length : 1 + rnd(8)); return { s, t } },
  brute: ({ s, t }) => [...s].sort().join('') === [...t].sort().join(''),
}
