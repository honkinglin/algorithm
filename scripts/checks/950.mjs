import { rnd } from './_gen.mjs'
// 独立写法：从最大的牌往前倒推，每次「把底部的牌挪回顶部，再放上新牌」
const want = (deck) => { const d = [...deck].sort((a, b) => b - a); const r = []; for (const c of d) { if (r.length) r.unshift(r.pop()); r.unshift(c) } return r }
export default {
  page: 'docs/zh/queue/950.md', tracer: 'deckRevealedIncreasing', fn: 'deckRevealedIncreasing', args: ['deck'],
  gen: () => ({ deck: [...new Set(Array.from({ length: 1 + rnd(8) }, () => 1 + rnd(30)))] }),
  brute: ({ deck }) => want(deck),
}
