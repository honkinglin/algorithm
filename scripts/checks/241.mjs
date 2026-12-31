import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/241.md', tracer: 'diffWaysToCompute', fn: 'diffWaysToCompute', args: ['expression'], unordered: true,
  gen: () => ({ expression: Array.from({ length: rnd(5) }, () => `${rnd(12)}${'+-*'[rnd(3)]}`).join('') + rnd(12) }),
  brute: ({ expression }) => {
    const t = expression.match(/\d+|[-+*]/g)
    const go = (a) => (a.length === 1 ? [a[0]] : a.flatMap((c, m) => (m % 2 ? go(a.slice(0, m)).flatMap((x) => go(a.slice(m + 1)).map((y) => (c === '+' ? x + y : c === '-' ? x - y : x * y))) : [])))
    return go(t.map((v, i) => (i % 2 ? v : Number(v))))
  },
}
