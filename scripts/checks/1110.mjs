import { randTree, rnd } from './_gen.mjs'
const distinct = (a) => { const vs = a.filter((v) => v !== null).map((_, i) => i + 1).sort(() => Math.random() - 0.5); let k = 0; return a.map((v) => (v === null ? null : vs[k++])) }
const toN = (arr) => { if (!arr.length) return null; const root = { v: arr[0], l: null, r: null }; const q = [root]; let i = 1; while (q.length && i < arr.length) { const n = q.shift(); for (const s of ['l', 'r']) { if (i >= arr.length) break; const v = arr[i++]; if (v !== null) { n[s] = { v, l: null, r: null }; q.push(n[s]) } } } return root }
const lvl = (root) => { const out = []; const q = [root]; while (q.length) { const n = q.shift(); if (!n) { out.push(null); continue } out.push(n.v); q.push(n.l, n.r) } while (out.length && out[out.length - 1] === null) out.pop(); return out }
export default {
  page: 'docs/zh/binary-tree/1110.md', tracer: 'delNodes', fn: 'delNodes', args: ['root', 'to_delete'], tree: ['root'], forestOut: true, unordered: true,
  gen: () => { const root = distinct(randTree(13)); const vs = root.filter((v) => v !== null); return { root, to_delete: vs.filter(() => !rnd(3)) } },
  brute: ({ root, to_delete }) => {
    const del = new Set(to_delete); const res = []
    const dfs = (n) => { if (!n) return null; n.l = dfs(n.l); n.r = dfs(n.r); if (del.has(n.v)) { if (n.l) res.push(n.l); if (n.r) res.push(n.r); return null } return n }
    const r = toN(root); if (dfs(r)) res.push(r)
    return res.map(lvl)
  },
}
