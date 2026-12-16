import { rnd } from './_gen.mjs'
const build = (v, budget) => { if (budget < 3 || !rnd(3)) return { v, l: null, r: null }; const other = v + rnd(4); const kids = [{ v }, { v: other }]; if (rnd(2)) kids.reverse(); const lb = Math.floor((budget - 1) / 2); return { v, l: build(kids[0].v, lb), r: build(kids[1].v, budget - 1 - lb) } }
const lvl = (root) => { const out = []; const q = [root]; while (q.length) { const n = q.shift(); if (!n) { out.push(null); continue } out.push(n.v); q.push(n.l, n.r) } while (out.length && out[out.length - 1] === null) out.pop(); return out }
const vals = (n, acc = []) => { if (n) { acc.push(n.v); vals(n.l, acc); vals(n.r, acc) } return acc }
export default {
  page: 'docs/zh/binary-tree/671.md', tracer: 'findSecondMinimumValue', fn: 'findSecondMinimumValue', args: ['root'], tree: ['root'],
  gen: () => ({ root: lvl(build(1 + rnd(3), 13)) }),
  brute: ({ root }) => { const s = [...new Set(root.filter((v) => v !== null))].sort((a, b) => a - b); return s.length > 1 ? s[1] : -1 },
}
