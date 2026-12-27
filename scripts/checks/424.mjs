import { rnd, str, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/424.md', tracer: 'charReplacement', fn: 'characterReplacement', args: ['s', 'k'],
  gen: () => ({ s: str('ABC', 1 + rnd(10)), k: rnd(4) }),
  brute: ({ s, k }) => Math.max(...ranges(s.length).map(([i, j]) => { const t = s.slice(i, j + 1); const top = Math.max(...[...'ABC'].map((c) => t.split(c).length - 1)); return t.length - top <= k ? t.length : 0 })),
}
