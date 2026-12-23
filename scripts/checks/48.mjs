import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/matrix/48.md', tracer: 'rotateImage', fn: 'rotate', args: ['matrix'], inplace: 0,
  gen: () => { const n = 1 + rnd(5); return { matrix: Array.from({ length: n }, () => Array.from({ length: n }, () => rnd(19) - 9)) } },
  brute: ({ matrix }) => matrix.map((_, i) => matrix.map((r) => r[i]).reverse()),
}
