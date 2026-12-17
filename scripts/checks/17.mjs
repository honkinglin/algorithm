import { rnd, str } from './_gen.mjs'
const M = ['', '', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz']
export default {
  page: 'docs/zh/backtrack/17.md', tracer: 'letterCombinations', fn: 'letterCombinations', args: ['digits'], unordered: true,
  gen: () => ({ digits: rnd(8) === 0 ? '' : str('23456789', 1 + rnd(2)) }),
  brute: ({ digits }) => (digits ? [...digits].reduce((acc, d) => acc.flatMap((a) => [...M[d]].map((c) => a + c)), ['']) : []),
}
