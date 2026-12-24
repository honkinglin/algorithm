import { rnd } from './_gen.mjs'
import { level } from './_bt.mjs'
const ins = (t, v) => { if (!t) return { v, l: null, r: null }; if (v < t.v) t.l = ins(t.l, v); else t.r = ins(t.r, v); return t }
export default {
  page: 'docs/zh/binary-tree/701.md', tracer: 'insertBST', fn: 'insertIntoBST', args: ['root', 'val'], tree: ['root'], treeOut: true,
  gen: () => { const a = [...Array(40).keys()].sort(() => Math.random() - 0.5); const n = rnd(11); return { root: level(a.slice(0, n).reduce(ins, null)), val: a[n], keys: a.slice(0, n) } },
  brute: ({ keys, val }) => level([...keys, val].reduce(ins, null)),
}
