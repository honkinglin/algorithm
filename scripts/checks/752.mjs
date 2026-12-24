import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/752.md', tracer: 'openLock', fn: 'openLock', args: ['deadends', 'target'],
  gen: () => { const target = str('0129', 4); const deadends = [...new Set(Array.from({ length: rnd(8) }, () => str('019', 4)))].filter((s) => s !== target); return { deadends, target } },
  brute: ({ deadends, target }) => {
    const dist = new Int32Array(10000).fill(-1); const dead = new Set(deadends.map(Number))
    if (dead.has(0)) return -1
    dist[0] = 0; const q = [0]
    for (let h = 0; h < q.length; h++) { const v = q[h]; for (const p of [1, 10, 100, 1000]) { const d = Math.floor(v / p) % 10; for (const s of [1, 9]) { const t = v + (((d + s) % 10) - d) * p; if (dist[t] < 0 && !dead.has(t)) { dist[t] = dist[v] + 1; q.push(t) } } } }
    return dist[Number(target)]
  },
}
