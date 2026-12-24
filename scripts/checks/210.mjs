import { rnd } from './_gen.mjs'
const possible = (n, pre) => { const done = new Set(); for (;;) { const c = [...Array(n).keys()].find((i) => !done.has(i) && pre.every(([a, b]) => a !== i || done.has(b))); if (c === undefined) return done.size === n; done.add(c) } }
export default {
  page: 'docs/zh/grid-graph/210.md', tracer: 'findOrder', fn: 'findOrder', args: ['numCourses', 'prerequisites'],
  gen: () => { const numCourses = 1 + rnd(5); return { numCourses, prerequisites: Array.from({ length: rnd(7) }, () => [rnd(numCourses), rnd(numCourses)]) } },
  brute: ({ numCourses, prerequisites }) => possible(numCourses, prerequisites),
  valid: ({ numCourses, prerequisites }, got) => { const o = typeof got === 'string' ? JSON.parse(got) : got; if (!possible(numCourses, prerequisites)) return o.length === 0; return o.length === numCourses && new Set(o).size === numCourses && prerequisites.every(([a, b]) => o.indexOf(b) < o.indexOf(a)) },
}
