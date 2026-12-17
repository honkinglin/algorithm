import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/trie/208.md', tracer: 'Trie', fn: 'Trie', args: ['ops'],
  jsFn: "(ops) => { const t = new Trie(); return ops.map(([m, a]) => { const r = t[m](a); return r === undefined ? null : r }) }",
  cls: { name: 'Trie', init: 0, ops: true },
  gen: () => { const words = Array.from({ length: 2 }, () => str('abc', 1 + rnd(3))); const ops = Array.from({ length: 1 + rnd(6) }, () => [['insert', 'search', 'startsWith'][rnd(3)], rnd(3) === 0 ? str('abc', 1 + rnd(3)) : words[rnd(2)]]); return { ops } },
  brute: ({ ops }) => { const ws = []; return ops.map(([m, a]) => (m === 'insert' ? (ws.push(a), null) : m === 'search' ? ws.includes(a) : ws.some((w) => w.startsWith(a)))) },
}
