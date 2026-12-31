import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/154.md', tracer: 'rotatedMinII', fn: 'findMin', args: ['nums'],
  gen: () => { const a = ints(1 + rnd(10), 0, 4).sort((x, y) => x - y); const k = rnd(a.length); return { nums: [...a.slice(k), ...a.slice(0, k)] } },
  brute: ({ nums }) => Math.min(...nums),
}
