import { rnd } from './_gen.mjs'
const narr = () => { const n = rnd(10); const kids = Array.from({ length: n }, () => []); for (let i = 1; i < n; i++) kids[rnd(i)].push(i); const vals = Array.from({ length: n }, () => rnd(10)); const out = []; if (n) { out.push(vals[0], null); const q = [0]; for (let h = 0; h < q.length; h++) { for (const k of kids[q[h]]) { out.push(vals[k]); q.push(k) } out.push(null) } while (out.at(-1) === null) out.pop() } return { root: out, kids, vals } }
export default {
  page: 'docs/zh/binary-tree/589.md', tracer: 'naryPreorder', fn: 'preorder', args: ['root'],
  jsFn: '(a) => preorder(nary(a))', pyFn: 'lambda a: Solution().preorder(nary(a))',
  gen: () => { const t = narr(); return { root: t.root, t } },
  brute: ({ t }) => { const { kids, vals } = t; const out = []; const go = (i) => { out.push(vals[i]); kids[i].forEach(go) }; if (vals.length) go(0); return out },
}
