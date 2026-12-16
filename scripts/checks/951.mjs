import { rnd } from './_gen.mjs'
// 值不重复的随机树（用 BST 式插入形状，再随机翻转得到第二棵）
const mk = (n) => { const vals = Array.from({ length: n }, (_, i) => i + 1).sort(() => Math.random() - 0.5); const nodes = [{ v: vals[0], l: null, r: null }]; for (const v of vals.slice(1)) { let c = 0; for (;;) { const s = rnd(2) ? 'l' : 'r'; if (nodes[c][s] === null) { nodes.push({ v, l: null, r: null }); nodes[c][s] = nodes.length - 1; break } c = nodes[c][s] } } return nodes.length ? nodes : [] }
const lvl = (nodes, id) => { if (!nodes.length) return []; const out = []; const q = [id]; while (q.length) { const i = q.shift(); if (i === null) { out.push(null); continue } out.push(nodes[i].v); q.push(nodes[i].l, nodes[i].r) } while (out.length && out[out.length - 1] === null) out.pop(); return out }
const flipSome = (nodes) => nodes.map((n) => (rnd(2) ? { ...n, l: n.r, r: n.l } : { ...n }))
const bruteFlip = (a, ai, b, bi) => { if (ai === null && bi === null) return true; if (ai === null || bi === null || a[ai].v !== b[bi].v) return false; return (bruteFlip(a, a[ai].l, b, b[bi].l) && bruteFlip(a, a[ai].r, b, b[bi].r)) || (bruteFlip(a, a[ai].l, b, b[bi].r) && bruteFlip(a, a[ai].r, b, b[bi].l)) }
export default {
  page: 'docs/zh/binary-tree/951.md', tracer: 'flipEquiv', fn: 'flipEquiv', args: ['root1', 'root2'], tree: ['root1', 'root2'],
  gen: () => {
    const n = rnd(8)
    if (!n) return { root1: [], root2: rnd(2) ? [] : [1] }
    const a = mk(n)
    const mode = rnd(3)
    const b = mode === 0 ? mk(n) : flipSome(a)
    if (mode === 2 && b.length > 1) { const k = rnd(b.length); b[k] = { ...b[k], v: b[k].v + 20 } }
    return { root1: lvl(a, 0), root2: lvl(b, 0) }
  },
  brute: ({ root1, root2 }) => {
    const toN = (arr) => { if (!arr.length) return []; const nodes = [{ v: arr[0], l: null, r: null }]; const q = [0]; let i = 1; while (q.length && i < arr.length) { const id = q.shift(); for (const s of ['l', 'r']) { if (i >= arr.length) break; const v = arr[i++]; if (v !== null) { nodes.push({ v, l: null, r: null }); nodes[id][s] = nodes.length - 1; q.push(nodes.length - 1) } } } return nodes }
    const A = toN(root1); const B = toN(root2)
    return bruteFlip(A, A.length ? 0 : null, B, B.length ? 0 : null)
  },
}
