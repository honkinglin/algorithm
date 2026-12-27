import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/228.md', tracer: 'summaryRanges', fn: 'summaryRanges', args: ['nums'],
  gen: () => ({ nums: [...new Set(ints(1 + rnd(12), -5, 12))].sort((a, b) => a - b) }),
  brute: ({ nums }) => { const out = []; for (const x of nums) { const last = out.at(-1); if (last && last[1] === x - 1) last[1] = x; else out.push([x, x]) } return out.map(([a, b]) => (a === b ? String(a) : `${a}->${b}`)) },
}
