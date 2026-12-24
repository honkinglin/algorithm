import { rnd } from './_gen.mjs'
const go = (i, j) => (i >= j ? 0 : Math.min(...Array.from({ length: j - i + 1 }, (_, t) => t + i).map((k) => k + Math.max(go(i, k - 1), go(k + 1, j)))))
export default {
  page: 'docs/zh/queue/375.md', tracer: 'guessNumberII', fn: 'getMoneyAmount', args: ['n'],
  gen: () => ({ n: 1 + rnd(8) }),
  brute: ({ n }) => go(1, n),
}
