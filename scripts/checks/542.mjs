import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/542.md', tracer: 'updateMatrix', fn: 'updateMatrix', args: ['mat'],
  gen: () => { const m = 1 + rnd(5); const n = 1 + rnd(6); const mat = Array.from({ length: m }, () => Array.from({ length: n }, () => (rnd(3) ? 1 : 0))); mat[rnd(m)][rnd(n)] = 0; return { mat } },
  brute: ({ mat }) => { const z = mat.flatMap((r, i) => r.map((v, j) => (v ? null : [i, j]))).filter(Boolean); return mat.map((r, i) => r.map((_, j) => Math.min(...z.map(([a, b]) => Math.abs(a - i) + Math.abs(b - j))))) },
}
