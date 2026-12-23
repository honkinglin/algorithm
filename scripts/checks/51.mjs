import { rnd } from './_gen.mjs'
const perms = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])))
export default {
  page: 'docs/zh/backtrack/51.md', tracer: 'solveNQueens', fn: 'solveNQueens', args: ['n'], unordered: true,
  gen: () => ({ n: 1 + rnd(4) }),
  brute: ({ n }) => perms([...Array(n).keys()]).filter((p) => p.every((c, r) => p.every((d, s) => r === s || Math.abs(c - d) !== Math.abs(r - s)))).map((p) => p.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1))),
}
