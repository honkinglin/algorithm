import { rnd } from './_gen.mjs'
const sim = (a) => { const res = []; for (const x of a) { let cur = x; let alive = true; while (alive && cur < 0 && res.length && res[res.length - 1] > 0) { const t = res[res.length - 1]; if (t < -cur) res.pop(); else { if (t === -cur) res.pop(); alive = false } } if (alive) res.push(cur) } return res }
export default {
  page: 'docs/zh/stack/735.md', tracer: 'asteroidCollision', fn: 'asteroidCollision', args: ['asteroids'],
  gen: () => ({ asteroids: Array.from({ length: 1 + rnd(8) }, () => (rnd(2) ? 1 : -1) * (1 + rnd(8))) }),
  brute: ({ asteroids }) => sim(asteroids),
}
