import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/56.md', tracer: 'merge', fn: 'merge', args: ['intervals'],
  gen: () => ({ intervals: Array.from({ length: 1 + rnd(8) }, () => { const a = rnd(20); return [a, a + rnd(5)] }) }),
  // 把每个单位长度和端点放大两倍后涂色，再读出连续段
  brute: ({ intervals }) => { const on = new Set(); for (const [a, b] of intervals) for (let x = 2 * a; x <= 2 * b; x++) on.add(x); const out = []; for (let x = 0; x <= 60; x++) if (on.has(x) && !on.has(x - 1)) { let y = x; while (on.has(y + 1)) y++; out.push([x / 2, y / 2]) } return out },
}
