import { rnd, randBST } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-tree/173.md', tracer: 'BSTIterator', fn: 'BSTIterator', args: ['root', 'ops'], tree: ['root'],
  jsFn: "(root, ops) => { const it = new BSTIterator(root); return ops.map((o) => it[o]()) }",
  pyFn: "lambda root, ops: (lambda it: [getattr(it, o)() for o in ops])(BSTIterator(root))",
  gen: () => {
    const root = randBST(8)
    let left = root.filter((v) => v !== null).length
    const ops = Array.from({ length: 1 + rnd(12) }, () => (left && rnd(3) ? (left--, 'next') : 'hasNext'))
    return { root, ops }
  },
  brute: ({ root, ops }) => { const a = root.filter((v) => v !== null).sort((x, y) => x - y); let i = 0; return ops.map((o) => (o === 'next' ? a[i++] : i < a.length)) },
}
