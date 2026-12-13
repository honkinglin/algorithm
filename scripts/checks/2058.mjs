import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/2058.md', tracer: 'nodesBetweenCriticalPoints', fn: 'nodesBetweenCriticalPoints', args: ['head'], list: ['head'],
  gen: () => ({ head: ints(2 + rnd(8), 1, 5) }),
  brute: ({ head }) => {
    const p = []
    for (let i = 1; i < head.length - 1; i++) if ((head[i] > head[i - 1] && head[i] > head[i + 1]) || (head[i] < head[i - 1] && head[i] < head[i + 1])) p.push(i)
    if (p.length < 2) return [-1, -1]
    let m = Infinity
    for (let i = 1; i < p.length; i++) m = Math.min(m, p[i] - p[i - 1])
    return [m, p[p.length - 1] - p[0]]
  },
}
