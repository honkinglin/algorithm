import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/74.md', tracer: 'searchMatrix', fn: 'searchMatrix', args: ['matrix', 'target'],
  gen: () => { const m = 1 + rnd(4), n = 1 + rnd(5); let v = rnd(3); const matrix = Array.from({ length: m }, () => Array.from({ length: n }, () => (v += 1 + rnd(3)))); return { matrix, target: rnd(v + 3) } },
  brute: ({ matrix, target }) => matrix.flat().includes(target),
}
