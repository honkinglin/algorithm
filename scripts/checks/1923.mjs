import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/string/1923.md', tracer: 'commonSubpath', fn: 'longestCommonSubpath', args: ['n', 'paths'],
  gen: () => ({ n: 4, paths: Array.from({ length: 2 + rnd(3) }, () => ints(1 + rnd(8), 0, 3)) }),
  brute: ({ paths }) => { const a = paths[0].join(','); let best = 0; for (let i = 0; i < paths[0].length; i++) for (let j = i + 1; j <= paths[0].length; j++) { const p = `,${paths[0].slice(i, j).join(',')},`; if (paths.every((q) => `,${q.join(',')},`.includes(p))) best = Math.max(best, j - i) } return best },
}
