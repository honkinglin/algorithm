import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/difference-array/2132.md', tracer: 'stampGrid', fn: 'possibleToStamp', args: ['grid', 'stampHeight', 'stampWidth'],
  gen: () => { const m = 1 + rnd(5), n = 1 + rnd(5); return { grid: Array.from({ length: m }, () => Array.from({ length: n }, () => (rnd(5) ? 0 : 1))), stampHeight: 1 + rnd(3), stampWidth: 1 + rnd(3) } },
  brute: ({ grid, stampHeight: h, stampWidth: w }) => grid.every((row, r) => row.every((v, c) => { if (v) return true; for (let i = Math.max(0, r - h + 1); i <= r && i + h <= grid.length; i++) for (let j = Math.max(0, c - w + 1); j <= c && j + w <= row.length; j++) if (grid.slice(i, i + h).every((x) => x.slice(j, j + w).every((y) => !y))) return true; return false })),
}
