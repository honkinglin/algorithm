import { rnd, str, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/string/647.md', tracer: 'countSubstrings', fn: 'countSubstrings', args: ['s'],
  gen: () => ({ s: str('abc'.slice(0, 1 + rnd(3)), 1 + rnd(6)) }),
  brute: ({ s }) => ranges(s.length).filter(([i, j]) => { const t = s.slice(i, j + 1); return t === [...t].reverse().join('') }).length,
}
