import { rnd, ints } from './_gen.mjs'
const ok = (a) => { let far = 0; for (let i = 0; i < a.length && i <= far; i++) far = Math.max(far, i + a[i]); return far >= a.length - 1 }
export default {
  page: 'docs/zh/array/45.md', tracer: 'jumpGameII', fn: 'jump', args: ['nums'],
  gen: () => { for (;;) { const nums = ints(1 + rnd(10), 0, 4); if (ok(nums)) return { nums } } },
  brute: ({ nums }) => { const d = nums.map(() => Infinity); d[0] = 0; nums.forEach((v, i) => { for (let j = i + 1; j <= i + v && j < nums.length; j++) d[j] = Math.min(d[j], d[i] + 1) }); return d.at(-1) },
}
