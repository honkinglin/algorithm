import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/2379.md', tracer: 'minimumRecolors', fn: 'minimumRecolors', args: ['blocks', 'k'],
  gen: () => { const blocks = str('WB', 1 + rnd(10)); return { blocks, k: 1 + rnd(blocks.length) } },
  brute: ({ blocks, k }) => { let b = Infinity; for (let i = 0; i + k <= blocks.length; i++) b = Math.min(b, [...blocks.slice(i, i + k)].filter((c) => c === 'W').length); return b },
}
