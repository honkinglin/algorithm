import { rnd } from './_gen.mjs'
import { level } from './_bt.mjs'
export default {
  page: 'docs/zh/binary-tree/106.md', tracer: 'buildFromInPost', fn: 'buildTree', args: ['inorder', 'postorder'], treeOut: true,
  gen: () => { const vals = [...Array(20).keys()].sort(() => Math.random() - 0.5).slice(0, 1 + rnd(9)); const make = (a) => { if (!a.length) return null; const m = rnd(a.length); return { v: a[m], l: make(a.slice(0, m)), r: make(a.slice(m + 1)) } }; const t = make(vals); const post = []; const go = (n) => { if (n) { go(n.l); go(n.r); post.push(n.v) } }; go(t); return { inorder: vals, postorder: post, t } },
  brute: ({ t }) => level(t),
}
