import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/1423.md', tracer: 'maxScore', fn: 'maxScore', args: ['cardPoints', 'k'],
  gen: () => { const cardPoints = ints(1 + rnd(8), 1, 9); return { cardPoints, k: 1 + rnd(cardPoints.length) } },
  brute: ({ cardPoints, k }) => { let b = 0; for (let l = 0; l <= k; l++) b = Math.max(b, cardPoints.slice(0, l).reduce((x, y) => x + y, 0) + cardPoints.slice(cardPoints.length - (k - l)).reduce((x, y) => x + y, 0)); return b },
}
