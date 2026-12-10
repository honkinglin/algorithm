import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/49.md', tracer: 'groupAnagrams', fn: 'groupAnagrams', args: ['strs'], unordered: true,
  gen: () => ({ strs: Array.from({ length: 1 + rnd(7) }, () => str('abc', rnd(4))) }),
  brute: ({ strs }) => {
    const m = new Map()
    for (const w of strs) { const k = [...w].sort().join(''); m.set(k, [...(m.get(k) ?? []), w]) }
    return [...m.values()]
  },
}
