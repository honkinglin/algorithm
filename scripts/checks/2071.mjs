import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/2071.md', tracer: 'maxTaskAssign', fn: 'maxTaskAssign', args: ['tasks', 'workers', 'pills', 'strength'],
  gen: () => ({ tasks: ints(1 + rnd(6), 0, 12), workers: ints(1 + rnd(6), 0, 10), pills: rnd(4), strength: rnd(6) }),
  brute: ({ tasks, workers, pills, strength }) => {
    const go = (i, used, p) => {
      if (i === workers.length) return 0
      let best = go(i + 1, used, p)
      tasks.forEach((t, j) => {
        if (used & (1 << j)) return
        if (workers[i] >= t) best = Math.max(best, 1 + go(i + 1, used | (1 << j), p))
        else if (p && workers[i] + strength >= t) best = Math.max(best, 1 + go(i + 1, used | (1 << j), p - 1))
      })
      return best
    }
    return go(0, 0, pills)
  },
}
