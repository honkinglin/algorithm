import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/131.md', tracer: 'partition', fn: 'partition', args: ['s'], unordered: true,
  gen: () => ({ s: str('ab', 1 + rnd(5)) }),
  brute: ({ s }) => { const out = []; const pal = (t) => t === [...t].reverse().join(''); const go = (i, p) => { if (i === s.length) { out.push(p); return } for (let j = i + 1; j <= s.length; j++) if (pal(s.slice(i, j))) go(j, [...p, s.slice(i, j)]) }; go(0, []); return out },
}
