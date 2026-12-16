import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/345.md', tracer: 'reverseVowels', fn: 'reverseVowels', args: ['s'],
  gen: () => ({ s: str('abeiExyzUo', 1 + rnd(12)) }),
  brute: ({ s }) => { const v = [...s].filter((c) => 'aeiouAEIOU'.includes(c)).reverse(); let k = 0; return [...s].map((c) => ('aeiouAEIOU'.includes(c) ? v[k++] : c)).join('') },
}
