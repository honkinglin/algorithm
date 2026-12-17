import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/207.md', tracer: 'canFinish', fn: 'canFinish', args: ['numCourses', 'prerequisites'],
  gen: () => { const n = 1 + rnd(6); const e = rnd(Math.min(8, n * 2) + 1); return { numCourses: n, prerequisites: Array.from({ length: e }, () => [rnd(n), rnd(n)]) } },
  brute: ({ numCourses, prerequisites }) => { const indeg = Array(numCourses).fill(0); const adj = Array.from({ length: numCourses }, () => []); for (const [a, b] of prerequisites) { adj[b].push(a); indeg[a]++ } const q = indeg.map((d, i) => (d ? -1 : i)).filter((x) => x >= 0); let seen = 0; while (q.length) { const x = q.pop(); seen++; for (const y of adj[x]) if (--indeg[y] === 0) q.push(y) } return seen === numCourses },
}
