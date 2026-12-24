import { ints, rnd } from './_gen.mjs'
import { level } from './_bt.mjs'
const make = (a) => { if (!a.length) return null; const m = Math.floor(a.length / 2); return { v: a[m], l: make(a.slice(0, m)), r: make(a.slice(m + 1)) } }
export default {
  page: 'docs/zh/binary-tree/109.md', tracer: 'sortedListToBST', fn: 'sortedListToBST', args: ['head'], list: ['head'], treeOut: true,
  gen: () => ({ head: ints(rnd(11), -20, 20).sort((a, b) => a - b) }),
  brute: ({ head }) => level(make(head)),
}
