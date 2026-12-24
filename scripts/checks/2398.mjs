import { rnd, ints, ranges, sum } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/2398.md', tracer: 'maxRobots', fn: 'maximumRobots', args: ['chargeTimes', 'runningCosts', 'budget'],
  gen: () => { const n = 1 + rnd(10); return { chargeTimes: ints(n, 1, 9), runningCosts: ints(n, 1, 6), budget: 1 + rnd(60) } },
  brute: ({ chargeTimes, runningCosts, budget }) => Math.max(0, ...ranges(chargeTimes.length).filter(([i, j]) => Math.max(...chargeTimes.slice(i, j + 1)) + (j - i + 1) * sum(runningCosts.slice(i, j + 1)) <= budget).map(([i, j]) => j - i + 1)),
}
