import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/58.md', tracer: 'lastWordLength', fn: 'lengthOfLastWord', args: ['s'],
  gen: () => { let s = ''; while (!s.trim()) s = str('ab ', 1 + rnd(12)); return { s } },
  brute: ({ s }) => s.trim().split(' ').pop().length,
}
