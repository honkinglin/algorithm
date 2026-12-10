import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/prefix-sum/2559.md', tracer: 'vowelStrings', fn: 'vowelStrings', args: ['words', 'queries'],
  gen: () => {
    const words = Array.from({ length: 1 + rnd(7) }, () => str('abe', 1 + rnd(3)))
    const queries = Array.from({ length: 1 + rnd(4) }, () => { const l = rnd(words.length); return [l, l + rnd(words.length - l)] })
    return { words, queries }
  },
  brute: ({ words, queries }) => queries.map(([l, r]) => words.slice(l, r + 1).filter((w) => 'aeiou'.includes(w[0]) && 'aeiou'.includes(w[w.length - 1])).length),
}
