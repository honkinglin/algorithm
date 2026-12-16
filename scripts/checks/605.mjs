import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/605.md', tracer: 'canPlaceFlowers', fn: 'canPlaceFlowers', args: ['flowerbed', 'n'],
  gen: () => { const f = []; const len = 1 + rnd(12); for (let i = 0; i < len; i++) f.push(i && f[i - 1] === 1 ? 0 : rnd(3) === 0 ? 1 : 0); return { flowerbed: f, n: rnd(5) } },
  brute: ({ flowerbed, n }) => { const p = [0, ...flowerbed, 0]; let cap = 0; let run = 0; for (const x of p) { if (x === 0) run++; else { cap += Math.max(0, Math.floor((run - 1) / 2)); run = 0 } } cap += Math.max(0, Math.floor((run - 1) / 2)); return cap >= n },
}
