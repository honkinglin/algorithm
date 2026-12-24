import { randTree } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/337.md', tracer: 'robTree', fn: 'rob', args: ['root'], tree: ['root'],
  gen: () => ({ root: randTree(10, 0, 9) }),
  brute: ({ root }) => {
    if (!root.length) return 0
    const nodes = [{ v: root[0] }], q = [nodes[0]]
    for (let i = 1; q.length && i < root.length;) { const n = q.shift(); for (const s of ['l', 'r']) { const v = root[i++]; if (v !== null && v !== undefined) { const c = { v, p: n }; n[s] = c; nodes.push(c); q.push(c) } } }
    let best = 0
    for (let m = 0; m < 1 << nodes.length; m++) {
      const on = nodes.filter((_, i) => (m >> i) & 1)
      if (on.every((x) => !on.includes(x.p))) best = Math.max(best, on.reduce((a, x) => a + x.v, 0))
    }
    return best
  },
}
