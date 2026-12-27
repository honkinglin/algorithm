import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/452.md', tracer: 'arrowBalloons', fn: 'findMinArrowShots', args: ['points'],
  gen: () => ({ points: Array.from({ length: 1 + rnd(6) }, () => { const a = rnd(14); return [a, a + rnd(4)] }) }),
  // 枚举射箭位置的子集
  brute: ({ points }) => { const xs = [...new Set(points.map((p) => p[1]))]; let best = xs.length; for (let m = 1; m < 1 << xs.length; m++) { const s = xs.filter((_, i) => (m >> i) & 1); if (s.length < best && points.every(([a, b]) => s.some((x) => x >= a && x <= b))) best = s.length } return best },
}
