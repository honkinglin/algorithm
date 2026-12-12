import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/1441.md', tracer: 'buildArray', fn: 'buildArray', args: ['target', 'n'],
  gen: () => { const n = 1 + rnd(12); const target = []; for (let i = 1; i <= n; i++) if (rnd(2)) target.push(i); if (!target.length) target.push(1 + rnd(n)); return { target, n: n + (rnd(3) ? 0 : 0) } },
  brute: ({ target }) => { const res = []; let c = 1; for (const v of target) { while (c < v) { res.push('Push', 'Pop'); c++ } res.push('Push'); c++ } return res },
}
