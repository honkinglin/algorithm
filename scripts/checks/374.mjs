import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/374.md', tracer: 'guessNumber', fn: 'guessNumber', args: ['n'], guess: true,
  gen: () => { const n = 1 + rnd(12); return { n, pick: 1 + rnd(n) } },
  brute: ({ pick }) => pick,
}
