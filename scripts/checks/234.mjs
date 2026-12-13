import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/234.md', tracer: 'isPalindromeList', fn: 'isPalindrome', args: ['head'], list: ['head'],
  gen: () => { const h = ints(1 + rnd(4), 1, 2); if (rnd(2)) { const m = rnd(2) ? [rnd(3)] : []; return { head: [...h, ...m, ...[...h].reverse()].slice(0, 8) } } return { head: ints(1 + rnd(8), 1, 2) } },
  brute: ({ head }) => head.join(',') === [...head].reverse().join(','),
}
