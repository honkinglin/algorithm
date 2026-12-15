import { ints, rnd } from './_gen.mjs'
const build = (a, l, r) => { if (l > r) return null; const m = Math.floor((l + r) / 2); return { v: a[m], l: build(a, l, m - 1), r: build(a, m + 1, r) } }
const lvl = (root) => { const out = []; const q = [root]; while (q.length) { const n = q.shift(); if (!n) { out.push(null); continue } out.push(n.v); q.push(n.l, n.r) } while (out.length && out[out.length - 1] === null) out.pop(); return out }
export default {
  page: 'docs/zh/binary-tree/108.md', tracer: 'sortedArrayToBST', fn: 'sortedArrayToBST', args: ['nums'], treeOut: true,
  gen: () => { const n = 1 + rnd(15); return { nums: [...new Set(ints(n, -20, 20))].sort((a, b) => a - b) } },
  brute: ({ nums }) => lvl(build(nums, 0, nums.length - 1)),
}
