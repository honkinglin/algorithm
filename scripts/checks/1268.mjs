import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/trie/1268.md', tracer: 'suggestedProducts', fn: 'suggestedProducts', args: ['products', 'searchWord'],
  gen: () => ({ products: Array.from({ length: 1 + rnd(6) }, () => str('abc', 1 + rnd(4))), searchWord: str('abc', 1 + rnd(5)) }),
  brute: ({ products, searchWord }) => { const s = [...products].sort(); return Array.from(searchWord, (_, i) => s.filter((w) => w.startsWith(searchWord.slice(0, i + 1))).slice(0, 3)) },
}
