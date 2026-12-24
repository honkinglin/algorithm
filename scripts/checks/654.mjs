import { rnd } from './_gen.mjs'
import { level } from './_bt.mjs'
const make = (a) => { if (!a.length) return null; const m = a.indexOf(Math.max(...a)); return { v: a[m], l: make(a.slice(0, m)), r: make(a.slice(m + 1)) } }
export default {
  page: 'docs/zh/binary-tree/654.md', tracer: 'maxBinaryTree', fn: 'constructMaximumBinaryTree', args: ['nums'], treeOut: true,
  gen: () => ({ nums: [...Array(20).keys()].sort(() => Math.random() - 0.5).slice(0, 1 + rnd(9)) }),
  brute: ({ nums }) => level(make(nums)),
}
