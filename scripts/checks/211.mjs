import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/trie/211.md', tracer: 'wordDictionary', fn: 'WordDictionary', args: ['ops'],
  jsFn: "(ops) => { const d = new WordDictionary(); return ops.map(([m, a]) => { const r = d[m](a); return r === undefined ? null : r }) }",
  cls: { name: 'WordDictionary', init: 0, ops: true },
  gen: () => ({ ops: Array.from({ length: 1 + rnd(8) }, () => (rnd(2) ? ['addWord', str('abc', 1 + rnd(3))] : ['search', str('abc.', 1 + rnd(3))])) }),
  brute: ({ ops }) => { const ws = []; return ops.map(([m, a]) => (m === 'addWord' ? (ws.push(a), null) : ws.some((w) => new RegExp(`^${a}$`).test(w)))) },
}
