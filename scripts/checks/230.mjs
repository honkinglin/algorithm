import { rnd, randBST } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-tree/230.md', tracer: 'kthSmallestBST', fn: 'kthSmallest', args: ['root', 'k'], tree: ['root'],
  gen: () => { let root = randBST(12); if (!root.length) root = [1]; return { root, k: 1 + rnd(root.filter((v) => v !== null).length) } },
  brute: ({ root, k }) => root.filter((v) => v !== null).sort((a, b) => a - b)[k - 1],
}
