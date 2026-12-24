import { rnd } from './_gen.mjs'
const narr = () => { const n = rnd(10); const kids = Array.from({ length: n }, () => []); for (let i = 1; i < n; i++) kids[rnd(i)].push(i); const vals = Array.from({ length: n }, () => rnd(10)); const out = []; if (n) { out.push(vals[0], null); const q = [0]; for (let h = 0; h < q.length; h++) { for (const k of kids[q[h]]) { out.push(vals[k]); q.push(k) } out.push(null) } while (out.at(-1) === null) out.pop() } return { root: out, kids, vals } }
export default {
  page: 'docs/zh/binary-tree/590.md', tracer: 'naryPostorder', fn: 'postorder', args: ['root'],
  jsFn: '(a) => postorder(nary(a))', pyFn: 'lambda a: Solution().postorder(nary(a))',
  gen: () => { const t = narr(); return { root: t.root, t } },
  brute: ({ t }) => { const { kids, vals } = t; const out = []; const go = (i) => { kids[i].forEach(go); out.push(vals[i]) }; if (vals.length) go(0); return out },
}
