import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/847.md', tracer: 'visitAllNodes', fn: 'shortestPathLength', args: ['graph'],
  gen: () => { const n = 1 + rnd(5); const graph = Array.from({ length: n }, () => []); const add = (a, b) => { if (a !== b && !graph[a].includes(b)) { graph[a].push(b); graph[b].push(a) } }; for (let i = 1; i < n; i++) add(i, rnd(i)); for (let t = rnd(3); t > 0; t--) add(rnd(n), rnd(n)); return { graph } },
  brute: ({ graph }) => {
    const n = graph.length
    const d = graph.map((_, s) => { const dist = Array(n).fill(Infinity); dist[s] = 0; const q = [s]; for (let h = 0; h < q.length; h++) for (const v of graph[q[h]]) if (dist[v] === Infinity) { dist[v] = dist[q[h]] + 1; q.push(v) } return dist })
    const go = (u, left) => (left.length ? Math.min(...left.map((v) => d[u][v] + go(v, left.filter((x) => x !== v)))) : 0)
    const all = graph.map((_, i) => i)
    return Math.min(...all.map((s) => go(s, all.filter((x) => x !== s))))
  },
}
