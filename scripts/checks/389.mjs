import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/389.md', tracer: 'addedLetter', fn: 'findTheDifference', args: ['s', 't'],
  gen: () => { const s = str('abcd', rnd(7)); const t = [...s]; t.splice(rnd(t.length + 1), 0, str('abcde', 1)); return { s, t: t.sort(() => Math.random() - 0.5).join('') } },
  brute: ({ s, t }) => { const a = [...t]; for (const c of s) a.splice(a.indexOf(c), 1); return a[0] },
}
