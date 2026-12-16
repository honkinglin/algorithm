import { randBST } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-tree/530.md', tracer: 'getMinimumDifference', fn: 'getMinimumDifference', args: ['root'], tree: ['root'],
  gen: () => { for (;;) { const root = randBST(13, 1, 60); if (root.filter((v) => v !== null).length >= 2) return { root } } },
  brute: ({ root }) => { const vs = root.filter((v) => v !== null).sort((a, b) => a - b); let m = Infinity; for (let i = 1; i < vs.length; i++) m = Math.min(m, vs[i] - vs[i - 1]); return m },
}
