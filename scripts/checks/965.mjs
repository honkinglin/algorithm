import { randTree, rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-tree/965.md', tracer: 'isUnivalTree', fn: 'isUnivalTree', args: ['root'], tree: ['root'],
  gen: () => { const root = randTree(13, 1, 2); return { root: rnd(2) ? root.map((v) => (v === null ? null : 1)) : root } },
  brute: ({ root }) => new Set(root.filter((v) => v !== null)).size <= 1,
}
