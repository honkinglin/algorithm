import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/85.md', tracer: 'maximalRectangle', fn: 'maximalRectangle', args: ['matrix'],
  gen: () => { const n = 1 + rnd(5); return { matrix: Array.from({ length: 1 + rnd(4) }, () => Array.from({ length: n }, () => (rnd(3) ? '1' : '0'))) } },
  brute: ({ matrix: g }) => { let best = 0; for (let a = 0; a < g.length; a++) for (let b = a; b < g.length; b++) for (let c = 0; c < g[0].length; c++) for (let d = c; d < g[0].length; d++) if (g.slice(a, b + 1).every((r) => r.slice(c, d + 1).every((v) => v === '1'))) best = Math.max(best, (b - a + 1) * (d - c + 1)); return best },
}
