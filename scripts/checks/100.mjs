import { rnd, randTree } from './_gen.mjs'
import { parse, toLevel } from '../../docs/.vitepress/theme/tracers/_tree.js'
const key = (arr) => JSON.stringify(toLevel(parse(arr)))
export default {
  page: 'docs/zh/binary-tree/100.md', tracer: 'isSameTree', fn: 'isSameTree', args: ['p', 'q'], tree: ['p', 'q'],
  gen: () => {
    const p = randTree(7)
    const r = rnd(3)
    if (r === 0) return { p, q: structuredClone(p) }
    if (r === 1) { const q = structuredClone(p); const i = q.findIndex((v) => v !== null); if (i >= 0) q[i] = q[i] + 1; return { p, q } }
    return { p, q: randTree(7) }
  },
  brute: ({ p, q }) => key(p) === key(q),
}
