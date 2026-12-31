import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-tree/116.md', tracer: 'connectNext', fn: 'connect', args: ['root'], tree: ['root'],
  jsFn: "(root) => { const out = []; for (let l = connect(root); l; l = l.left) { const row = []; for (let n = l; n; n = n.next) row.push(n.val); out.push(row) } return out }",
  pyFn: "lambda root: (lambda init, walk: (init(root, init), walk(Solution().connect(root), walk))[1])(lambda n, f: n and (setattr(n, 'next', None), f(n.left, f), f(n.right, f)), lambda n, g: [] if not n else [[x.val for x in iter_nodes(n)]] + g(n.left, g))",
  gen: () => ({ root: ints([0, 1, 3, 7, 15][rnd(5)], -9, 9) }),
  brute: ({ root }) => { const out = []; for (let i = 0, w = 1; i < root.length; i += w, w *= 2) out.push(root.slice(i, i + w)); return out },
}
