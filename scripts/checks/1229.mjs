import { rnd } from './_gen.mjs'
const list = () => { let x = rnd(4); return Array.from({ length: 1 + rnd(4) }, () => { const a = x; const b = a + 1 + rnd(6); x = b + 1 + rnd(3); return [a, b] }).sort(() => Math.random() - 0.5) }
export default {
  page: 'docs/zh/two-pointer/1229.md', tracer: 'meetingScheduler', fn: 'minAvailableDuration', args: ['slots1', 'slots2', 'duration'],
  gen: () => ({ slots1: list(), slots2: list(), duration: 1 + rnd(5) }),
  brute: ({ slots1, slots2, duration }) => {
    const all = slots1.flatMap(([a, b]) => slots2.map(([c, d]) => [Math.max(a, c), Math.min(b, d)])).filter(([l, h]) => h - l >= duration).sort((x, y) => x[0] - y[0])
    return all.length ? [all[0][0], all[0][0] + duration] : []
  },
}
