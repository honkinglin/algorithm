import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/1128.md', tracer: 'numEquivDominoPairs', fn: 'numEquivDominoPairs', args: ['dominoes'],
  gen: () => ({ dominoes: Array.from({ length: 1 + rnd(8) }, () => ints(2, 1, 3)) }),
  brute: ({ dominoes }) => {
    let c = 0
    for (let i = 0; i < dominoes.length; i++) for (let j = i + 1; j < dominoes.length; j++) {
      const [a, b] = dominoes[i], [x, y] = dominoes[j]
      if ((a === x && b === y) || (a === y && b === x)) c++
    }
    return c
  },
}
