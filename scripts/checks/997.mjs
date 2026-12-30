import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/997.md', tracer: 'townJudge', fn: 'findJudge', args: ['n', 'trust'],
  gen: () => {
    const n = 1 + rnd(4); const judge = rnd(2) ? 1 + rnd(n) : 0; const trust = []
    for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) if (a !== b && a !== judge && (b === judge || rnd(10) < 3) && trust.length < 14) trust.push([a, b])
    return { n, trust }
  },
  brute: ({ n, trust }) => { for (let p = 1; p <= n; p++) if (!trust.some(([a]) => a === p) && trust.filter(([, b]) => b === p).length === n - 1) return p; return -1 },
}
