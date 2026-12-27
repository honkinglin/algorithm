import { rnd, randBST } from './_gen.mjs'
// 随机搜索树里挑两个不同的节点交换值
const make = () => { for (;;) { const good = randBST(9, 1, 30); const ids = good.map((v, i) => (v === null ? -1 : i)).filter((i) => i >= 0); if (ids.length < 2) continue; const a = ids[rnd(ids.length)]; const b = ids[rnd(ids.length)]; if (a === b) continue; const root = [...good]; [root[a], root[b]] = [root[b], root[a]]; return { root, good } } }
export default {
  page: 'docs/zh/binary-tree/99.md', tracer: 'recoverTree', fn: 'recoverTree', args: ['root'], tree: ['root'], inplace: 0,
  gen: make,
  brute: ({ good }) => good,
}
