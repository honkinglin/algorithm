import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/1499.md', tracer: 'maxEquation', fn: 'findMaxValueOfEquation', args: ['points', 'k'],
  gen: () => { let x = -5; const points = Array.from({ length: 2 + rnd(6) }, () => [(x += 1 + rnd(4)), rnd(19) - 9]); return { points, k: Math.max(1 + rnd(8), points[1][0] - points[0][0]) } },
  brute: ({ points, k }) => Math.max(...points.flatMap((a, i) => points.slice(i + 1).filter((b) => b[0] - a[0] <= k).map((b) => a[1] + b[1] + b[0] - a[0]))),
}
